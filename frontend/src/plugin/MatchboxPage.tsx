import React, {useEffect, useRef, useState} from 'react';
import {Footer} from '../components/layout/Footer';
import {Header} from '../components/layout/Header';
import {PlayerArea} from '../components/player/PlayerArea';
import {PlaybackControls} from '../components/player/PlaybackControls';
import {Sidebar} from '../components/sidebar/Sidebar';
import {TimelinePanel} from '../components/timeline/TimelinePanel';
import {ReportExportPage} from '../components/report/ReportExportPage';
import {usePlayback} from '../hooks/usePlayback';
import {useResizablePanes} from '../hooks/useResizablePanes';
import {saveAnnotation, fetchDifferences} from '../services/overlayService';
import type {Annotation, Difference, Shot, Version} from '../types';
import {I18nProvider, type Dictionary, type Language, useT} from '../i18n/i18n';
import {
  getMatchboxRuntimeConfig,
  subscribeMatchboxRuntimeConfig,
  type MatchboxPlayerBorderColors,
  type MatchboxRuntimeConfig,
} from '../services/runtimeConfig';

export type MatchboxPageProps = {
  apiBaseUrl?: string;
  initialShot?: Shot | null;
  projectCode?: string;
  totalFrames?: number;
  fetchShot?: () => Promise<Shot>;
  persistVersionUpdate?: (versionId: string, updates: Partial<Version>) => Promise<void> | void;
  lang?: Language;
  i18nJson?: unknown;
  i18nModuleName?: string;
  i18nResources?: Partial<Record<Language, Dictionary>>;
  playerBorderColors?: MatchboxPlayerBorderColors;
  useRuntimeConfig?: boolean;
};

function withApiBase(apiBaseUrl: string, path: string) {
  const base = apiBaseUrl.trim().replace(/\/$/, '');
  if (!base) return path;
  return `${base}${path.startsWith('/') ? '' : '/'}${path}`;
}

