import React from 'react';
import { ChevronLeft, ChevronRight, Play, Pause, Scissors, Combine } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { cn } from '../../lib/utils';
import { Version, ShotSegment, Difference, Annotation } from '../../types';

interface TimelinePanelProps {
  versionA: Version;
  versionB: Version;
  shotCode: string;
  currentTime: number;
  setCurrentTime: (frame: number) => void;
  totalFrames: number;
  isLoading: boolean;
  localSplitFrame: number | null;
  setLocalSplitFrame: (frame: number | null) => void;
  localSplitVersionId: string | null;
  setLocalSplitVersionId: (id: string | null) => void;
  isDraggingHandle: boolean;
  setIsDraggingHandle: (isDragging: boolean) => void;
  onTogglePlay: () => void;
  onUpdateVersion: (versionId: string, updates: Partial<Version>) => void;
  differences: Difference[];
  annotations: Annotation[];
  zoom: number;
  setZoom: (zoom: number) => void;
}

export const TimelinePanel: React.FC<TimelinePanelProps> = ({
  versionA,
  versionB,
  shotCode,
  currentTime,
  totalFrames,
  isLoading,
  localSplitFrame,
  setLocalSplitFrame,
  localSplitVersionId,
  setLocalSplitVersionId,
  isDraggingHandle,
  setIsDraggingHandle,
  onTogglePlay,
  onUpdateVersion,
  differences,
  annotations,
  setCurrentTime,
  zoom,
  setZoom
}) => {
  const [selectedSegments, setSelectedSegments] = React.useState<{ versionId: string; segmentIds: string[] }>({
    versionId: '',
    segmentIds: []
  });
  const [renameValue, setRenameValue] = React.useState('');
  const [isRenaming, setIsRenaming] = React.useState(false);
  const [isDraggingPlayhead, setIsDraggingPlayhead] = React.useState(false);
  const [contextMenu, setContextMenu] = React.useState<{
    x: number;
    y: number;
    visible: boolean;
    versionId: string;
    segmentId?: string;
  }>({ x: 0, y: 0, visible: false, versionId: '' });

  const baseTimelineWidth = 2000;
  const timelineWidth = (baseTimelineWidth * zoom) / 100;
  const frameWidth = timelineWidth / totalFrames;
  const trackPaddingLeft = 96;
  const thumbnailWidth = 60; // Approximate width of one thumbnail in the filmstrip

  // Reset local split frame when selection changes
  React.useEffect(() => {
    if (selectedSegments.segmentIds.length === 1) {
      const version = selectedSegments.versionId === versionA.id ? versionA : versionB;
      const segment = version.timeList.find(s => s.id === selectedSegments.segmentIds[0]);
      if (segment) {
        setLocalSplitFrame(Math.floor((segment.startFrame + segment.endFrame) / 2));
        setLocalSplitVersionId(selectedSegments.versionId);
      }
    } else {
      setLocalSplitFrame(null);
      setLocalSplitVersionId(null);
    }
  }, [selectedSegments, versionA, versionB, setLocalSplitFrame, setLocalSplitVersionId]);

  const handleHandleMouseDown = (e: React.MouseEvent) => {
    e.stopPropagation();
    setIsDraggingHandle(true);
  };

  React.useEffect(() => {
    const handleMouseMove = (e: MouseEvent) => {
      if (!isDraggingHandle || selectedSegments.segmentIds.length !== 1) return;

      const version = selectedSegments.versionId === versionA.id ? versionA : versionB;
      const segment = version.timeList.find(s => s.id === selectedSegments.segmentIds[0]);
      if (!segment) return;

      const timelineRect = document.getElementById('timeline-tracks-container')?.getBoundingClientRect();
      if (!timelineRect) return;

      const x = e.clientX - timelineRect.left - trackPaddingLeft;
      const frame = Math.max(segment.startFrame + 1, Math.min(segment.endFrame - 1, Math.floor(x / frameWidth)));
      setLocalSplitFrame(frame);
    };

    const handleMouseUp = () => setIsDraggingHandle(false);

    if (isDraggingHandle) {
      window.addEventListener('mousemove', handleMouseMove);
      window.addEventListener('mouseup', handleMouseUp);
    }
    return () => {
      window.removeEventListener('mousemove', handleMouseMove);
      window.removeEventListener('mouseup', handleMouseUp);
    };
  }, [isDraggingHandle, selectedSegments, versionA, versionB, frameWidth]);

  // Global Playhead Dragging
  React.useEffect(() => {
    const handleMouseMove = (e: MouseEvent) => {
      if (!isDraggingPlayhead) return;

      const timelineRect = document.getElementById('timeline-tracks-container')?.getBoundingClientRect();
      if (!timelineRect) return;

      const x = e.clientX - timelineRect.left - trackPaddingLeft;
      const frame = Math.max(0, Math.min(totalFrames - 1, Math.floor(x / frameWidth)));
      setCurrentTime(frame);
    };

    const handleMouseUp = () => setIsDraggingPlayhead(false);

    if (isDraggingPlayhead) {
      window.addEventListener('mousemove', handleMouseMove);
      window.addEventListener('mouseup', handleMouseUp);
    }
    return () => {
      window.removeEventListener('mousemove', handleMouseMove);
      window.removeEventListener('mouseup', handleMouseUp);
    };
  }, [isDraggingPlayhead, totalFrames, frameWidth, setCurrentTime]);

  const handlePlayheadMouseDown = (e: React.MouseEvent) => {
    e.stopPropagation();
    setIsDraggingPlayhead(true);
  };

  const formatTimecode = (frame: number, fps: number = 24) => {
    const h = Math.floor(frame / (fps * 3600));
    const m = Math.floor((frame % (fps * 3600)) / (fps * 60));
    const s = Math.floor((frame % (fps * 60)) / fps);
    const f = frame % fps;
    return `${h.toString().padStart(2, '0')}:${m.toString().padStart(2, '0')}:${s.toString().padStart(2, '0')}:${f.toString().padStart(2, '0')}`;
  };

  const handleContextMenu = (e: React.MouseEvent, versionId: string, segmentId?: string) => {
    e.preventDefault();
    e.stopPropagation();
    
    // If we have a segmentId, initialize rename value
    if (segmentId) {
      const version = versionId === versionA.id ? versionA : versionB;
      const segment = version.timeList.find(s => s.id === segmentId);
      if (segment) {
        setRenameValue(segment.name);
      }
    }
    
    setIsRenaming(false);
    setContextMenu({
      x: e.clientX,
      y: e.clientY,
      visible: true,
      versionId,
      segmentId
    });
  };

  const closeContextMenu = () => {
    setContextMenu(prev => ({ ...prev, visible: false }));
    setIsRenaming(false);
  };

  React.useEffect(() => {
    window.addEventListener('click', closeContextMenu);
    return () => window.removeEventListener('click', closeContextMenu);
  }, []);

  const handleSegmentClick = (e: React.MouseEvent, versionId: string, segmentId: string) => {
    if (e.shiftKey) {
      setSelectedSegments(prev => {
        if (prev.versionId !== versionId) return { versionId, segmentIds: [segmentId] };
        const newIds = prev.segmentIds.includes(segmentId)
          ? prev.segmentIds.filter(id => id !== segmentId)
          : [...prev.segmentIds, segmentId];
        return { versionId, segmentIds: newIds };
      });
    } else {
      setSelectedSegments({ versionId, segmentIds: [segmentId] });
    }
  };

  const handleSplit = (versionId: string) => {
    const version = versionId === versionA.id ? versionA : versionB;
    // Use local split frame if available and version matches selection
    const splitFrame = (selectedSegments.versionId === versionId && localSplitFrame !== null) 
      ? localSplitFrame 
      : currentTime;

    const segmentToSplit = version.timeList.find(s => splitFrame >= s.startFrame && splitFrame < s.endFrame);
    
    if (segmentToSplit) {
      const newSegments: ShotSegment[] = [];
      version.timeList.forEach(s => {
        if (s.id === segmentToSplit.id) {
          newSegments.push({
            ...s,
            id: `${s.id}_a`,
            endFrame: splitFrame
          });
          newSegments.push({
            id: `${s.id}_b`,
            name: `${s.name} (Split)`,
            startFrame: splitFrame,
            endFrame: s.endFrame
          });
        } else {
          newSegments.push(s);
        }
      });
      onUpdateVersion(versionId, { timeList: newSegments });
      setLocalSplitFrame(null);
    }
    closeContextMenu();
  };

  const handleMerge = (versionId: string) => {
    const version = versionId === versionA.id ? versionA : versionB;
    const segmentsToMerge = version.timeList.filter(s => selectedSegments.segmentIds.includes(s.id));
    
    if (segmentsToMerge.length > 1) {
      segmentsToMerge.sort((a, b) => a.startFrame - b.startFrame);
      const start = segmentsToMerge[0].startFrame;
      const end = segmentsToMerge[segmentsToMerge.length - 1].endFrame;
      
      const newSegments: ShotSegment[] = [];
      let mergedAdded = false;
      
      version.timeList.forEach(s => {
        if (selectedSegments.segmentIds.includes(s.id)) {
          if (!mergedAdded) {
            newSegments.push({
              id: `merged_${Date.now()}`,
              name: `Merged Cut`,
              startFrame: start,
              endFrame: end
            });
            mergedAdded = true;
          }
        } else {
          newSegments.push(s);
        }
      });
      
      onUpdateVersion(versionId, { timeList: newSegments });
      setSelectedSegments({ versionId: '', segmentIds: [] });
    }
    closeContextMenu();
  };

  const handleRenameSubmit = (e?: React.FormEvent) => {
    if (e) e.preventDefault();
    if (!contextMenu.segmentId || !contextMenu.versionId) return;

    const versionId = contextMenu.versionId;
    const segmentId = contextMenu.segmentId;
    const version = versionId === versionA.id ? versionA : versionB;
    
    console.log(`[Timeline] Submitting rename for ${segmentId} to "${renameValue}"`);

    if (renameValue.trim()) {
      const newTimeList = version.timeList.map(s => 
        s.id === segmentId ? { ...s, name: renameValue.trim() } : s
      );
      onUpdateVersion(versionId, { timeList: newTimeList });
    }
    closeContextMenu();
  };
  return (
    <div className="h-56 border-t border-matchbox-border bg-matchbox-panel flex flex-col shrink-0">
      <div className="h-8 border-b border-matchbox-border flex items-center px-4 justify-between">
        <div className="flex items-center gap-4">
          <span className="text-[10px] font-bold uppercase tracking-widest text-matchbox-text-dim">Timeline</span>
          <div className="flex items-center gap-2">
            <button className="text-[10px] px-2 py-0.5 rounded bg-matchbox-accent/20 text-matchbox-accent border border-matchbox-accent/30">{versionA.name}</button>
            <button className="text-[10px] px-2 py-0.5 rounded hover:bg-white/5 text-matchbox-text-dim border border-transparent">{versionB.name}</button>
          </div>
        </div>
        <div className="flex items-center gap-2">
          <button 
            onClick={() => setZoom(Math.max(10, zoom - 10))}
            className="p-1 hover:bg-white/5 rounded text-matchbox-text-dim"
          >
            <ChevronLeft size={14}/>
          </button>
          <span className="text-[10px] font-mono text-matchbox-text-dim w-12 text-center">{zoom}%</span>
          <button 
            onClick={() => setZoom(Math.min(400, zoom + 10))}
            className="p-1 hover:bg-white/5 rounded text-matchbox-text-dim"
          >
            <ChevronRight size={14}/>
          </button>
        </div>
      </div>
      <div className="flex-1 overflow-x-auto custom-scrollbar relative">
        <div className="absolute inset-0 opacity-10 pointer-events-none" 
             style={{ backgroundImage: 'linear-gradient(to right, #2d333d 1px, transparent 1px)', backgroundSize: '40px 100%' }} />
        
        <div 
          id="timeline-tracks-container"
          className={cn(
            "h-full p-4 flex flex-col gap-2 transition-opacity duration-300",
            isLoading ? "opacity-40 pointer-events-none" : "opacity-100"
          )}
          style={{ width: `${timelineWidth + trackPaddingLeft + 100}px` }}
        >
          {/* Time Ruler */}
          <div className="flex items-end gap-4 h-6 mb-1">
            <div className="w-16 shrink-0" /> {/* Spacer for track labels */}
            <div className="flex-1 h-full relative border-b border-white/10">
              {Array.from({ length: Math.ceil(totalFrames / (zoom < 50 ? 50 : zoom < 150 ? 10 : 5)) + 1 }).map((_, i) => {
                const step = zoom < 50 ? 50 : zoom < 150 ? 10 : 5;
                const frame = Math.min(i * step, totalFrames);
                
                const isMajor = frame % (step * 5) === 0 || frame === totalFrames;
                const x = frame * frameWidth;
                
                return (
                  <div 
                    key={frame}
                    className="absolute bottom-0 flex flex-col items-center"
                    style={{ left: `${x}px`, transform: 'translateX(-50%)' }}
                  >
                    {isMajor && (
                      <span className="text-[8px] font-mono text-matchbox-text-dim mb-1 whitespace-nowrap">
                        {formatTimecode(frame)}
                      </span>
                    )}
                    <div className={cn(
                      "w-px bg-white/20",
                      isMajor ? "h-2 bg-white/40" : "h-1"
                    )} />
                  </div>
                );
              })}
            </div>
          </div>

          {[versionA, versionB].map((v, i) => (
            <div 
              key={`${v.id}-${i}`} 
              className="flex items-center gap-4"
              onContextMenu={(e) => handleContextMenu(e, v.id)}
            >
              <div className="w-16 text-[10px] font-mono text-matchbox-text-dim shrink-0">{v.name}</div>
              <div className="flex-1 h-12 flex items-center relative">
                {v.timeList.map((segment, idx) => {
                  const isSelected = selectedSegments.versionId === v.id && selectedSegments.segmentIds.includes(segment.id);
                  const showHandle = isSelected && selectedSegments.segmentIds.length === 1 && localSplitFrame !== null;
                  const isDraggable = isSelected && selectedSegments.segmentIds.length === 1;

                  return (
                    <div 
                      key={segment.id}
                      onClick={(e) => handleSegmentClick(e, v.id, segment.id)}
                      onContextMenu={(e) => handleContextMenu(e, v.id, segment.id)}
                      draggable={isDraggable}
                      onDragStart={(e) => {
                        if (!isDraggable) return;
                        e.dataTransfer.setData(
                          'segment',
                          JSON.stringify({
                            versionId: v.id,
                            segmentId: segment.id,
                            startFrame: segment.startFrame,
                            endFrame: segment.endFrame,
                          })
                        );
                        e.dataTransfer.effectAllowed = 'copy';
                      }}
                      className={cn(
                        "h-12 border-y border-white/10 relative group/segment cursor-pointer transition-all overflow-hidden",
                        i === 0 ? "bg-matchbox-accent/20" : "bg-orange-500/20",
                        idx === 0 ? "rounded-l border-l" : "",
                        idx === v.timeList.length - 1 ? "rounded-r border-r" : "border-r border-r-white/20",
                        isSelected ? "ring-2 ring-inset ring-yellow-400 bg-yellow-400/20" : ""
                      )}
                      style={{ 
                        width: `${(segment.endFrame - segment.startFrame) * frameWidth}px`,
                      }}
                    >
                      {/* Filmstrip Thumbnails */}
                      <div className="absolute inset-0 flex pointer-events-none opacity-40 grayscale-[0.5] group-hover/segment:grayscale-0 transition-all">
                        {Array.from({ length: Math.ceil(((segment.endFrame - segment.startFrame) * frameWidth) / thumbnailWidth) }).map((_, thumbIdx) => (
                          <img 
                            key={thumbIdx}
                            src={v.thumbnail}
                            className="h-full object-cover border-r border-black/20"
                            style={{ width: `${thumbnailWidth}px` }}
                            alt=""
                            referrerPolicy="no-referrer"
                          />
                        ))}
                      </div>

                      {/* Segment Label Overlay */}
                      <div className="absolute top-0 left-0 right-0 h-5 bg-black/40 backdrop-blur-[2px] flex items-center px-2 text-[9px] font-medium text-white/90 truncate pointer-events-none border-b border-white/5">
                        <span className="opacity-60 mr-1">{shotCode}_{v.name}_</span>
                        <span className="text-white font-bold">{segment.name}</span>
                        <span className="opacity-60">.mov</span>
                      </div>
                      
                      <div className="absolute inset-0 bg-white/5 opacity-0 group-hover/segment:opacity-100 transition-opacity pointer-events-none" />
                      
                      {/* Local Split Handle */}
                      {showHandle && (
                        <div 
                          className="absolute top-0 bottom-0 w-0.5 bg-yellow-400 z-40 cursor-ew-resize group/handle"
                          style={{ 
                            left: `${(localSplitFrame - segment.startFrame) * frameWidth}px`,
                            transform: 'translateX(-50%)'
                          }}
                          onMouseDown={handleHandleMouseDown}
                        >
                          <div className="absolute -top-1.5 -left-1 w-2.5 h-2.5 bg-yellow-400 rounded-full shadow-lg group-hover/handle:scale-125 transition-transform" />
                          <div className="absolute -bottom-1.5 -left-1 w-2.5 h-2.5 bg-yellow-400 rounded-full shadow-lg group-hover/handle:scale-125 transition-transform" />
                          {/* Tooltip for timecode */}
                          <div className="absolute -top-6 left-1/2 -translate-x-1/2 bg-yellow-400 text-black text-[8px] font-bold px-1 rounded opacity-0 group-hover/handle:opacity-100 transition-opacity whitespace-nowrap">
                            {formatTimecode(localSplitFrame)}
                          </div>
                        </div>
                      )}
                    </div>
                  );
                })}
                
                {/* Removed demo marker */}
                {/* Version Specific Annotations */}
                {(v.annotations || []).map(ann => (
                  <div 
                    key={ann.id}
                    className="absolute cursor-help group/ann z-20"
                    style={{ left: `${ann.frame * frameWidth}px`, transform: 'translateX(-50%)' }}
                    onClick={(e) => { e.stopPropagation(); setCurrentTime(ann.frame); }}
                  >
                    {ann.type === 'auto' ? (
                      /* AI QC: Red Upward Triangle */
                      <div className="w-0 h-0 border-l-[4px] border-l-transparent border-r-[4px] border-r-transparent border-b-[6px] border-b-red-500 drop-shadow-[0_0_2px_rgba(239,68,68,0.5)]" />
                    ) : (
                      /* Manual: Blue Downward Triangle */
                      <div className="w-0 h-0 border-l-[4px] border-l-transparent border-r-[4px] border-r-transparent border-t-[6px] border-t-blue-400 drop-shadow-[0_0_2px_rgba(96,165,250,0.5)]" />
                    )}
                    
                    {/* Tooltip */}
                    <div className={cn(
                      "absolute -top-8 left-1/2 -translate-x-1/2 text-white text-[8px] px-1.5 py-0.5 rounded whitespace-nowrap opacity-0 group-hover/ann:opacity-100 transition-opacity z-50 pointer-events-none",
                      ann.type === 'auto' ? "bg-red-500" : "bg-blue-400"
                    )}>
                      {ann.type === 'auto' ? 'AI QC: ' : 'Manual: '}{ann.label} ({formatTimecode(ann.frame)})
                    </div>
                  </div>
                ))}
              </div>
            </div>
          ))}

          {/* AI Diffs Track */}
          <div className="flex items-center gap-4 mt-1">
            <div className="w-16 text-[9px] font-bold uppercase tracking-tighter text-red-500 shrink-0 flex items-center gap-1">
              <div className="w-1.5 h-1.5 rounded-full bg-red-500 animate-pulse" />
              AI DIFFS
            </div>
            <div className="flex-1 h-4 flex items-center relative bg-red-500/5 rounded border border-red-500/10">
              {/* AI Differences (Red Upward Triangles) */}
              {differences.map(diff => (
                <div 
                  key={diff.id}
                  className="absolute cursor-help group/diff z-10"
                  style={{ left: `${diff.frame * frameWidth}px`, transform: 'translateX(-50%)' }}
                  title={diff.description}
                  onClick={() => setCurrentTime(diff.frame)}
                >
                  <div className="w-0 h-0 border-l-[4px] border-l-transparent border-r-[4px] border-r-transparent border-b-[6px] border-b-red-500 drop-shadow-[0_0_2px_rgba(239,68,68,0.5)]" />
                  <div className="absolute -top-8 left-1/2 -translate-x-1/2 bg-red-500 text-white text-[8px] px-1.5 py-0.5 rounded whitespace-nowrap opacity-0 group-hover/diff:opacity-100 transition-opacity z-50 pointer-events-none">
                    {diff.description} ({formatTimecode(diff.frame)})
                  </div>
                </div>
              ))}

              {/* Global Manual Annotations (Yellow Downward Triangles) */}
              {annotations.map(ann => (
                <div 
                  key={ann.id}
                  className="absolute cursor-help group/ann z-10"
                  style={{ left: `${ann.frame * frameWidth}px`, transform: 'translateX(-50%)' }}
                  title={ann.label}
                  onClick={() => setCurrentTime(ann.frame)}
                >
                  <div className="w-0 h-0 border-l-[4px] border-l-transparent border-r-[4px] border-r-transparent border-t-[6px] border-t-yellow-400 drop-shadow-[0_0_2px_rgba(250,204,21,0.5)]" />
                  <div className="absolute -top-8 left-1/2 -translate-x-1/2 bg-yellow-400 text-black text-[8px] px-1.5 py-0.5 rounded whitespace-nowrap opacity-0 group-hover/ann:opacity-100 transition-opacity z-50 pointer-events-none font-bold">
                    {ann.label} ({formatTimecode(ann.frame)})
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Global Playhead */}
        <div 
          className={cn(
            "absolute top-0 bottom-0 w-px bg-white z-30 shadow-[0_0_10px_rgba(255,255,255,0.5)] cursor-ew-resize group/playhead",
            isDraggingPlayhead ? "bg-matchbox-accent" : ""
          )}
          style={{ left: `${trackPaddingLeft + (currentTime * frameWidth)}px` }}
          onMouseDown={handlePlayheadMouseDown}
        >
          <div className={cn(
            "absolute -top-1 -left-1.5 w-3 h-3 bg-white rotate-45 shadow-sm transition-colors",
            isDraggingPlayhead ? "bg-matchbox-accent" : ""
          )} />
          <div className="absolute top-0 bottom-0 w-px bg-white/20 -left-4 right-4 blur-sm pointer-events-none" />
          
          {/* Playhead Label */}
          <div className="absolute -top-6 left-1/2 -translate-x-1/2 bg-white text-black text-[9px] font-bold px-1 rounded opacity-0 group-hover/playhead:opacity-100 transition-opacity pointer-events-none whitespace-nowrap">
            {formatTimecode(currentTime)}
          </div>
        </div>
      </div>

      {/* Context Menu */}
      <AnimatePresence>
        {contextMenu.visible && (
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.95 }}
            className="fixed z-[100] bg-matchbox-panel border border-matchbox-border rounded-lg shadow-2xl py-1 min-w-[160px]"
            style={{ left: contextMenu.x, top: contextMenu.y }}
            onClick={(e) => e.stopPropagation()}
          >
            <button 
              onClick={() => { onTogglePlay(); closeContextMenu(); }}
              className="w-full px-3 py-2 text-left text-xs hover:bg-matchbox-accent/20 flex items-center gap-2 transition-colors"
            >
              <Play size={14} className="text-matchbox-text-dim" />
              <span>Play / Pause</span>
            </button>
            <div className="h-px bg-matchbox-border my-1 mx-2" />
            <button 
              onClick={() => handleSplit(contextMenu.versionId)}
              className="w-full px-3 py-2 text-left text-xs hover:bg-matchbox-accent/20 flex items-center gap-2 transition-colors"
            >
              <Scissors size={14} className="text-matchbox-text-dim" />
              <span>{localSplitFrame !== null ? 'Split at Handle' : 'Split at Playhead'}</span>
            </button>
            {contextMenu.segmentId && (
              <div className="border-t border-matchbox-border mt-1 pt-1">
                {isRenaming ? (
                  <form onSubmit={handleRenameSubmit} className="px-3 py-2">
                    <input
                      autoFocus
                      type="text"
                      value={renameValue}
                      onChange={(e) => setRenameValue(e.target.value)}
                      onBlur={() => !renameValue.trim() && setIsRenaming(false)}
                      className="w-full bg-black/40 border border-matchbox-accent/50 rounded px-2 py-1 text-xs text-white focus:outline-none focus:border-matchbox-accent"
                      placeholder="Enter name..."
                    />
                    <div className="flex justify-end gap-2 mt-2">
                      <button 
                        type="button"
                        onClick={() => setIsRenaming(false)}
                        className="text-[10px] text-matchbox-text-dim hover:text-white"
                      >
                        Cancel
                      </button>
                      <button 
                        type="submit"
                        className="text-[10px] text-matchbox-accent font-bold"
                      >
                        Save
                      </button>
                    </div>
                  </form>
                ) : (
                  <button 
                    onClick={() => setIsRenaming(true)}
                    className="w-full px-3 py-2 text-left text-xs hover:bg-matchbox-accent/20 flex items-center gap-2 transition-colors"
                  >
                    <div className="w-3.5 h-3.5 border border-matchbox-text-dim rounded-[2px] flex items-center justify-center text-[8px] font-bold">T</div>
                    <span>Rename Segment</span>
                  </button>
                )}
              </div>
            )}
            <button 
              onClick={() => handleMerge(contextMenu.versionId)}
              disabled={selectedSegments.versionId !== contextMenu.versionId || selectedSegments.segmentIds.length < 2}
              className="w-full px-3 py-2 text-left text-xs hover:bg-matchbox-accent/20 flex items-center gap-2 transition-colors disabled:opacity-30 disabled:hover:bg-transparent"
            >
              <Combine size={14} className="text-matchbox-text-dim" />
              <span>Merge Selected</span>
            </button>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};
