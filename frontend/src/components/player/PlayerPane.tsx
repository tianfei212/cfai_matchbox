import React from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { cn } from '../../lib/utils';
import {useT} from '../../i18n/i18n';
import { VideoPlayer } from './VideoPlayer';

interface LoadingOverlayProps {
  progress: number;
  label?: string;
}

export const LoadingOverlay: React.FC<LoadingOverlayProps> = ({ progress, label }) => {
  const t = useT();
  const resolvedLabel = label ?? t('player.loadingMedia');
  return (
    <motion.div 
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="absolute inset-0 bg-black/80 backdrop-blur-sm z-30 flex flex-col items-center justify-center"
    >
      <div className="w-48 h-1 bg-matchbox-border rounded-full overflow-hidden mb-4">
        <motion.div 
          className="h-full bg-matchbox-accent"
          initial={{ width: 0 }}
          animate={{ width: `${progress}%` }}
        />
      </div>
      <span className="text-2xl font-mono font-bold text-matchbox-accent">
        {Math.round(progress)}%
      </span>
      <span className="text-[10px] font-mono text-matchbox-text-dim mt-2 uppercase tracking-widest">{resolvedLabel}</span>
    </motion.div>
  );
};

interface PlayerPaneProps {
  title: string;
  versionName: string;
  thumbnail: string;
  videoUrl?: string;
  width: string;
  borderColor?: string;
  isLoading: boolean;
  loadingProgress: number;
  isDraggingOver: boolean;
  onDrop: (e: React.DragEvent) => void;
  onDragOver: (e: React.DragEvent) => void;
  onDragLeave: () => void;
  align?: 'left' | 'right';
  localSplitFrame?: number | null;
  onContextMenu?: (e: React.MouseEvent) => void;
  onMouseDown?: (e: React.MouseEvent) => void;
  onMouseMove?: (e: React.MouseEvent) => void;
  onMouseUp?: (e: React.MouseEvent) => void;
  children?: React.ReactNode;
  isPlaying?: boolean;
  currentTime?: number;
}

export const PlayerPane: React.FC<PlayerPaneProps> = ({
  title,
  versionName,
  thumbnail,
  videoUrl,
  width,
  borderColor,
  isLoading,
  loadingProgress,
  isDraggingOver,
  onDrop,
  onDragOver,
  onDragLeave,
  align = 'left',
  localSplitFrame,
  onContextMenu,
  onMouseDown,
  onMouseMove,
  onMouseUp,
  children,
  isPlaying = false,
  currentTime = 0
}) => {
  // Simulate frame change by adding a blur or brightness shift when dragging handle
  // In a real app, this would be a video.seek() call
  const isScrubbing = localSplitFrame !== null;

  return (
    <div 
      className={cn(
        "relative bg-black flex items-center justify-center overflow-hidden transition-all duration-200",
        align === 'left' ? "border-r border-matchbox-border" : "",
        isLoading ? "opacity-50" : "",
        isDraggingOver ? "bg-matchbox-accent/20 ring-2 ring-inset ring-matchbox-accent" : ""
      )}
      style={{width}}
      onDrop={onDrop}
      onDragOver={onDragOver}
      onDragLeave={onDragLeave}
      onContextMenu={onContextMenu}
      onMouseDown={onMouseDown}
      onMouseMove={onMouseMove}
      onMouseUp={onMouseUp}
    >
      <div className="w-full h-full relative">
        <VideoPlayer
          videoUrl={videoUrl}
          thumbnail={thumbnail}
          isPlaying={isPlaying}
          currentTime={currentTime}
          isScrubbing={isScrubbing}
        />
        {isScrubbing && (
          <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
            <div className="bg-yellow-400/20 backdrop-blur-[1px] inset-0 absolute" />
          </div>
        )}
      </div>
      <div className={cn(
        "absolute top-4 bg-black/60 px-2 py-1 rounded text-[10px] font-mono border border-white/10 z-20",
        align === 'left' ? "left-4" : "right-4"
      )}>
        {title}: {versionName}
      </div>
      
      {children}
      
      <AnimatePresence>
        {isLoading && <LoadingOverlay progress={loadingProgress} />}
      </AnimatePresence>
      {borderColor && (
        <div
          className="absolute inset-0 pointer-events-none z-[60]"
          style={{border: `2px solid ${borderColor}`}}
        />
      )}
    </div>
  );
};