function MatchboxPageInner({
  apiBaseUrl,
  initialShot,
  projectCode,
  totalFrames,
  fetchShot,
  persistVersionUpdate,
  playerBorderColors,
}: {
  apiBaseUrl: string;
  initialShot: Shot | null;
  projectCode: string;
  totalFrames: number;
  fetchShot?: () => Promise<Shot>;
  persistVersionUpdate?: (versionId: string, updates: Partial<Version>) => Promise<void> | void;
  playerBorderColors: Required<MatchboxPlayerBorderColors>;
}) {
  const t = useT();
  const [activeShot, setActiveShot] = useState<Shot | null>(initialShot);
  const [versionA, setVersionA] = useState<Version | null>(initialShot?.versions?.[0] ?? null);
  const [versionB, setVersionB] = useState<Version | null>(initialShot?.versions?.[1] ?? null);
  const [sidebarOpen, setSidebarOpen] = useState(true);
  const [activeTab, setActiveTab] = useState<'history' | 'diffs' | 'qcA' | 'qcB'>('history');
  const [isDraggingOver, setIsDraggingOver] = useState<'A' | 'B' | null>(null);
  const [loadingState, setLoadingState] = useState<{active: boolean; progress: number; target: 'A' | 'B' | null}>({
    active: false,
    progress: 0,
    target: null,
  });
  const [isBlockingProgress, setIsBlockingProgress] = useState(false);
  const [localSplitFrame, setLocalSplitFrame] = useState<number | null>(null);
  const [localSplitVersionId, setLocalSplitVersionId] = useState<string | null>(null);
  const [isDraggingHandle, setIsDraggingHandle] = useState(false);
  const [annotations, setAnnotations] = useState<Annotation[]>([]);
  const [differences, setDifferences] = useState<Difference[]>(initialShot?.differences ?? []);
  const [zoom, setZoom] = useState(100);
  const [view, setView] = useState<'review' | 'report'>('review');

  const playerRef = useRef<HTMLDivElement>(null);
  const compareIntervalRef = useRef<number | null>(null);
  const compareAbortRef = useRef<AbortController | null>(null);
  const {isPlaying, currentTime, setCurrentTime, togglePlay} = usePlayback(totalFrames);
  const {paneWidths, setPaneWidths, setIsDraggingDivider} = useResizablePanes(playerRef);

  const stopComparePolling = () => {
    if (compareIntervalRef.current !== null) {
      window.clearInterval(compareIntervalRef.current);
      compareIntervalRef.current = null;
    }
    if (compareAbortRef.current) {
      compareAbortRef.current.abort();
      compareAbortRef.current = null;
    }
  };

  useEffect(() => {
    return () => stopComparePolling();
  }, []);

  useEffect(() => {
    if (initialShot) {
      setActiveShot(initialShot);
      setVersionA(initialShot.versions?.[0] ?? null);
      setVersionB(initialShot.versions?.[1] ?? null);
      setDifferences(initialShot.differences ?? []);
    }
  }, [initialShot]);

  useEffect(() => {
    if (initialShot) return;
    let cancelled = false;
    const run = async () => {
      try {
        const shot = await (fetchShot
          ? fetchShot()
          : fetch(withApiBase(apiBaseUrl, '/api/shot')).then(async (r) => {
              if (!r.ok) throw new Error(`GET /api/shot failed: ${r.status}`);
              return r.json() as Promise<Shot>;
            }));
        if (cancelled) return;
        setActiveShot(shot);
        setVersionA(shot.versions?.[0] ?? null);
        setVersionB(shot.versions?.[1] ?? null);
        setDifferences(shot.differences ?? []);
      } catch (error) {
        if (!cancelled) console.error('Failed to fetch shot data:', error);
      }
    };
    run();
    return () => {
      cancelled = true;
    };
  }, [apiBaseUrl, fetchShot, initialShot]);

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
          ...(versionA?.id === versionId ? (versionA.annotations || []) : versionB?.id === versionId ? (versionB.annotations || []) : []),
          newAnnotation,
        ],
      });
    } else {
      setAnnotations((prev) => [...prev, newAnnotation]);
    }
  };

  const runBlockingCompare = async (target: 'A' | 'B', payload: unknown, onDone: () => void) => {
    stopComparePolling();
    setIsDraggingOver(null);
    setIsBlockingProgress(true);
    setLoadingState({active: true, progress: 0, target});

    const controller = new AbortController();
    compareAbortRef.current = controller;

    let jobId = '';
    try {
      const startRes = await fetch(withApiBase(apiBaseUrl, '/api/compare/start'), {
        method: 'POST',
        headers: {'Content-Type': 'application/json'},
        body: JSON.stringify(payload),
        signal: controller.signal,
      });
      if (!startRes.ok) throw new Error(`POST /api/compare/start failed: ${startRes.status}`);
      const startJson = (await startRes.json()) as {jobId?: string};
      jobId = String(startJson.jobId ?? '');
      if (!jobId) throw new Error('Missing jobId');
    } catch {
      jobId = `local_${Date.now()}`;
    }

    const startedAt = Date.now();
    let inFlight = false;
    compareIntervalRef.current = window.setInterval(async () => {
      if (inFlight) return;
      inFlight = true;
      try {
        let progress = 0;
        let status: 'running' | 'done' = 'running';

        if (jobId.startsWith('local_')) {
          progress = Math.max(0, Math.min(100, ((Date.now() - startedAt) / 10_000) * 100));
          status = progress >= 100 ? 'done' : 'running';
        } else {
          const progressRes = await fetch(
            withApiBase(apiBaseUrl, `/api/compare/progress?jobId=${encodeURIComponent(jobId)}`),
            {signal: controller.signal}
          );
          if (!progressRes.ok) throw new Error(`GET /api/compare/progress failed: ${progressRes.status}`);
          const progressJson = (await progressRes.json()) as {progress?: number; status?: string};
          progress = Number(progressJson.progress ?? 0);
          status = progressJson.status === 'done' ? 'done' : 'running';
        }

        if (!Number.isFinite(progress)) progress = 0;
        progress = Math.max(0, Math.min(100, progress));
        setLoadingState((prev) => ({...prev, active: true, progress}));

        if (status === 'done' || progress >= 100) {
          stopComparePolling();
          setLoadingState({active: false, progress: 100, target: null});
          setIsBlockingProgress(false);
          onDone();
        }
      } catch {
        stopComparePolling();
        setLoadingState({active: false, progress: 0, target: null});
        setIsBlockingProgress(false);
      } finally {
        inFlight = false;
      }
    }, 400);
  };

  const simulateLoading = (version: Version, target: 'A' | 'B', options?: {blockUI?: boolean}) => {
    setIsDraggingOver(null);
    setLoadingState({active: true, progress: 0, target});
    if (options?.blockUI) {
      runBlockingCompare(target, { target, versionId: version.id }, () => {
        if (target === 'A') setVersionA(version);
        else setVersionB(version);
      });
      return;
    }
    let progress = 0;
    const interval = setInterval(() => {
      progress += Math.random() * 15;
      if (progress >= 100) {
        progress = 100;
        setLoadingState({active: false, progress: 100, target: null});
        if (target === 'A') setVersionA(version);
        else setVersionB(version);
        setIsBlockingProgress(false);
        clearInterval(interval);
      } else {
        setLoadingState((prev) => ({...prev, progress}));
      }
    }, 150);
  };

  const handleDrop = (e: React.DragEvent, target: 'A' | 'B') => {
    e.preventDefault();
    setIsDraggingOver(null);
    const segmentData = e.dataTransfer.getData('segment');
    if (segmentData) {
      const segment = JSON.parse(segmentData) as {versionId: string; segmentId: string; startFrame: number; endFrame: number};
      runBlockingCompare(target, { target, segment }, () => {});
      return;
    }
    const versionData = e.dataTransfer.getData('version');
    if (versionData) {
      const version = JSON.parse(versionData) as Version;
      simulateLoading(version, target, target === 'B' ? {blockUI: true} : undefined);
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
    if (versionA?.id === versionId) setVersionA((prev) => (prev ? {...prev, ...updates} : null));
    if (versionB?.id === versionId) setVersionB((prev) => (prev ? {...prev, ...updates} : null));

    setActiveShot((prev) => {
      if (!prev) return null;
      return {
        ...prev,
        versions: prev.versions.map((v) => (v.id === versionId ? {...v, ...updates} : v)),
      };
    });

    try {
      if (persistVersionUpdate) {
        await persistVersionUpdate(versionId, updates);
        return;
      }
      const response = await fetch(withApiBase(apiBaseUrl, `/api/version/${versionId}`), {
        method: 'PUT',
        headers: {'Content-Type': 'application/json'},
        body: JSON.stringify(updates),
      });
      if (!response.ok) {
        const errorData = await response.json().catch(() => ({}));
        console.error('[Client] Failed to persist version updates:', errorData);
      }
    } catch (error) {
      console.error('[Client] Error persisting version updates:', error);
    }
  };

  if (!activeShot || !versionA || !versionB) {
    return (
      <div className="flex items-center justify-center h-screen bg-matchbox-bg text-matchbox-text">
        <div className="flex flex-col items-center gap-4">
          <div className="w-12 h-12 border-4 border-matchbox-accent border-t-transparent rounded-full animate-spin" />
          <p className="text-sm font-medium animate-pulse">{t('app.initializing')}</p>
        </div>
      </div>
    );
  }

  return (
    <div className="flex flex-col h-screen bg-matchbox-bg text-matchbox-text overflow-hidden relative">
      <Header
        projectCode={projectCode}
        shotCode={activeShot.code}
        view={view}
        onOpenReport={() => setView('report')}
        onBackToReview={() => setView('review')}
      />

      {view === 'report' ? (
        <div className="flex flex-1 overflow-hidden">
          <ReportExportPage
            projectCode={projectCode}
            shotCode={activeShot.code}
            differences={differences}
            versionA={versionA}
            versionB={versionB}
          />
        </div>
      ) : (
        <div className="flex flex-1 overflow-hidden">
          <main className="flex-1 flex flex-col min-w-0 relative">
            <PlayerArea
              playerRef={playerRef}
              versionA={versionA}
              versionB={versionB}
              borderColors={playerBorderColors}
              paneWidths={paneWidths}
              loadingState={loadingState}
              isDraggingOver={isDraggingOver}
              currentTime={currentTime}
              isPlaying={isPlaying}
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
              onResetLayout={() => setPaneWidths({left: 33.33, middle: 33.34, right: 33.33})}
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
      )}

      <Footer />
      {isBlockingProgress && loadingState.active && (
        <div className="fixed inset-0 z-[9999] bg-black/80 backdrop-blur-sm flex items-center justify-center">
          <div className="w-[360px] max-w-[90vw] bg-matchbox-bg border border-matchbox-border rounded-2xl shadow-2xl p-6">
            <div className="text-xs font-mono text-matchbox-text-dim uppercase tracking-widest mb-3">
              {t('player.syncing')}
            </div>
            <div className="w-full h-2 bg-black/40 rounded-full overflow-hidden mb-4">
              <div className="h-full bg-matchbox-accent" style={{width: `${loadingState.progress}%`}} />
            </div>
            <div className="flex items-baseline justify-between">
              <div className="text-3xl font-mono font-bold text-matchbox-accent">{Math.round(loadingState.progress)}%</div>
              <div className="text-[10px] font-mono text-matchbox-text-dim">{t('player.comparison')}</div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

export function MatchboxPage({
  apiBaseUrl = '',
  initialShot = null,
  projectCode = 'NEON_CITY_2077',
  totalFrames = 240,
  fetchShot,
  persistVersionUpdate,
  lang,
  i18nJson,
  i18nModuleName,
  i18nResources,
  playerBorderColors,
  useRuntimeConfig = true,
}: MatchboxPageProps) {
  const [runtime, setRuntime] = useState<MatchboxRuntimeConfig>(() => (useRuntimeConfig ? getMatchboxRuntimeConfig() : {}));

  useEffect(() => {
    if (!useRuntimeConfig) return;
    return subscribeMatchboxRuntimeConfig(setRuntime);
  }, [useRuntimeConfig]);

  const effectiveLang = lang ?? runtime.lang;
  const effectiveModuleName = i18nModuleName ?? runtime.i18nModuleName ?? projectCode;
  const effectiveJson = i18nJson ?? runtime.i18nJson;
  const effectiveResources = {...(runtime.i18nResources ?? {}), ...(i18nResources ?? {})};
  const effectivePlayerBorderColors = {
    a: '#3b82f6',
    b: '#3b82f6',
    c: '#ef4444',
    ...(runtime.playerBorderColors ?? {}),
    ...(playerBorderColors ?? {}),
  } as const;

  return (
    <I18nProvider
      language={effectiveLang}
      initialLanguage={effectiveLang}
      moduleName={effectiveModuleName}
      externalJson={effectiveJson}
      resources={effectiveResources}
    >
      <MatchboxPageInner
        apiBaseUrl={apiBaseUrl}
        initialShot={initialShot}
        projectCode={projectCode}
        totalFrames={totalFrames}
        fetchShot={fetchShot}
        persistVersionUpdate={persistVersionUpdate}
        playerBorderColors={effectivePlayerBorderColors}
      />
    </I18nProvider>
  );
}
