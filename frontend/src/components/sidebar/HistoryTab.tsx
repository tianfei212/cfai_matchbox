import React from 'react';
import { motion } from 'motion/react';
import { CheckCircle2, Clock, AlertCircle, MoreVertical } from 'lucide-react';
import { cn } from '../../lib/utils';
import { Version } from '../../types';

interface HistoryTabProps {
  versions: Version[];
  activeVersionAId: string;
  onSelectA: (v: Version) => void;
  onSelectB: (v: Version) => void;
}

export const HistoryTab: React.FC<HistoryTabProps> = ({
  versions,
  activeVersionAId,
  onSelectA,
  onSelectB
}) => {
  return (
    <div className="space-y-4">
      {versions.map((v) => (
        <motion.div 
          key={v.id}
          initial={{ opacity: 0, x: 20 }}
          animate={{ opacity: 1, x: 0 }}
          draggable
          onDragStart={(e) => {
            e.dataTransfer.setData('version', JSON.stringify(v));
          }}
          className={cn(
            "group p-3 rounded-lg border transition-all cursor-grab active:cursor-grabbing",
            v.id === activeVersionAId ? "bg-matchbox-accent/10 border-matchbox-accent/50" : "bg-black/20 border-matchbox-border hover:border-matchbox-text-dim/50"
          )}
          onClick={() => onSelectA(v)}
        >
          <div className="flex justify-between items-start mb-2">
            <div className="flex items-center gap-2">
              <span className="text-sm font-bold">{v.name}</span>
              {v.status === 'approved' && <CheckCircle2 size={14} className="text-emerald-500" />}
              {v.status === 'pending' && <Clock size={14} className="text-amber-500" />}
              {v.status === 'rejected' && <AlertCircle size={14} className="text-rose-500" />}
            </div>
            <button className="opacity-0 group-hover:opacity-100 p-1 hover:bg-white/10 rounded transition-opacity">
              <MoreVertical size={14} className="text-matchbox-text-dim" />
            </button>
          </div>
          <div className="aspect-video rounded overflow-hidden mb-2 relative">
            <img src={v.thumbnail} className="w-full h-full object-cover" alt={v.name} referrerPolicy="no-referrer" />
            <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 flex items-center justify-center transition-opacity">
              <button 
                onClick={(e) => {
                  e.stopPropagation();
                  onSelectB(v);
                }}
                className="px-3 py-1 bg-white text-black text-[10px] font-bold rounded uppercase tracking-tighter"
              >
                Compare as B
              </button>
            </div>
          </div>
          <p className="text-[11px] text-matchbox-text-dim line-clamp-2 leading-relaxed mb-2">
            {v.description}
          </p>
          <div className="flex items-center justify-between mt-auto">
            <div className="flex items-center gap-1.5">
              <div className="w-4 h-4 rounded-full bg-matchbox-accent/20 flex items-center justify-center text-[8px] font-bold text-matchbox-accent">
                {v.author[0]}
              </div>
              <span className="text-[10px] text-matchbox-text-dim">{v.author}</span>
            </div>
            <span className="text-[10px] font-mono text-matchbox-text-dim/60">{v.timestamp.split(' ')[0]}</span>
          </div>
        </motion.div>
      ))}
    </div>
  );
};
