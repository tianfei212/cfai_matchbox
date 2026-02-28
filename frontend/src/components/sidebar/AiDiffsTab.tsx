import React from 'react';
import { Annotation, Difference } from '../../types';
import { cn } from '../../lib/utils';
import {useT} from '../../i18n/i18n';

type AiDiffsItem =
  | { kind: 'diff'; id: string; frame: number; description: string; confidence: number }
  | { kind: 'manual'; id: string; frame: number; label: string; author?: string };

const formatTimecode = (frame: number, fps: number = 24) => {
  const h = Math.floor(frame / (fps * 3600));
  const m = Math.floor((frame % (fps * 3600)) / (fps * 60));
  const s = Math.floor((frame % (fps * 60)) / fps);
  const f = frame % fps;
  return `${h.toString().padStart(2, '0')}:${m.toString().padStart(2, '0')}:${s.toString().padStart(2, '0')}:${f.toString().padStart(2, '0')}`;
};

interface AiDiffsTabProps {
  differences: Difference[];
  annotations: Annotation[];
  onSeek: (frame: number) => void;
}

export const AiDiffsTab: React.FC<AiDiffsTabProps> = ({ differences, annotations, onSeek }) => {
  const t = useT();
  const items = React.useMemo<AiDiffsItem[]>(() => {
    const diffItems: AiDiffsItem[] = differences.map(d => ({
      kind: 'diff',
      id: d.id,
      frame: d.frame,
      description: d.description,
      confidence: d.confidence
    }));
    const manualItems: AiDiffsItem[] = annotations.map(a => ({
      kind: 'manual',
      id: a.id,
      frame: a.frame,
      label: a.label,
      author: a.author
    }));
    return [...diffItems, ...manualItems].sort((a, b) => a.frame - b.frame);
  }, [differences, annotations]);

  if (items.length === 0) {
    return (
      <div className="text-xs text-matchbox-text-dim">
        {t('aiDiffs.empty')}
      </div>
    );
  }

  return (
    <div className="space-y-3">
      <div className="flex items-center justify-between">
        <div className="text-[10px] font-bold uppercase tracking-widest text-matchbox-text-dim">
          {t('sidebar.aiDiffs')}
        </div>
        <div className="text-[10px] font-mono text-matchbox-text-dim">
          {t('qc.items', {count: items.length})}
        </div>
      </div>

      <div className="space-y-2">
        {items.map(item => (
          <button
            key={`${item.kind}-${item.id}`}
            onClick={() => onSeek(item.frame)}
            className={cn(
              "w-full text-left bg-black/20 rounded-lg p-3 border border-matchbox-border hover:border-matchbox-accent/40 hover:bg-black/30 transition-colors",
              item.kind === 'diff' ? "ring-0" : ""
            )}
          >
            <div className="flex items-center justify-between gap-3">
              <div className="flex items-center gap-2 min-w-0">
                <span
                  className={cn(
                    "text-[9px] font-bold uppercase tracking-widest px-2 py-0.5 rounded-full shrink-0",
                    item.kind === 'diff'
                      ? "bg-red-500/20 text-red-400 border border-red-500/30"
                      : "bg-yellow-400/15 text-yellow-300 border border-yellow-400/25"
                  )}
                >
                  {item.kind === 'diff' ? 'AI' : t('qc.manual')}
                </span>
                <span className="text-xs font-medium text-matchbox-text truncate">
                  {item.kind === 'diff' ? item.description : item.label}
                </span>
              </div>
              <span className="text-[10px] font-mono text-matchbox-text-dim shrink-0">
                {formatTimecode(item.frame)}
              </span>
            </div>

            <div className="mt-1 flex items-center justify-between">
              <span className="text-[10px] text-matchbox-text-dim">
                {t('qc.frame')} {item.frame}
                {item.kind === 'manual' && item.author ? ` • ${item.author}` : ''}
              </span>
              {item.kind === 'diff' && (
                <span className="text-[10px] text-red-400 font-mono">
                  {Math.round(item.confidence * 100)}%
                </span>
              )}
            </div>
          </button>
        ))}
      </div>
    </div>
  );
};
