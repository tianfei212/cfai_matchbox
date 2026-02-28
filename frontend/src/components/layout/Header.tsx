import React from 'react';
import { Search, Settings, User } from 'lucide-react';

interface HeaderProps {
  projectCode: string;
  shotCode: string;
}

export const Header: React.FC<HeaderProps> = ({ projectCode, shotCode }) => {
  return (
    <header className="h-14 border-b border-matchbox-border flex items-center justify-between px-4 bg-matchbox-panel shrink-0">
      <div className="flex items-center gap-6">
        <div className="flex items-center gap-2">
          <div className="w-8 h-8 bg-matchbox-accent rounded flex items-center justify-center font-bold text-white">M</div>
          <span className="font-semibold tracking-tight">MATCHBOX</span>
        </div>
        <div className="h-6 w-px bg-matchbox-border" />
        <div className="flex items-center gap-2">
          <span className="text-matchbox-text-dim text-sm uppercase tracking-widest font-mono">Project:</span>
          <span className="text-sm font-medium">{projectCode}</span>
        </div>
        <div className="flex items-center gap-2">
          <span className="text-matchbox-text-dim text-sm uppercase tracking-widest font-mono">Shot:</span>
          <span className="text-sm font-bold text-matchbox-accent">{shotCode}</span>
        </div>
      </div>
      
      <div className="flex items-center gap-4">
        <div className="flex items-center gap-2 bg-black/20 px-3 py-1 rounded border border-matchbox-border">
          <Search size={14} className="text-matchbox-text-dim" />
          <input 
            type="text" 
            placeholder="Search shots..." 
            className="bg-transparent border-none outline-none text-xs w-32 focus:w-48 transition-all"
          />
        </div>
        <button className="p-2 hover:bg-white/5 rounded transition-colors">
          <Settings size={18} className="text-matchbox-text-dim" />
        </button>
        <div className="w-8 h-8 rounded-full bg-matchbox-accent/20 border border-matchbox-accent/40 flex items-center justify-center overflow-hidden">
          <User size={16} className="text-matchbox-accent" />
        </div>
      </div>
    </header>
  );
};
