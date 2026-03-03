import React from 'react';
import { Maximize2 } from 'lucide-react';
import { PlayerPane, LoadingOverlay } from './PlayerPane';
import { VideoPlayer } from './VideoPlayer';
import { AnimatePresence, motion } from 'motion/react';
import { Version, Annotation, Difference } from '../../types';
import { cn } from '../../lib/utils';
import { AnnotationOverlay } from './AnnotationOverlay';
import { Plus, X, Check } from 'lucide-react';
import {useT} from '../../i18n/i18n';

interface PlayerAreaProps {
  playerRef: React.RefObject<HTMLDivElement | null>;
  versionA: Version;
  versionB: Version;
  borderColors: { a: string; b: string; c: string };
  paneWidths: { left: number; middle: number; right: number };
  loadingState: { active: boolean; progress: number; target: 'A' | 'B' | null };
  isDraggingOver: 'A' | 'B' | null;
  currentTime: number;
  isPlaying: boolean;
  localSplitFrame: number | null;
  localSplitVersionId: string | null;
  isDraggingHandle: boolean;
  annotations: Annotation[];
  differences: Difference[];
  onAddAnnotation: (annotation: Omit<Annotation, 'id'>, versionId?: string) => void;
  onDrop: (e: React.DragEvent, target: 'A' | 'B') => void;
  onDragOver: (e: React.DragEvent, target: 'A' | 'B') => void;
  onDragLeave: () => void;
  onDividerMouseDown: (divider: 'left' | 'right') => void;
  onResetLayout: () => void;
}

const formatTimecode = (frame: number, fps = 24) => {
  const h = Math.floor(frame / (3600 * fps));
  const m = Math.floor((frame % (3600 * fps)) / (60 * fps));
  const s = Math.floor((frame % (60 * fps)) / fps);
  const f = frame % fps;
  return `${h.toString().padStart(2, '0')}:${m.toString().padStart(2, '0')}:${s.toString().padStart(2, '0')}:${f.toString().padStart(2, '0')}`;
};

const getSegmentHUDInfo = (frame: number, version: Version) => {
  const segment = version.timeList.find(s => frame >= s.startFrame && frame < s.endFrame);
  if (!segment) return null;
  const currentInSegment = frame - segment.startFrame + 1;
  const totalInSegment = segment.endFrame - segment.startFrame;
  return {
    name: segment.name,
    current: currentInSegment,
    total: totalInSegment
  };
};

