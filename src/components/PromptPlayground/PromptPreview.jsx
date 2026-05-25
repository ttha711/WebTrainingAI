import React from 'react';
import * as Icons from 'lucide-react';

export default function PromptPreview({
  previewTitle,
  systemHeader,
  systemPrompt,
  userHeader,
  compiledUserPrompt,
  copiedSystem,
  copiedUser,
  onCopy,
  copiedText,
  copyText
}) {
  return (
    <div className="glass-card rounded-2xl p-6 space-y-6">
      <h3 className="text-[10px] font-bold uppercase tracking-wider text-gray-400">{previewTitle}</h3>

      {/* System Prompt Box */}
      <div className="space-y-2">
        <div className="flex items-center justify-between text-xs text-gray-500">
          <span className="font-bold text-amber-600">{systemHeader}</span>
          <button 
            onClick={() => onCopy(systemPrompt, 'system')}
            className="flex items-center gap-1 hover:text-slate-900 transition-colors"
          >
            {copiedSystem ? <Icons.Check className="h-3.5 w-3.5 text-emerald-600" /> : <Icons.Copy className="h-3.5 w-3.5" />}
            {copiedSystem ? copiedText : copyText}
          </button>
        </div>
        <div className="p-3 bg-[#fdfdfc] border border-black/5 rounded-xl text-xs text-slate-700 font-mono leading-relaxed whitespace-pre-line shadow-inner">
          {systemPrompt}
        </div>
      </div>

      {/* User Prompt Box */}
      <div className="space-y-2">
        <div className="flex items-center justify-between text-xs text-gray-500">
          <span className="font-bold text-amber-600">{userHeader}</span>
          <button 
            onClick={() => onCopy(compiledUserPrompt, 'user')}
            className="flex items-center gap-1 hover:text-slate-900 transition-colors"
          >
            {copiedUser ? <Icons.Check className="h-3.5 w-3.5 text-emerald-600" /> : <Icons.Copy className="h-3.5 w-3.5" />}
            {copiedUser ? copiedText : copyText}
          </button>
        </div>
        <div className="p-3 bg-[#fdfdfc] border border-black/5 rounded-xl text-xs text-slate-700 font-mono leading-relaxed shadow-inner">
          {compiledUserPrompt}
        </div>
      </div>
    </div>
  );
}
