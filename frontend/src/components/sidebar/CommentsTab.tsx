import React from 'react';
import { MessageSquare, Clock } from 'lucide-react';

export const CommentsTab: React.FC = () => {
  return (
    <div className="space-y-6">
      <div className="flex flex-col gap-4">
        <div className="flex gap-3">
          <div className="w-8 h-8 rounded-full bg-matchbox-accent/20 flex items-center justify-center text-xs font-bold text-matchbox-accent shrink-0">JD</div>
          <div className="flex-1 bg-black/20 rounded-lg p-3 border border-matchbox-border">
            <div className="flex justify-between items-center mb-1">
              <span className="text-xs font-bold">John Doe</span>
              <span className="text-[10px] text-matchbox-text-dim">2h ago</span>
            </div>
            <p className="text-xs text-matchbox-text-dim leading-relaxed">
              The highlights on the character's left cheek are still a bit too blown out in V004. Can we pull them back by 10%?
            </p>
            <div className="mt-2 flex items-center gap-2">
              <span className="text-[9px] px-1.5 py-0.5 rounded bg-matchbox-accent/20 text-matchbox-accent font-mono">@10:04:12</span>
              <button className="text-[10px] text-matchbox-accent hover:underline">Reply</button>
            </div>
          </div>
        </div>
      </div>

      <div className="mt-auto pt-4 border-t border-matchbox-border">
        <div className="bg-black/40 rounded-lg border border-matchbox-border p-2">
          <textarea 
            placeholder="Add a comment..." 
            className="w-full bg-transparent border-none outline-none text-xs resize-none h-20 p-1"
          />
          <div className="flex justify-between items-center mt-2">
            <div className="flex gap-2">
              <button className="p-1.5 hover:bg-white/5 rounded text-matchbox-text-dim"><MessageSquare size={14}/></button>
              <button className="p-1.5 hover:bg-white/5 rounded text-matchbox-text-dim"><Clock size={14}/></button>
            </div>
            <button className="px-3 py-1 bg-matchbox-accent text-white text-[10px] font-bold rounded uppercase tracking-tighter">
              Post
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};
