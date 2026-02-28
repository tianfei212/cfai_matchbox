import React from 'react';
import { Play, Pause, SkipBack, SkipForward } from 'lucide-react';
import { formatTimecode } from '../../utils/formatters';

interface PlaybackControlsProps {
  isPlaying: boolean;
  currentTime: number;
  totalFrames: number;
  onTogglePlay: () => void;
  onSeek: (frame: number) => void;
}

export const PlaybackControls: React.FC<PlaybackControlsProps> = ({
  isPlaying,
  currentTime,
  totalFrames,
  onTogglePlay,
  onSeek
}) => {
  return (
    <div className="h-16 border-t border-matchbox-border bg-matchbox-panel flex items-center justify-between px-6 shrink-0">
      <div className="flex items-center gap-4">
        <div className="flex items-center gap-1">
          <button className="p-2 hover:bg-white/5 rounded text-matchbox-text-dim">
            <SkipBack size={20} />
          </button>
          <button 
            onClick={onTogglePlay}
            className="w-10 h-10 flex items-center justify-center bg-matchbox-accent hover:bg-blue-600 rounded-full text-white transition-colors"
          >
            {isPlaying ? <Pause size={20} fill="currentColor" /> : <Play size={20} fill="currentColor" className="ml-1" />}
          </button>
          <button className="p-2 hover:bg-white/5 rounded text-matchbox-text-dim">
            <SkipForward size={20} />
          </button>
        </div>
        <div className="flex flex-col">
          <span className="text-xs font-mono text-matchbox-text-dim leading-none mb-1 uppercase tracking-tighter">Timecode</span>
          <span className="text-lg font-mono font-medium leading-none tabular-nums tracking-tight">
            {formatTimecode(currentTime)}
          </span>
        </div>
      </div>

      <div className="flex-1 max-w-2xl px-8">
        <div className="relative h-6 flex items-center">
          <div className="absolute inset-0 h-1.5 bg-matchbox-border rounded-full top-1/2 -translate-y-1/2" />
          <div 
            className="absolute left-0 h-1.5 bg-matchbox-accent rounded-full top-1/2 -translate-y-1/2" 
            style={{ width: `${(currentTime / totalFrames) * 100}%` }}
          />
          <input 
            type="range" 
            min="0" 
            max={totalFrames} 
            value={currentTime}
            onChange={(e) => onSeek(parseInt(e.target.value))}
            className="absolute inset-0 w-full h-full opacity-0 cursor-pointer z-10"
          />
          <div 
            className="absolute w-4 h-4 bg-white rounded-full shadow-lg top-1/2 -translate-y-1/2 -translate-x-1/2 pointer-events-none z-20"
            style={{ left: `${(currentTime / totalFrames) * 100}%` }}
          />
        </div>
        <div className="flex justify-between mt-1">
          <span className="text-[10px] font-mono text-matchbox-text-dim">00:00:00:00</span>
          <span className="text-[10px] font-mono text-matchbox-text-dim">1001</span>
          <span className="text-[10px] font-mono text-matchbox-text-dim">1240</span>
          <span className="text-[10px] font-mono text-matchbox-text-dim">00:00:10:00</span>
        </div>
      </div>

      <div className="flex items-center gap-4">
        <div className="flex flex-col items-end">
          <span className="text-xs font-mono text-matchbox-text-dim leading-none mb-1 uppercase tracking-tighter">Frame</span>
          <span className="text-lg font-mono font-medium leading-none tabular-nums tracking-tight">
            {currentTime + 1001}
          </span>
        </div>
        <div className="h-8 w-px bg-matchbox-border" />
        <div className="flex flex-col items-end">
          <span className="text-xs font-mono text-matchbox-text-dim leading-none mb-1 uppercase tracking-tighter">FPS</span>
          <span className="text-lg font-mono font-medium leading-none tracking-tight">24.00</span>
        </div>
      </div>
    </div>
  );
};
