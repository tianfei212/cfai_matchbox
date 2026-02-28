import React, { useState, useRef, useEffect } from 'react';
import { Header } from './components/layout/Header';
import { Footer } from './components/layout/Footer';
import { PlayerArea } from './components/player/PlayerArea';
import { PlaybackControls } from './components/player/PlaybackControls';
import { TimelinePanel } from './components/timeline/TimelinePanel';
import { Sidebar } from './components/sidebar/Sidebar';
import { usePlayback } from './hooks/usePlayback';
import { useResizablePanes } from './hooks/useResizablePanes';
import { Version, Shot, Annotation, Difference } from './types';
import { fetchDifferences, saveAnnotation } from './services/overlayService';

export default function App() {
  const [activeShot, setActiveShot] = useState<Shot | null>(null);
  const [versionA, setVersionA] = useState<Version | null>(null);
  const [versionB, setVersionB] = useState<Version | null>(null);
  const [sidebarOpen, setSidebarOpen] = useState(true);
  const [activeTab, setActiveTab] = useState<'history' | 'diffs' | 'qcA' | 'qcB'>('history');
  const [isDraggingOver, setIsDraggingOver] = useState<'A' | 'B' | null>(null);
  const [loadingState, setLoadingState] = useState<{ active: boolean; progress: number; target: 'A' | 'B' | null }>({
    active: false,
    progress: 0,
    target: null
  });
  const [localSplitFrame, setLocalSplitFrame] = useState<number | null>(null);
  const [localSplitVersionId, setLocalSplitVersionId] = useState<string | null>(null);
  const [isDraggingHandle, setIsDraggingHandle] = useState(false);
  const [annotations, setAnnotations] = useState<Annotation[]>([]);
  const [differences, setDifferences] = useState<Difference[]>([]);
  const [zoom, setZoom] = useState(100);

  const totalFrames = 240;
  const playerRef = useRef<HTMLDivElement>(null);

  const { isPlaying, currentTime, setCurrentTime, togglePlay } = usePlayback(totalFrames);
  const { paneWidths, setPaneWidths, setIsDraggingDivider } = useResizablePanes(playerRef);

  // Fetch initial data from mock API
  useEffect(() => {
    const fetchData = async () => {
      try {
        const response = await fetch('/api/shot');
        if (response.ok) {
          const data = await response.json();
          setActiveShot(data);
          setVersionA(data.versions[0]);
          setVersionB(data.versions[1]);
          if (data.differences) {
            setDifferences(data.differences);
          }
        }
      } catch (error) {
        console.error("Failed to fetch shot data:", error);
      }
    };
    fetchData();
  }, []);

  // Fetch differences when versions change
  useEffect(() => {
    if (versionA && versionB) {
      const getDiffs = async () => {
        const diffs = await fetchDifferences(versionA.id, versionB.id);
        setDifferences(diffs);
      };
      getDiffs();
    }
  }, [versionA?.id, versionB?.id]);

  const handleAddAnnotation = async (annotation: Omit<Annotation, 'id'>, versionId?: string) => {
    const newAnnotation = await saveAnnotation(annotation);
    
    if (versionId) {
      handleUpdateVersion(versionId, {
        annotations: [
          ...(versionA?.id === versionId ? (versionA.annotations || []) : 
             versionB?.id === versionId ? (versionB.annotations || []) : []),
          newAnnotation
        ]
      });
    } else {
      setAnnotations(prev => [...prev, newAnnotation]);
    }
  };

  const simulateLoading = (version: Version, target: 'A' | 'B') => {
    setIsDraggingOver(null);
    setLoadingState({ active: true, progress: 0, target });
    let progress = 0;
    const interval = setInterval(() => {
      progress += Math.random() * 15;
      if (progress >= 100) {
        progress = 100;
        setLoadingState({ active: false, progress: 100, target: null });
        if (target === 'A') setVersionA(version);
        else setVersionB(version);
        clearInterval(interval);
      } else {
        setLoadingState(prev => ({ ...prev, progress }));
      }
    }, 150);
  };

  const handleDrop = (e: React.DragEvent, target: 'A' | 'B') => {
    e.preventDefault();
    setIsDraggingOver(null);
    const versionData = e.dataTransfer.getData('version');
    if (versionData) {
      const version = JSON.parse(versionData) as Version;
      simulateLoading(version, target);
    }
  };

  const handleDragOver = (e: React.DragEvent, target: 'A' | 'B') => {
    e.preventDefault();
    setIsDraggingOver(target);
  };

  const handleDragLeave = () => {
    setIsDraggingOver(null);
  };

  const handleUpdateVersion = async (versionId: string, updates: Partial<Version>) => {
    console.log(`[Client] Updating version ${versionId}`, updates);
    
    // Update local state for immediate feedback
    if (versionA?.id === versionId) {
      setVersionA(prev => prev ? ({ ...prev, ...updates }) : null);
    }
    if (versionB?.id === versionId) {
      setVersionB(prev => prev ? ({ ...prev, ...updates }) : null);
    }

    // Update activeShot to keep sidebar and other components in sync
    setActiveShot(prev => {
      if (!prev) return null;
      return {
        ...prev,
        versions: prev.versions.map(v => v.id === versionId ? { ...v, ...updates } : v)
      };
    });

    // Persist to mock data (type.json)
    // 真实环境中应该使用PUT的方式更新后端的切分信息
    try {
      const response = await fetch(`/api/version/${versionId}`, {
        method: 'PUT',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(updates),
      });
      
      if (response.ok) {
        console.log(`[Client] Successfully persisted updates for ${versionId}`);
      } else {
        const errorData = await response.json();
        console.error("[Client] Failed to persist version updates:", errorData);
      }
    } catch (error) {
      console.error("[Client] Error persisting version updates:", error);
    }
  };

  if (!activeShot || !versionA || !versionB) {
    return (
      <div className="flex items-center justify-center h-screen bg-matchbox-bg text-matchbox-text">
        <div className="flex flex-col items-center gap-4">
          <div className="w-12 h-12 border-4 border-matchbox-accent border-t-transparent rounded-full animate-spin" />
          <p className="text-sm font-medium animate-pulse">Initializing Matchbox...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="flex flex-col h-screen bg-matchbox-bg text-matchbox-text overflow-hidden relative">
      <Header projectCode="NEON_CITY_2077" shotCode={activeShot.code} />

      <div className="flex flex-1 overflow-hidden">
        <main className="flex-1 flex flex-col min-w-0 relative">
          <PlayerArea 
            playerRef={playerRef}
            versionA={versionA}
            versionB={versionB}
            paneWidths={paneWidths}
            loadingState={loadingState}
            isDraggingOver={isDraggingOver}
            currentTime={currentTime}
            localSplitFrame={localSplitFrame}
            localSplitVersionId={localSplitVersionId}
            isDraggingHandle={isDraggingHandle}
            annotations={annotations}
            differences={differences}
            onAddAnnotation={handleAddAnnotation}
            onDrop={handleDrop}
            onDragOver={handleDragOver}
            onDragLeave={handleDragLeave}
            onDividerMouseDown={setIsDraggingDivider}
            onResetLayout={() => setPaneWidths({ left: 33.33, middle: 33.34, right: 33.33 })}
          />

          <PlaybackControls 
            isPlaying={isPlaying}
            currentTime={currentTime}
            totalFrames={totalFrames}
            onTogglePlay={togglePlay}
            onSeek={setCurrentTime}
          />

          <TimelinePanel 
            versionA={versionA}
            versionB={versionB}
            shotCode={activeShot.code}
            currentTime={currentTime}
            setCurrentTime={setCurrentTime}
            totalFrames={totalFrames}
            isLoading={loadingState.active}
            localSplitFrame={localSplitFrame}
            setLocalSplitFrame={setLocalSplitFrame}
            localSplitVersionId={localSplitVersionId}
            setLocalSplitVersionId={setLocalSplitVersionId}
            isDraggingHandle={isDraggingHandle}
            setIsDraggingHandle={setIsDraggingHandle}
            onTogglePlay={togglePlay}
            onUpdateVersion={handleUpdateVersion}
            differences={differences}
            annotations={annotations}
            zoom={zoom}
            setZoom={setZoom}
          />
        </main>

        <Sidebar 
          isOpen={sidebarOpen}
          onToggle={() => setSidebarOpen(!sidebarOpen)}
          activeTab={activeTab}
          onTabChange={setActiveTab}
          versions={activeShot.versions}
          activeVersionAId={versionA.id}
          onSelectA={(v) => simulateLoading(v, 'A')}
          onSelectB={(v) => simulateLoading(v, 'B')}
          versionA={versionA}
          versionB={versionB}
          differences={differences}
          annotations={annotations}
          onSeek={setCurrentTime}
        />
      </div>

      <Footer />
    </div>
  );
}
