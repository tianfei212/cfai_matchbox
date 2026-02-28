import React from 'react';
import { Version } from '../../types';
import { cn } from '../../lib/utils';
import {useT} from '../../i18n/i18n';

const formatTimecode = (frame: number, fps: number = 24) => {
  const h = Math.floor(frame / (fps * 3600));
  const m = Math.floor((frame % (fps * 3600)) / (fps * 60));
  const s = Math.floor((frame % (fps * 60)) / fps);
  const f = frame % fps;
  return `${h.toString().padStart(2, '0')}:${m.toString().padStart(2, '0')}:${s.toString().padStart(2, '0')}:${f.toString().padStart(2, '0')}`;
};

interface QCTabProps {
  title: string;
  version: Version;
  onSeek: (frame: number) => void;
}

export const QCTab: React.FC<QCTabProps> = ({ title, version, onSeek }) => {
  const t = useT();
  const items = React.useMemo(() => {
    return (version.annotations || []).slice().sort((a, b) => a.frame - b.frame);
  }, [version.annotations]);

  if (items.length === 0) {
    return (
      <div className="text-xs text-matchbox-text-dim">
        {title} {t('qc.empty')}
      </div>
    );
  }

  return (
    <div className="space-y-3">
      <div className="flex items-center justify-between">
        <div className="text-[10px] font-bold uppercase tracking-widest text-matchbox-text-dim">
          {title}
        </div>
        <div className="text-[10px] font-mono text-matchbox-text-dim">
          {t('qc.items', {count: items.length})}
        </div>
      </div>

      <div className="space-y-2">
        {items.map(ann => (
          <button
            key={ann.id}
            onClick={() => onSeek(ann.frame)}
            className="w-full text-left bg-black/20 rounded-lg p-3 border border-matchbox-border hover:border-matchbox-accent/40 hover:bg-black/30 transition-colors"
          >
            <div className="flex items-center justify-between gap-3">
              <div className="flex items-center gap-2 min-w-0">
                <span
                  className={cn(
                    "text-[9px] font-bold uppercase tracking-widest px-2 py-0.5 rounded-full shrink-0 border",
                    ann.type === 'auto'
                      ? "bg-red-500/20 text-red-400 border-red-500/30"
                      : "bg-blue-500/15 text-blue-300 border-blue-400/25"
                  )}
                >
                  {ann.type === 'auto' ? 'AI' : t('qc.manual')}
                </span>
                <span className="text-xs font-medium text-matchbox-text truncate">
                  {ann.label}
                </span>
              </div>
              <span className="text-[10px] font-mono text-matchbox-text-dim shrink-0">
                {formatTimecode(ann.frame)}
              </span>
            </div>

            <div className="mt-1 flex items-center justify-between">
              <span className="text-[10px] text-matchbox-text-dim">
                {t('qc.frame')} {ann.frame}
                {ann.author ? ` • ${ann.author}` : ''}
              </span>
              <span className="text-[10px] text-matchbox-text-dim font-mono">
                {Math.round(ann.x)}% {Math.round(ann.y)}% {Math.round(ann.width)}% {Math.round(ann.height)}%
              </span>
            </div>
          </button>
        ))}
      </div>
    </div>
  );
};
