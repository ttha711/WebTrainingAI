import React, { useState } from 'react';
import * as Icons from 'lucide-react';
import PromptComparison from './PromptComparison';

export default function MarkdownRenderer({ text, lang }) {
  const [copiedIndex, setCopiedIndex] = useState(null);

  const handleCopy = (code, index) => {
    navigator.clipboard.writeText(code);
    setCopiedIndex(index);
    setTimeout(() => setCopiedIndex(null), 2000);
  };

  const parseInlineStyles = (line) => {
    const parts = line.split(/(\*\*.*?\*\*|`.*?`)/g);
    return parts.map((part, index) => {
      if (part.startsWith('**') && part.endsWith('**')) {
        return <strong key={index} className="font-bold text-slate-950">{part.slice(2, -2)}</strong>;
      }
      if (part.startsWith('`') && part.endsWith('`')) {
        return <code key={index} className="bg-black/5 border border-black/5 px-1.5 py-0.5 rounded text-amber-700 font-mono text-xs">{part.slice(1, -1)}</code>;
      }
      return part;
    });
  };

  const parseMarkdown = (markdownText) => {
    if (!markdownText) return '';
    
    // Split by code blocks first
    const parts = markdownText.split(/(```[\s\S]*?```)/g);
    
    return parts.map((part, index) => {
      // If code block
      if (part.startsWith('```')) {
        const lines = part.split('\n');
        const language = lines[0].replace('```', '').trim() || 'text';
        const code = lines.slice(1, -1).join('\n');
        
        const isDiagram = language.toLowerCase() === 'diagram' || 
                          language.toLowerCase() === 'ascii' || 
                          /[\u2500-\u257F]/.test(code);

        if (isDiagram) {
          return (
            <div key={index} className="my-6 border-l-4 border-slate-400 bg-slate-500/5 rounded-r-xl p-4 shadow-sm">
              <div className="flex items-center justify-between pb-2 mb-2 border-b border-black/5 text-[10px] text-slate-600 font-bold uppercase tracking-wider">
                <span className="flex items-center gap-1">📊 {lang === 'vi' ? 'Sơ đồ minh họa' : 'Schematic Diagram'}</span>
                <button 
                  onClick={() => handleCopy(code, index)}
                  className="flex items-center gap-1 hover:text-slate-900 transition-colors text-gray-400 font-medium font-sans"
                >
                  {copiedIndex === index ? (
                    <>
                      <Icons.Check className="h-3.5 w-3.5 text-emerald-600" />
                      <span className="text-emerald-600">Copied!</span>
                    </>
                  ) : (
                    <>
                      <Icons.Copy className="h-3.5 w-3.5" />
                      <span>Copy</span>
                    </>
                  )}
                </button>
              </div>
              <pre className="text-[11px] md:text-xs text-slate-700 font-mono overflow-x-auto leading-normal whitespace-pre">
                <code>{code}</code>
              </pre>
            </div>
          );
        }

        if (language.toLowerCase() === 'text') {
          return (
            <div key={index} className="my-6 border-l-4 border-amber-500 bg-amber-500/5 rounded-r-xl p-4 shadow-sm">
              <div className="flex items-center justify-between pb-2 mb-2 border-b border-black/5 text-[10px] text-amber-700 font-bold uppercase tracking-wider">
                <span className="flex items-center gap-1">💬 Prompt</span>
                <button 
                  onClick={() => handleCopy(code, index)}
                  className="flex items-center gap-1 hover:text-amber-900 transition-colors text-gray-400 font-medium font-sans"
                >
                  {copiedIndex === index ? (
                    <>
                      <Icons.Check className="h-3.5 w-3.5 text-emerald-600" />
                      <span className="text-emerald-600">Copied!</span>
                    </>
                  ) : (
                    <>
                      <Icons.Copy className="h-3.5 w-3.5" />
                      <span>Copy</span>
                    </>
                  )}
                </button>
              </div>
              <p className="text-xs md:text-sm text-slate-700 font-mono whitespace-pre-wrap break-words leading-relaxed">
                {code}
              </p>
            </div>
          );
        }
        
        return (
          <div key={index} className="my-6 rounded-xl overflow-hidden border border-black/5 bg-[#1b1c24] shadow-md">
            <div className="flex items-center justify-between px-4 py-2 bg-[#252733] border-b border-black/5 text-[10px] text-gray-400 font-mono font-semibold">
              <span>{language.toUpperCase()} CODE / PROMPT</span>
              <button 
                onClick={() => handleCopy(code, index)}
                className="flex items-center gap-1 hover:text-white transition-colors"
              >
                {copiedIndex === index ? (
                  <>
                    <Icons.Check className="h-3.5 w-3.5 text-emerald-400" />
                    <span className="text-emerald-400">Copied!</span>
                  </>
                ) : (
                  <>
                    <Icons.Copy className="h-3.5 w-3.5" />
                    <span>Copy</span>
                  </>
                )}
              </button>
            </div>
            <pre className="p-4 overflow-x-auto text-xs md:text-sm text-gray-300 font-mono leading-relaxed">
              <code>{code}</code>
            </pre>
          </div>
        );
      }
      
      // Group lines into structured blocks
      const lines = part.split('\n');
      const blocks = [];
      let currentBlock = null;

      const flushCurrentBlock = () => {
        if (currentBlock) {
          blocks.push(currentBlock);
          currentBlock = null;
        }
      };

      lines.forEach((line) => {
        const trimmed = line.trim();

        if (trimmed === '[PROMPT_COMPARISON]') {
          flushCurrentBlock();
          blocks.push({ type: 'prompt_comparison' });
          return;
        }

        if (trimmed.startsWith('### ')) {
          flushCurrentBlock();
          blocks.push({ type: 'h3', content: trimmed.substring(4) });
          return;
        }

        if (trimmed.startsWith('#### ')) {
          flushCurrentBlock();
          blocks.push({ type: 'h4', content: trimmed.substring(5) });
          return;
        }

        if (trimmed.startsWith('- ') || trimmed.startsWith('* ')) {
          if (currentBlock && currentBlock.type !== 'ul') {
            flushCurrentBlock();
          }
          if (!currentBlock) {
            currentBlock = { type: 'ul', items: [] };
          }
          currentBlock.items.push(trimmed.substring(2));
          return;
        }

        if (trimmed.startsWith('>')) {
          if (currentBlock && currentBlock.type !== 'blockquote') {
            flushCurrentBlock();
          }
          if (!currentBlock) {
            currentBlock = { type: 'blockquote', lines: [] };
          }
          currentBlock.lines.push(trimmed.substring(1).trim());
          return;
        }

        if (/^\d+\.\s/.test(trimmed)) {
          const content = trimmed.replace(/^\d+\.\s/, '');
          if (currentBlock && currentBlock.type !== 'ol') {
            flushCurrentBlock();
          }
          if (!currentBlock) {
            currentBlock = { type: 'ol', items: [] };
          }
          currentBlock.items.push(content);
          return;
        }

        if (trimmed.startsWith('|')) {
          if (currentBlock && currentBlock.type !== 'table') {
            flushCurrentBlock();
          }
          if (!currentBlock) {
            currentBlock = { type: 'table', rows: [] };
          }
          currentBlock.rows.push(line);
          return;
        }

        if (trimmed === '') {
          flushCurrentBlock();
          return;
        }

        // Paragraph
        if (currentBlock && currentBlock.type !== 'p') {
          flushCurrentBlock();
        }
        if (!currentBlock) {
          currentBlock = { type: 'p', lines: [] };
        }
        currentBlock.lines.push(line);
      });

      flushCurrentBlock();

      return (
        <div key={index} className="space-y-4">
          {blocks.map((block, blockIdx) => {
            if (block.type === 'prompt_comparison') {
              return <PromptComparison key={blockIdx} lang={lang} />;
            }
            if (block.type === 'h3') {
              return (
                <h3 key={blockIdx} className="text-xl md:text-2xl font-bold text-slate-900 mt-8 mb-4 border-b border-black/5 pb-2 font-serif">
                  {block.content}
                </h3>
              );
            }
            if (block.type === 'h4') {
              return (
                <h4 key={blockIdx} className="text-lg font-bold text-slate-800 mt-6 mb-3 font-serif">
                  {block.content}
                </h4>
              );
            }
            if (block.type === 'ul') {
              return (
                <ul key={blockIdx} className="list-disc pl-6 my-2 space-y-1 text-slate-700 font-light text-sm">
                  {block.items.map((item, itemIdx) => (
                    <li key={itemIdx}>{parseInlineStyles(item)}</li>
                  ))}
                </ul>
              );
            }
            if (block.type === 'blockquote') {
              return (
                <blockquote key={blockIdx} className="border-l-4 border-slate-300 pl-4 py-1 my-4 text-slate-500 italic font-light leading-relaxed whitespace-pre-wrap">
                  {block.lines.map((line, lineIdx) => (
                    <p key={lineIdx} className="my-1">{parseInlineStyles(line)}</p>
                  ))}
                </blockquote>
              );
            }
            if (block.type === 'ol') {
              return (
                <ol key={blockIdx} className="list-decimal pl-6 my-2 space-y-1 text-slate-700 font-light text-sm">
                  {block.items.map((item, itemIdx) => (
                    <li key={itemIdx}>{parseInlineStyles(item)}</li>
                  ))}
                </ol>
              );
            }
            if (block.type === 'table') {
              const parsedRows = block.rows
                .map(row => {
                  const cells = row.split('|').map(c => c.trim());
                  if (cells[0] === '') cells.shift();
                  if (cells[cells.length - 1] === '') cells.pop();
                  return cells;
                })
                .filter(cells => {
                  const rowStr = cells.join('');
                  const isDivider = rowStr.length > 0 && /^[-:]+$/.test(rowStr);
                  return !isDivider;
                });

              if (parsedRows.length === 0) return null;

              const headers = parsedRows[0];
              const dataRows = parsedRows.slice(1);

              return (
                <div key={blockIdx} className="overflow-x-auto my-6 rounded-xl border border-slate-200 shadow-sm">
                  <table className="w-full border-collapse text-left text-xs md:text-sm">
                    <thead>
                      <tr className="bg-slate-50 border-b border-slate-200 text-slate-800 font-semibold">
                        {headers.map((header, hIdx) => (
                          <th key={hIdx} className="border-r border-slate-200 last:border-r-0 p-3 font-bold">
                            {parseInlineStyles(header)}
                          </th>
                        ))}
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-slate-100 text-slate-750">
                      {dataRows.map((rowCells, rIdx) => (
                        <tr key={rIdx} className={rIdx % 2 === 0 ? 'bg-white' : 'bg-slate-50/30'}>
                          {headers.map((_, colIdx) => {
                            const cellVal = rowCells[colIdx] || '';
                            return (
                              <td key={colIdx} className="border-r border-slate-200 last:border-r-0 p-3 font-light">
                                {parseInlineStyles(cellVal)}
                              </td>
                            );
                          })}
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              );
            }
            if (block.type === 'p') {
              return block.lines.map((line, lineIdx) => (
                <p key={lineIdx} className="text-slate-700 font-light text-sm leading-relaxed my-3">
                  {parseInlineStyles(line)}
                </p>
              ));
            }
            return null;
          })}
        </div>
      );
    });
  };

  return (
    <div className="prose max-w-none">
      {parseMarkdown(text)}
    </div>
  );
}
