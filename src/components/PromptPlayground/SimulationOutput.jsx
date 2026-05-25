import React from 'react';
import * as Icons from 'lucide-react';
import MarkdownRenderer from './MarkdownRenderer';

export default function SimulationOutput({ isLoading, simulationResult, sandboxHeader }) {
  if (!isLoading && !simulationResult) return null;

  return (
    <div className="glass-card rounded-2xl p-6 border-emerald-500/20 bg-[#effdf6]/90 shadow-md space-y-4">
      <div className="flex items-center gap-2 border-b border-emerald-500/10 pb-3">
        <div className="h-2 w-2 rounded-full bg-emerald-600 animate-pulse"></div>
        <span className="text-[10px] font-bold uppercase tracking-wider text-emerald-700 font-mono">
          {sandboxHeader}
        </span>
      </div>
      
      {isLoading ? (
        <div className="flex flex-col items-center justify-center py-12 space-y-3">
          <Icons.Loader2 className="h-8 w-8 text-amber-600 animate-spin" />
          <p className="text-xs text-gray-500 font-mono">Generating response mockup...</p>
        </div>
      ) : (
        <div className="prose text-xs md:text-sm text-slate-700 leading-relaxed overflow-x-auto space-y-4">
          <MarkdownRenderer text={simulationResult} />
        </div>
      )}
    </div>
  );
}
