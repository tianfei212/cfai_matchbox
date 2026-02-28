import React from 'react';

export const Footer: React.FC = () => {
  return (
    <footer className="h-6 bg-matchbox-panel border-t border-matchbox-border flex items-center justify-between px-3 shrink-0">
      <div className="flex items-center gap-4">
        <div className="flex items-center gap-1.5">
          <div className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse" />
          <span className="text-[10px] font-mono text-matchbox-text-dim uppercase tracking-tighter">Server Connected</span>
        </div>
        <div className="h-3 w-px bg-matchbox-border" />
        <span className="text-[10px] font-mono text-matchbox-text-dim uppercase tracking-tighter">Cache: 4.2GB / 10GB</span>
      </div>
      <div className="flex items-center gap-4">
        <span className="text-[10px] font-mono text-matchbox-text-dim uppercase tracking-tighter">User: tianfei212</span>
        <span className="text-[10px] font-mono text-matchbox-text-dim uppercase tracking-tighter">Matchbox v2.4.1-stable</span>
      </div>
    </footer>
  );
};