export const PlayerArea: React.FC<PlayerAreaProps> = ({
  playerRef,
  versionA,
  versionB,
  borderColors,
  paneWidths,
  loadingState,
  isDraggingOver,
  currentTime,
  isPlaying,
  localSplitFrame,
  localSplitVersionId,
  isDraggingHandle,
  onDrop,
  onDragOver,
  onDragLeave,
  onDividerMouseDown,
  onResetLayout,
  annotations,
  differences,
  onAddAnnotation
}) => {
  const t = useT();
  const [contextMenu, setContextMenu] = React.useState<{ x: number, y: number, visible: boolean, target: 'A' | 'B' | 'DIFF' } | null>(null);
  const [isDrawing, setIsDrawing] = React.useState(false);
  const [drawingTarget, setDrawingTarget] = React.useState<'A' | 'B' | 'DIFF'>('DIFF');
  const [drawingRect, setDrawingRect] = React.useState<{ x: number, y: number, width: number, height: number } | null>(null);
  const [drawStart, setDrawStart] = React.useState<{ x: number, y: number } | null>(null);
  const [showLabelInput, setShowLabelInput] = React.useState(false);
  const [newLabel, setNewLabel] = React.useState('');

  const hudA = getSegmentHUDInfo(currentTime, versionA);
  const hudB = getSegmentHUDInfo(currentTime, versionB);

  const localHudA = (localSplitFrame !== null && localSplitVersionId === versionA.id) ? getSegmentHUDInfo(localSplitFrame, versionA) : null;
  const localHudB = (localSplitFrame !== null && localSplitVersionId === versionB.id) ? getSegmentHUDInfo(localSplitFrame, versionB) : null;

  const handleContextMenu = (e: React.MouseEvent, target: 'A' | 'B' | 'DIFF') => {
    e.preventDefault();
    e.stopPropagation();
    setContextMenu({ x: e.clientX, y: e.clientY, visible: true, target });
  };

  const startDrawing = (target: 'A' | 'B' | 'DIFF' = 'DIFF') => {
    setIsDrawing(true);
    setDrawingTarget(target);
    setContextMenu(null);
    setDrawingRect(null);
  };

  const createMouseHandlers = (target: 'A' | 'B' | 'DIFF') => ({
    onMouseDown: (e: React.MouseEvent) => {
      if (!isDrawing) return;
      if (drawingTarget !== target) return;

      if (!e.shiftKey) return;
      e.preventDefault();
      e.stopPropagation();
      const rect = e.currentTarget.getBoundingClientRect();
      const x = ((e.clientX - rect.left) / rect.width) * 100;
      const y = ((e.clientY - rect.top) / rect.height) * 100;
      setDrawStart({ x, y });
      setDrawingRect({ x, y, width: 0, height: 0 });
    },
    onMouseMove: (e: React.MouseEvent) => {
      if (!isDrawing || !drawStart) return;
      if (drawingTarget !== target) return;

      e.preventDefault();
      e.stopPropagation();
      const rect = e.currentTarget.getBoundingClientRect();
      const currentX = ((e.clientX - rect.left) / rect.width) * 100;
      const currentY = ((e.clientY - rect.top) / rect.height) * 100;

      const x = Math.min(drawStart.x, currentX);
      const y = Math.min(drawStart.y, currentY);
      const width = Math.abs(currentX - drawStart.x);
      const height = Math.abs(currentY - drawStart.y);

      setDrawingRect({ x, y, width, height });
    },
    onMouseUp: (e: React.MouseEvent) => {
      if (!isDrawing || !drawingRect || !drawStart) return;
      if (drawingTarget !== target) return;

      e.preventDefault();
      e.stopPropagation();
      if (drawingRect.width > 1 && drawingRect.height > 1) {
        setShowLabelInput(true);
      }
      setIsDrawing(false);
      setDrawStart(null);
    }
  });

  const handlersA = createMouseHandlers('A');
  const handlersB = createMouseHandlers('B');
  const handlersDiff = createMouseHandlers('DIFF');

  const confirmAnnotation = () => {
    if (drawingRect && newLabel) {
      const versionId = drawingTarget === 'A' ? versionA.id : 
                        drawingTarget === 'B' ? versionB.id : undefined;
      
      onAddAnnotation({
        frame: currentTime,
        x: drawingRect.x,
        y: drawingRect.y,
        width: drawingRect.width,
        height: drawingRect.height,
        label: newLabel,
        type: 'manual',
        author: 'Current User'
      }, versionId);
      setDrawingRect(null);
      setNewLabel('');
      setShowLabelInput(false);
    }
  };

  const cancelDrawing = () => {
    setDrawingRect(null);
    setShowLabelInput(false);
    setNewLabel('');
  };

  return (
    <div 
      ref={playerRef}
      className={cn(
        "flex-1 bg-black flex items-center justify-center relative group overflow-hidden",
        isDrawing ? "cursor-crosshair" : ""
      )}
      onContextMenu={(e) => handleContextMenu(e, 'DIFF')}
      onClick={() => setContextMenu(null)}
    >
      <div className="w-full h-full relative flex">
        <PlayerPane 
          title={t('player.reference')}
          versionName={versionA.name}
          thumbnail={versionA.thumbnail}
          videoUrl={versionA.videoUrl}
          width={`${paneWidths.left}%`}
          borderColor={borderColors.a}
          isLoading={loadingState.active && loadingState.target === 'A'}
          loadingProgress={loadingState.progress}
          isDraggingOver={isDraggingOver === 'A'}
          onDrop={(e) => onDrop(e, 'A')}
          onDragOver={(e) => onDragOver(e, 'A')}
          onDragLeave={onDragLeave}
          localSplitFrame={localSplitVersionId === versionA.id ? localSplitFrame : null}
          onContextMenu={(e) => handleContextMenu(e, 'A')}
          isPlaying={isPlaying}
          currentTime={currentTime}
          {...handlersA}
        >
          {isDrawing && drawingTarget === 'A' && (
            <div className="absolute bottom-4 left-1/2 -translate-x-1/2 z-50 bg-black/70 border border-white/10 px-3 py-1 rounded-full text-[10px] font-mono text-white pointer-events-none">
              {t('player.hint.drawAnnotation')}
            </div>
          )}
          {/* Version A Annotations */}
          <AnnotationOverlay 
            annotations={versionA.annotations || []}
            differences={[]}
            currentTime={currentTime}
          />
          
          {/* Active Drawing Rect for A */}
          {drawingRect && drawingTarget === 'A' && (
            <div 
              className="absolute border-2 border-yellow-400 z-40"
              style={{
                left: `${drawingRect.x}%`,
                top: `${drawingRect.y}%`,
                width: `${drawingRect.width}%`,
                height: `${drawingRect.height}%`,
              }}
            />
          )}

          {/* HUD Overlay A */}
          <div className="absolute top-12 left-4 z-20 flex flex-col gap-1 pointer-events-none">
            {hudA && (
              <div className="bg-black/60 backdrop-blur-sm px-2 py-1 rounded border border-white/10 flex items-center gap-2">
                <div className="w-1.5 h-1.5 rounded-full bg-white shadow-[0_0_5px_white]" />
                <span className="text-[10px] font-mono text-white">
                  {formatTimecode(currentTime)} - {hudA.name} ({hudA.current}/{hudA.total})
                </span>
              </div>
            )}
            {localHudA && (
              <div className="bg-yellow-400/90 px-2 py-1 rounded flex items-center gap-2 shadow-lg">
                <div className="w-1.5 h-1.5 rounded-full bg-black" />
                <span className="text-[10px] font-mono text-black font-bold">
                  {formatTimecode(localSplitFrame!)} - {localHudA.name} ({localHudA.current}/{localHudA.total})
                </span>
              </div>
            )}
          </div>
        </PlayerPane>

        <div 
          className="w-1 bg-matchbox-border hover:bg-matchbox-accent cursor-col-resize z-30 transition-colors"
          onMouseDown={() => onDividerMouseDown('left')}
        />

        <div 
          className="relative border-r border-matchbox-border bg-black flex items-center justify-center overflow-hidden"
          style={{ width: `${paneWidths.middle}%` }}
          {...handlersDiff}
        >
          <div className="w-full h-full relative">
            <div className="absolute inset-0">
              <VideoPlayer
                videoUrl={versionA.videoUrl}
                thumbnail={versionA.thumbnail}
                isPlaying={isPlaying}
                currentTime={currentTime}
                isScrubbing={localSplitFrame !== null && localSplitVersionId === versionA.id}
              />
            </div>
            <div className="absolute inset-0 mix-blend-difference opacity-50">
              <VideoPlayer
                videoUrl={versionB.videoUrl}
                thumbnail={versionB.thumbnail}
                isPlaying={isPlaying}
                currentTime={currentTime}
                isScrubbing={localSplitFrame !== null && localSplitVersionId === versionB.id}
              />
            </div>
            {localSplitFrame !== null && (
              <div className="absolute inset-0 bg-yellow-400/10 backdrop-blur-[1px] pointer-events-none" />
            )}

            {/* Differences and Annotations Overlay */}
            <AnnotationOverlay 
              annotations={annotations}
              differences={differences}
              currentTime={currentTime}
            />

            {/* Active Drawing Rect */}
            {drawingRect && drawingTarget === 'DIFF' && (
              <div 
                className="absolute border-2 border-yellow-400 z-40"
                style={{
                  left: `${drawingRect.x}%`,
                  top: `${drawingRect.y}%`,
                  width: `${drawingRect.width}%`,
                  height: `${drawingRect.height}%`,
                }}
              />
            )}
          </div>
          {borderColors.c && (
            <div
              className="absolute inset-0 pointer-events-none z-[60]"
              style={{border: `2px solid ${borderColors.c}`}}
            />
          )}
          <div className="absolute top-4 left-4 bg-matchbox-accent/80 px-2 py-1 rounded text-[10px] font-mono text-white z-20">
            {t('player.overlay')}
          </div>

          {/* HUD Overlay DIFF (Only show global playhead info) */}
          <div className="absolute top-12 left-4 z-20 flex flex-col gap-1 pointer-events-none">
            {hudA && (
              <div className="bg-black/60 backdrop-blur-sm px-2 py-1 rounded border border-white/10 flex items-center gap-2">
                <div className="w-1.5 h-1.5 rounded-full bg-white shadow-[0_0_5px_white]" />
                <span className="text-[10px] font-mono text-white">
                  {formatTimecode(currentTime)} - {hudA.name} ({hudA.current}/{hudA.total})
                </span>
              </div>
            )}
          </div>
          
          <AnimatePresence>
            {loadingState.active && (
              <motion.div 
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                className="absolute inset-0 bg-black/40 backdrop-blur-[2px] z-30 flex items-center justify-center"
              >
                <div className="flex flex-col items-center">
                  <div className="w-8 h-8 border-2 border-matchbox-accent border-t-transparent rounded-full animate-spin mb-2" />
                  <span className="text-[10px] font-mono text-matchbox-accent uppercase tracking-widest">{t('player.syncing')}</span>
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </div>

        <div 
          className="w-1 bg-matchbox-border hover:bg-matchbox-accent cursor-col-resize z-30 transition-colors"
          onMouseDown={() => onDividerMouseDown('right')}
        />

        <PlayerPane 
          title={t('player.comparison')}
          versionName={versionB.name}
          thumbnail={versionB.thumbnail}
          videoUrl={versionB.videoUrl}
          width={`${paneWidths.right}%`}
          borderColor={borderColors.b}
          isLoading={loadingState.active && loadingState.target === 'B'}
          loadingProgress={loadingState.progress}
          isDraggingOver={isDraggingOver === 'B'}
          onDrop={(e) => onDrop(e, 'B')}
          onDragOver={(e) => onDragOver(e, 'B')}
          onDragLeave={onDragLeave}
          align="right"
          localSplitFrame={localSplitVersionId === versionB.id ? localSplitFrame : null}
          onContextMenu={(e) => handleContextMenu(e, 'B')}
          isPlaying={isPlaying}
          currentTime={currentTime}
          {...handlersB}
        >
          {isDrawing && drawingTarget === 'B' && (
            <div className="absolute bottom-4 left-1/2 -translate-x-1/2 z-50 bg-black/70 border border-white/10 px-3 py-1 rounded-full text-[10px] font-mono text-white pointer-events-none">
              {t('player.hint.drawAnnotation')}
            </div>
          )}
          {/* Version B Annotations */}
          <AnnotationOverlay 
            annotations={versionB.annotations || []}
            differences={[]}
            currentTime={currentTime}
          />
          
          {/* Active Drawing Rect for B */}
          {drawingRect && drawingTarget === 'B' && (
            <div 
              className="absolute border-2 border-yellow-400 z-40"
              style={{
                left: `${drawingRect.x}%`,
                top: `${drawingRect.y}%`,
                width: `${drawingRect.width}%`,
                height: `${drawingRect.height}%`,
              }}
            />
          )}

          {/* HUD Overlay B */}
          <div className="absolute top-12 right-4 z-20 flex flex-col items-end gap-1 pointer-events-none">
            {hudB && (
              <div className="bg-black/60 backdrop-blur-sm px-2 py-1 rounded border border-white/10 flex items-center gap-2">
                <span className="text-[10px] font-mono text-white">
                  {formatTimecode(currentTime)} - {hudB.name} ({hudB.current}/{hudB.total})
                </span>
                <div className="w-1.5 h-1.5 rounded-full bg-white shadow-[0_0_5px_white]" />
              </div>
            )}
            {localHudB && (
              <div className="bg-yellow-400/90 px-2 py-1 rounded flex items-center gap-2 shadow-lg">
                <span className="text-[10px] font-mono text-black font-bold">
                  {formatTimecode(localSplitFrame!)} - {localHudB.name} ({localHudB.current}/{localHudB.total})
                </span>
                <div className="w-1.5 h-1.5 rounded-full bg-black" />
              </div>
            )}
          </div>
        </PlayerPane>
      </div>

      <div className="absolute bottom-4 left-1/2 -translate-x-1/2 flex items-center gap-2 bg-black/60 backdrop-blur-md px-4 py-2 rounded-full border border-white/10 opacity-0 group-hover:opacity-100 transition-opacity z-40">
        <button 
          onClick={onResetLayout}
          className="px-3 py-1 bg-white/10 hover:bg-white/20 rounded text-[10px] font-bold uppercase tracking-tighter"
        >
          {t('player.resetLayout')}
        </button>
        <div className="w-px h-4 bg-white/20 mx-1" />
        <button 
          onClick={() => startDrawing('DIFF')}
          className={cn(
            "p-2 rounded-full transition-colors",
            isDrawing ? "bg-yellow-400 text-black" : "hover:bg-white/10 text-matchbox-text-dim"
          )}
          title={t('player.addAnnotation')}
        >
          <Plus size={16} />
        </button>
        <button className="p-2 hover:bg-white/10 rounded-full transition-colors text-matchbox-text-dim">
          <Maximize2 size={16} />
        </button>
      </div>

      {/* Context Menu */}
      <AnimatePresence>
        {contextMenu?.visible && (
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.95 }}
            className="fixed z-[100] bg-matchbox-bg border border-matchbox-border rounded-lg shadow-2xl py-1 min-w-[160px]"
            style={{ left: contextMenu.x, top: contextMenu.y }}
            onClick={(e) => e.stopPropagation()}
          >
            <button 
              onClick={() => startDrawing(contextMenu.target)}
              className="w-full px-4 py-2 text-left text-xs hover:bg-matchbox-accent hover:text-white flex items-center gap-2"
            >
              <Plus size={14} />
              {t('player.addAnnotation')}
            </button>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Label Input Modal */}
      <AnimatePresence>
        {showLabelInput && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="absolute inset-0 bg-black/60 backdrop-blur-sm z-[110] flex items-center justify-center p-4"
          >
            <motion.div
              initial={{ scale: 0.9, y: 20 }}
              animate={{ scale: 1, y: 0 }}
              className="bg-matchbox-bg border border-matchbox-border rounded-xl p-6 w-full max-w-sm shadow-2xl"
            >
              <h3 className="text-sm font-bold mb-4 flex items-center gap-2">
                <Plus size={16} className="text-yellow-400" />
                {t('annotation.new')}
              </h3>
              <input 
                autoFocus
                type="text"
                placeholder={t('annotation.placeholder')}
                className="w-full bg-black/40 border border-matchbox-border rounded-lg px-4 py-2 text-sm mb-6 focus:outline-none focus:border-matchbox-accent"
                value={newLabel}
                onChange={(e) => setNewLabel(e.target.value)}
                onKeyDown={(e) => e.key === 'Enter' && confirmAnnotation()}
              />
              <div className="flex justify-end gap-3">
                <button 
                  onClick={cancelDrawing}
                  className="px-4 py-2 text-xs font-bold text-matchbox-text-dim hover:text-white flex items-center gap-2"
                >
                  <X size={14} />
                  {t('annotation.cancel')}
                </button>
                <button 
                  onClick={confirmAnnotation}
                  disabled={!newLabel}
                  className="px-4 py-2 bg-matchbox-accent text-white rounded-lg text-xs font-bold flex items-center gap-2 disabled:opacity-50 disabled:cursor-not-allowed"
                >
                  <Check size={14} />
                  {t('annotation.save')}
                </button>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};
