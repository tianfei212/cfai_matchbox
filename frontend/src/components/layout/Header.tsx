import React from 'react';
import {ArrowLeft, FileText, Settings, User} from 'lucide-react';
import {useT} from '../../i18n/i18n';

interface HeaderProps {
  projectCode: string;
  shotCode: string;
  view?: 'review' | 'report';
  onOpenReport?: () => void;
  onBackToReview?: () => void;
}

export const Header: React.FC<HeaderProps> = ({projectCode, shotCode, view = 'review', onOpenReport, onBackToReview}) => {
  const t = useT();
  return (
    <header className="h-14 border-b border-matchbox-border flex items-center justify-between px-4 bg-matchbox-panel shrink-0">
      <div className="flex items-center gap-6">
        <div className="flex items-center gap-2">
          <div className="w-8 h-8 bg-matchbox-accent rounded flex items-center justify-center font-bold text-white">C</div>
          <span className="font-semibold tracking-tight">CFFAI</span>
        </div>
        <div className="h-6 w-px bg-matchbox-border" />
        <div className="flex items-center gap-2">
          <span className="text-matchbox-text-dim text-sm uppercase tracking-widest font-mono">{t('header.project')}</span>
          <span className="text-sm font-medium">{projectCode}</span>
        </div>
        <div className="flex items-center gap-2">
          <span className="text-matchbox-text-dim text-sm uppercase tracking-widest font-mono">{t('header.shot')}</span>
          <span className="text-sm font-bold text-matchbox-accent">{shotCode}</span>
        </div>
      </div>
      
      <div className="flex items-center gap-4">
        {view === 'report' ? (
          <button
            type="button"
            onClick={onBackToReview}
            className="inline-flex items-center gap-2 bg-black/20 px-3 py-2 rounded border border-matchbox-border hover:bg-white/5 transition-colors text-xs font-medium"
          >
            <ArrowLeft size={14} className="text-matchbox-text-dim" />
            {t('header.backToReview')}
          </button>
        ) : (
          <button
            type="button"
            onClick={onOpenReport}
            className="inline-flex items-center gap-2 bg-black/20 px-3 py-2 rounded border border-matchbox-border hover:bg-white/5 transition-colors text-xs font-medium"
          >
            <FileText size={14} className="text-matchbox-text-dim" />
            {t('header.reportExport')}
          </button>
        )}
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
