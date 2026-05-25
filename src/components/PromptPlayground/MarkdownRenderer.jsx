import React from 'react';

export default function MarkdownRenderer({ text }) {
  if (!text) return null;
  
  // Split by code blocks first
  const parts = text.split(/(```[\s\S]*?```)/g);
  
  return parts.map((part, index) => {
    if (part.startsWith('```')) {
      const lines = part.split('\n');
      const language = lines[0].replace('```', '').trim() || 'text';
      const code = lines.slice(1, -1).join('\n');
      return (
        <div key={index} className="my-4 rounded-xl overflow-hidden border border-black/5 bg-[#1b1c24] shadow-md font-mono">
          <div className="flex items-center justify-between px-4 py-2 bg-[#252733] border-b border-black/5 text-[10px] text-gray-400 font-mono font-semibold">
            <span>{language.toUpperCase()}</span>
          </div>
          <pre className="p-4 overflow-x-auto text-xs md:text-sm text-gray-300 font-mono leading-relaxed">
            <code>{code}</code>
          </pre>
        </div>
      );
    }
    
    // For non-code blocks, split by double newlines or single newlines with markdown headers
    const blocks = part.split(/\n\n+/);
    return blocks.map((block, bIdx) => {
      const trimmedBlock = block.trim();
      if (!trimmedBlock) return null;
      
      if (trimmedBlock.startsWith('### ')) {
        return (
          <h4 key={`${index}-${bIdx}`} className="text-sm font-bold text-emerald-700 font-serif border-b border-emerald-500/10 pb-1 mt-4">
            {trimmedBlock.replace('### ', '')}
          </h4>
        );
      }
      if (trimmedBlock.startsWith('#### ')) {
        return (
          <h5 key={`${index}-${bIdx}`} className="font-bold text-slate-900 mt-3 font-sans">
            {trimmedBlock.replace('#### ', '')}
          </h5>
        );
      }
      if (trimmedBlock.startsWith('|')) {
        const rows = trimmedBlock.split('\n');
        return (
          <div key={`${index}-${bIdx}`} className="overflow-x-auto my-3">
            <table className="min-w-full border-collapse border border-black/10 text-xs">
              <thead>
                <tr className="bg-black/5">
                  {rows[0].split('|').filter(c => c.trim()).map((cell, cIdx) => (
                    <th key={cIdx} className="border border-black/10 p-2 text-left font-bold text-slate-900">{cell.trim()}</th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {rows.slice(2).map((row, rIdx) => (
                  <tr key={rIdx} className="border border-black/10 hover:bg-black/5 bg-white">
                    {row.split('|').filter(c => c.trim()).map((cell, cIdx) => (
                      <td key={cIdx} className="border border-black/10 p-2 text-slate-700">{cell.trim()}</td>
                    ))}
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        );
      }
      
      // Handle list items or paragraphs
      if (trimmedBlock.includes('\n- ') || trimmedBlock.startsWith('- ')) {
        const items = trimmedBlock.split('\n').filter(li => li.trim());
        return (
          <ul key={`${index}-${bIdx}`} className="list-disc pl-6 my-2 space-y-1 text-xs md:text-sm text-slate-700 font-light font-sans">
            {items.map((item, iIdx) => (
              <li key={iIdx}>{item.replace(/^-\s+/, '')}</li>
            ))}
          </ul>
        );
      }
      
      // Handle numbered lists
      if (/^\d+\.\s/.test(trimmedBlock) || trimmedBlock.includes('\n1. ')) {
        const items = trimmedBlock.split('\n').filter(li => li.trim());
        return (
          <ol key={`${index}-${bIdx}`} className="list-decimal pl-6 my-2 space-y-1 text-xs md:text-sm text-slate-700 font-light font-sans">
            {items.map((item, iIdx) => (
              <li key={iIdx}>{item.replace(/^\d+\.\s+/, '')}</li>
            ))}
          </ol>
        );
      }

      return (
        <p key={`${index}-${bIdx}`} className="text-xs md:text-sm text-slate-700 font-light leading-relaxed my-2 font-sans">
          {trimmedBlock}
        </p>
      );
    });
  });
}
