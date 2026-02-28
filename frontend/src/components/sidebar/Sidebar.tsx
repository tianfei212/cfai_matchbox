import React from 'react';
import { ChevronRight, ChevronLeft } from 'lucide-react';
import { cn } from '../../lib/utils';
import { HistoryTab } from './HistoryTab';
import { AiDiffsTab } from './AiDiffsTab';
import { QCTab } from './QCTab';
import { Annotation, Difference, Version } from '../../types';

interface SidebarProps {
  isOpen: boolean;
  onToggle: () => void;
  activeTab: 'history' | 'diffs' | 'qcA' | 'qcB';
  onTabChange: (tab: 'history' | 'diffs' | 'qcA' | 'qcB') => void;
  versions: Version[];
  activeVersionAId: string;
  onSelectA: (v: Version) => void;
  onSelectB: (v: Version) => void;
  versionA: Version;
  versionB: Version;
  differences: Difference[];
  annotations: Annotation[];
  onSeek: (frame: number) => void;
}

export const Sidebar: React.FC<SidebarProps> = ({
  isOpen,
  onToggle,
  activeTab,
  onTabChange,
  versions,
  activeVersionAId,
  onSelectA,
  onSelectB,
  versionA,
  versionB,
  differences,
  annotations,
  onSeek
}) => {
  return (
    <>
      <aside 
        className={cn(
          "border-l border-matchbox-border bg-matchbox-panel flex flex-col transition-all duration-300 ease-in-out shrink-0 relative",
          isOpen ? "w-80" : "w-0 overflow-hidden border-none"
        )}
      >
        <div className="h-12 border-b border-matchbox-border flex items-center px-4 justify-between shrink-0">
          <div className="flex gap-3">
            <button 
              onClick={() => onTabChange('history')}
              className={cn(
                "text-xs font-bold uppercase tracking-widest transition-colors pb-4 mt-4 border-b-2",
                activeTab === 'history' ? "text-matchbox-accent border-matchbox-accent" : "text-matchbox-text-dim border-transparent hover:text-matchbox-text"
              )}
            >
              History
            </button>
            <button 
              onClick={() => onTabChange('diffs')}
              className={cn(
                "text-xs font-bold uppercase tracking-widest transition-colors pb-4 mt-4 border-b-2",
                activeTab === 'diffs' ? "text-matchbox-accent border-matchbox-accent" : "text-matchbox-text-dim border-transparent hover:text-matchbox-text"
              )}
            >
              AI DIFFS
            </button>
            <button 
              onClick={() => onTabChange('qcA')}
              className={cn(
                "text-xs font-bold uppercase tracking-widest transition-colors pb-4 mt-4 border-b-2",
                activeTab === 'qcA' ? "text-matchbox-accent border-matchbox-accent" : "text-matchbox-text-dim border-transparent hover:text-matchbox-text"
              )}
            >
              QC A
            </button>
            <button 
              onClick={() => onTabChange('qcB')}
              className={cn(
                "text-xs font-bold uppercase tracking-widest transition-colors pb-4 mt-4 border-b-2",
                activeTab === 'qcB' ? "text-matchbox-accent border-matchbox-accent" : "text-matchbox-text-dim border-transparent hover:text-matchbox-text"
              )}
            >
              QC B
            </button>
          </div>
          <button 
            onClick={onToggle}
            className="p-1 hover:bg-white/5 rounded text-matchbox-text-dim"
          >
            <ChevronRight size={16} />
          </button>
        </div>

        <div className="flex-1 overflow-y-auto custom-scrollbar p-4">
          {activeTab === 'history' ? (
            <HistoryTab 
              versions={versions}
              activeVersionAId={activeVersionAId}
              onSelectA={onSelectA}
              onSelectB={onSelectB}
            />
          ) : activeTab === 'diffs' ? (
            <AiDiffsTab differences={differences} annotations={annotations} onSeek={onSeek} />
          ) : activeTab === 'qcA' ? (
            <QCTab title="QC A" version={versionA} onSeek={onSeek} />
          ) : (
            <QCTab title="QC B" version={versionB} onSeek={onSeek} />
          )}
        </div>
      </aside>

      {!isOpen && (
        <button 
          onClick={onToggle}
          className="absolute right-0 top-1/2 -translate-y-1/2 w-6 h-12 bg-matchbox-panel border-l border-y border-matchbox-border rounded-l-lg flex items-center justify-center text-matchbox-text-dim hover:text-matchbox-text transition-colors z-50"
        >
          <ChevronLeft size={16} />
        </button>
      )}
    </>
  );
};
