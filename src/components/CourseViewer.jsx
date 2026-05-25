import React, { useState, useEffect } from 'react';
import { createPortal } from 'react-dom';
import * as Icons from 'lucide-react';
import { courses, categories } from '../data/coursesData';
import PromptComparison from './PromptComparison';

// Clean markdown markup to generate clean text for Text-to-Speech
const cleanTextForTTS = (markdownText) => {
  if (!markdownText) return '';
  // Remove code blocks
  let text = markdownText.replace(/```[\s\S]*?```/g, '');
  // Remove markdown headers
  text = text.replace(/#+\s+/g, '');
  // Remove inline formatting like bold, code tags
  text = text.replace(/\*\*|`/g, '');
  // Remove markdown list indicators
  text = text.replace(/^-\s+/gm, '');
  text = text.replace(/^\d+\.\s+/gm, '');
  // Remove custom shortcodes like comparison template
  text = text.replace(/\[PROMPT_COMPARISON\]/g, '');
  // Trim spaces and lines, replacing with readable sentences
  text = text.replace(/\n+/g, ' . ');
  return text;
};

export default function CourseViewer({ 
  courseId, 
  initialLessonId,
  onBackToDashboard, 
  lang = 'vi'
}) {
  const course = courses.find(c => c.id === courseId);
  const category = categories.find(cat => cat.id === course?.categoryId);
  
  const [activeLessonIndex, setActiveLessonIndex] = useState(() => {
    if (initialLessonId && course) {
      const idx = course.lessons.findIndex(l => l.id === initialLessonId);
      if (idx !== -1) return idx;
    }
    return 0;
  });

  const [copiedIndex, setCopiedIndex] = useState(null);

  useEffect(() => {
    if (initialLessonId && course) {
      const idx = course.lessons.findIndex(l => l.id === initialLessonId);
      if (idx !== -1) {
        setActiveLessonIndex(idx);
      }
    }
  }, [initialLessonId, courseId, course]);

  useEffect(() => {
    // Scroll to top when lesson changes
    window.scrollTo(0, 0);
  }, [activeLessonIndex, courseId]);

  if (!course) {
    return (
      <div className="text-center py-12">
        <p className="text-gray-400">Course not found.</p>
        <button onClick={onBackToDashboard} className="mt-4 text-amber-600 hover:underline">
          Back to Dashboard
        </button>
      </div>
    );
  }

  const activeLesson = course.lessons[activeLessonIndex];
  const [expandedChapters, setExpandedChapters] = useState({});
  const [viewLevel, setViewLevel] = useState(course.chapters ? 'chapter' : 'lesson');
  const [activeChapterId, setActiveChapterId] = useState(course.chapters ? course.chapters[0].id : null);
  const isAutoScrolling = React.useRef(false);

  useEffect(() => {
    if (course?.chapters && activeLesson) {
      const activeChapter = course.chapters.find(ch => ch.lessonIds.includes(activeLesson.id));
      if (activeChapter) {
        setExpandedChapters(prev => ({
          ...prev,
          [activeChapter.id]: true
        }));
      }
    }
  }, [activeLessonIndex, courseId, course, activeLesson]);
  
  const [currentSlideIndex, setCurrentSlideIndex] = useState(0);
  const [isFullscreen, setIsFullscreen] = useState(false);

  // Audio Speech Synthesis States & Handlers
  const [isAudioPlaying, setIsAudioPlaying] = useState(false);
  const [isAudioPaused, setIsAudioPaused] = useState(false);
  const [audioSpeed, setAudioSpeed] = useState(1);

  // Stop any reading on lesson or course changes
  useEffect(() => {
    window.speechSynthesis.cancel();
    setIsAudioPlaying(false);
    setIsAudioPaused(false);
  }, [activeLessonIndex, courseId, lang]);

  // Handle speed changes or voice synthesis restarts
  const handlePlayAudio = () => {
    if (isAudioPaused) {
      window.speechSynthesis.resume();
      setIsAudioPlaying(true);
      setIsAudioPaused(false);
      return;
    }

    window.speechSynthesis.cancel();

    const cleanText = cleanTextForTTS(activeLesson.content[lang]);
    const utterance = new SpeechSynthesisUtterance(cleanText);
    
    const voices = window.speechSynthesis.getVoices();
    let selectedVoice = null;
    if (lang === 'vi') {
      selectedVoice = voices.find(v => v.lang.startsWith('vi')) || null;
    } else {
      selectedVoice = voices.find(v => v.lang.startsWith('en')) || null;
    }
    if (selectedVoice) {
      utterance.voice = selectedVoice;
    }
    
    utterance.lang = lang === 'vi' ? 'vi-VN' : 'en-US';
    utterance.rate = audioSpeed;

    utterance.onend = () => {
      setIsAudioPlaying(false);
      setIsAudioPaused(false);
    };

    utterance.onerror = () => {
      setIsAudioPlaying(false);
      setIsAudioPaused(false);
    };

    window.speechSynthesis.speak(utterance);
    setIsAudioPlaying(true);
    setIsAudioPaused(false);
  };

  const handlePauseAudio = () => {
    window.speechSynthesis.pause();
    setIsAudioPlaying(false);
    setIsAudioPaused(true);
  };

  const handleStopAudio = () => {
    window.speechSynthesis.cancel();
    setIsAudioPlaying(false);
    setIsAudioPaused(false);
  };

  const handleSpeedChange = (speed) => {
    setAudioSpeed(speed);
    if (isAudioPlaying || isAudioPaused) {
      window.speechSynthesis.cancel();
      setIsAudioPlaying(false);
      setIsAudioPaused(false);
      
      setTimeout(() => {
        const cleanText = cleanTextForTTS(activeLesson.content[lang]);
        const utterance = new SpeechSynthesisUtterance(cleanText);
        const voices = window.speechSynthesis.getVoices();
        let selectedVoice = null;
        if (lang === 'vi') {
          selectedVoice = voices.find(v => v.lang.startsWith('vi')) || null;
        } else {
          selectedVoice = voices.find(v => v.lang.startsWith('en')) || null;
        }
        if (selectedVoice) utterance.voice = selectedVoice;
        utterance.lang = lang === 'vi' ? 'vi-VN' : 'en-US';
        utterance.rate = speed;
        utterance.onend = () => {
          setIsAudioPlaying(false);
          setIsAudioPaused(false);
        };
        utterance.onerror = () => {
          setIsAudioPlaying(false);
          setIsAudioPaused(false);
        };
        window.speechSynthesis.speak(utterance);
        setIsAudioPlaying(true);
      }, 60);
    }
  };

  const getSlides = () => {
    if (viewLevel === 'chapter' && activeChapterId && course.chapters) {
      const activeChapter = course.chapters.find(ch => ch.id === activeChapterId);
      const combined = [];
      if (activeChapter) {
        activeChapter.lessonIds.forEach(lessonId => {
          const lesson = course.lessons.find(l => l.id === lessonId);
          if (lesson?.slides?.[lang]) {
            combined.push(...lesson.slides[lang]);
          }
        });
      }
      return combined;
    }
    return activeLesson?.slides?.[lang] || [];
  };

  const currentSlides = getSlides();

  useEffect(() => {
    setCurrentSlideIndex(0);
    setIsFullscreen(false);
  }, [viewLevel, activeChapterId, activeLessonIndex, lang, courseId]);

  // Handle keyboard navigation for slides
  useEffect(() => {
    const handleKeyDown = (e) => {
      if (currentSlides.length === 0) return;

      if (e.key === 'ArrowRight') {
        setCurrentSlideIndex(prev => Math.min(prev + 1, currentSlides.length - 1));
      } else if (e.key === 'ArrowLeft') {
        setCurrentSlideIndex(prev => Math.max(prev - 1, 0));
      } else if (e.key === 'Escape' && isFullscreen) {
        setIsFullscreen(false);
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [currentSlides, isFullscreen]);

  // Handle mouse scroll wheel navigation for slides
  useEffect(() => {
    if (!isFullscreen || currentSlides.length === 0) return;
    
    let lastScrollTime = 0;
    const handleWheel = (e) => {
      const now = Date.now();
      if (now - lastScrollTime < 700) return; // 700ms throttle to prevent accidental fast skipping
      
      if (e.deltaY > 20) {
        setCurrentSlideIndex(prev => {
          if (prev < currentSlides.length - 1) {
            lastScrollTime = now;
            return prev + 1;
          }
          return prev;
        });
      } else if (e.deltaY < -20) {
        setCurrentSlideIndex(prev => {
          if (prev > 0) {
            lastScrollTime = now;
            return prev - 1;
          }
          return prev;
        });
      }
    };

    window.addEventListener('wheel', handleWheel, { passive: true });
    return () => window.removeEventListener('wheel', handleWheel);
  }, [isFullscreen, currentSlides]);
  
  // Custom markdown parser
  const parseMarkdown = (text) => {
    if (!text) return '';
    
    // Split by code blocks first
    const parts = text.split(/(```[\s\S]*?```)/g);
    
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

  const handleCopy = (text, index) => {
    navigator.clipboard.writeText(text);
    setCopiedIndex(index);
    setTimeout(() => setCopiedIndex(null), 2000);
  };

  const toggleChapter = (chapterId) => {
    setExpandedChapters(prev => ({
      ...prev,
      [chapterId]: !prev[chapterId]
    }));
  };

  const handleChapterSelect = (chapterId) => {
    setViewLevel('chapter');
    setActiveChapterId(chapterId);
    
    setExpandedChapters(prev => ({
      ...prev,
      [chapterId]: true
    }));
    
    const chapter = course.chapters?.find(ch => ch.id === chapterId);
    if (chapter && chapter.lessonIds.length > 0) {
      const firstIdx = course.lessons.findIndex(l => l.id === chapter.lessonIds[0]);
      if (firstIdx !== -1) {
        setActiveLessonIndex(firstIdx);
      }
    }
    
    setTimeout(() => {
      const container = document.getElementById('textbook-pane');
      if (container) {
        container.scrollTo({ top: 0, behavior: 'smooth' });
      }
    }, 50);
  };

  const handleLessonSelect = (lessonIdx) => {
    setViewLevel('lesson');
    setActiveLessonIndex(lessonIdx);
    
    const lesson = course.lessons[lessonIdx];
    const chapter = course.chapters?.find(ch => ch.lessonIds.includes(lesson.id));
    if (chapter && chapter.id !== activeChapterId) {
      setActiveChapterId(chapter.id);
    }
    
    setTimeout(() => {
      const element = document.getElementById(`lesson-section-${lesson.id}`);
      const container = document.getElementById('textbook-pane');
      if (element && container) {
        isAutoScrolling.current = true;
        const containerRect = container.getBoundingClientRect();
        const elementRect = element.getBoundingClientRect();
        const targetScrollTop = container.scrollTop + (elementRect.top - containerRect.top) - 10;
        
        container.scrollTo({
          top: targetScrollTop,
          behavior: 'smooth'
        });
        
        setTimeout(() => {
          isAutoScrolling.current = false;
        }, 800);
      }
    }, 100);
  };

  const handleTextbookScroll = (e) => {
    if (isAutoScrolling.current || !course.chapters || viewLevel !== 'chapter') return;
    
    const container = e.currentTarget;
    const containerRect = container.getBoundingClientRect();
    const activeChapter = course.chapters.find(ch => ch.id === activeChapterId);
    if (!activeChapter) return;
    
    let closestLessonId = null;
    let minDistance = Infinity;
    
    activeChapter.lessonIds.forEach(lessonId => {
      const element = document.getElementById(`lesson-section-${lessonId}`);
      if (element) {
        const rect = element.getBoundingClientRect();
        const distance = rect.top - containerRect.top;
        if (rect.top < containerRect.bottom && rect.bottom > containerRect.top) {
          const absDistance = Math.abs(distance);
          if (absDistance < minDistance) {
            minDistance = absDistance;
            closestLessonId = lessonId;
          }
        }
      }
    });
    
    if (closestLessonId) {
      const idx = course.lessons.findIndex(l => l.id === closestLessonId);
      if (idx !== -1 && idx !== activeLessonIndex) {
        setActiveLessonIndex(idx);
      }
    }
  };

  const isLastLesson = activeLessonIndex === course.lessons.length - 1;

  const translations = {
    vi: {
      backBtn: "Quay lại danh mục",
      lessonsHeader: "Danh sách bài hướng dẫn",
      nextBtn: "Bài tiếp theo",
      prevBtn: "Bài trước",
      finishBtn: "Quay lại danh mục"
    },
    en: {
      backBtn: "Back to Catalog",
      lessonsHeader: "Guides Curriculum",
      nextBtn: "Next Guide",
      prevBtn: "Previous",
      finishBtn: "Back to Catalog"
    }
  };

  const t = translations[lang];

  return (
    <div className="w-full space-y-6">
      <button 
        onClick={onBackToDashboard}
        className="flex items-center gap-2 text-xs font-semibold text-gray-500 hover:text-slate-900 transition-colors print:hidden"
      >
        <Icons.ArrowLeft className="h-4 w-4" />
        {t.backBtn}
      </button>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        {/* Sidebar Course Navigation */}
        <div className="lg:col-span-3">
          <div className="glass-card rounded-2xl p-6 space-y-6">
          <div>
            <span className={`inline-block text-[10px] font-bold px-2.5 py-1 rounded-full bg-gradient-to-r ${category.color} text-white mb-2 uppercase tracking-wider`}>
              {category.title[lang]}
            </span>
            <h2 className="text-lg font-bold text-slate-900 font-serif">{course.title[lang]}</h2>
            <div className="flex items-center gap-3 text-xs text-gray-500 mt-2 font-medium">
              <span className="flex items-center gap-1"><Icons.Clock className="h-3.5 w-3.5" /> {course.duration[lang]}</span>
              <span className="flex items-center gap-1"><Icons.BarChart className="h-3.5 w-3.5" /> {course.level[lang]}</span>
            </div>
          </div>

          {/* Lesson List */}
          <div className="space-y-2 border-t border-black/5 pt-4">
            <div className="text-[10px] font-bold uppercase tracking-wider text-gray-400 mb-2">{t.lessonsHeader}</div>
            
            {course.chapters ? (
              // Grouped Parent-Child rendering
              <div className="space-y-3">
                {course.chapters.map((chapter) => {
                  const isExpanded = !!expandedChapters[chapter.id];
                  const isChapterActive = viewLevel === 'chapter' && activeChapterId === chapter.id;
                  
                  return (
                    <div key={chapter.id} className="space-y-1.5">
                      {/* Parent Chapter Header */}
                      <button
                        onClick={() => {
                          if (isExpanded) {
                            toggleChapter(chapter.id);
                          } else {
                            handleChapterSelect(chapter.id);
                          }
                        }}
                        className={`w-full flex items-center justify-between text-left px-3.5 py-3 rounded-xl transition-all border ${
                          isChapterActive
                            ? 'bg-amber-500/15 border-amber-500/35 text-amber-900 font-bold shadow-sm'
                            : 'bg-black/5 border-transparent text-slate-800 hover:bg-black/[0.08]'
                        } font-bold text-xs md:text-sm`}
                      >
                        <span className="truncate max-w-[85%]">{chapter.title[lang]}</span>
                        {isExpanded ? (
                          <Icons.ChevronDown className="h-4 w-4 text-gray-500 shrink-0" />
                        ) : (
                          <Icons.ChevronRight className="h-4 w-4 text-gray-500 shrink-0" />
                        )}
                      </button>

                      {/* Child Lessons */}
                      {isExpanded && (
                        <div className="pl-3.5 space-y-1.5 border-l border-black/5 ml-3.5 pt-1 pb-1">
                          {chapter.lessonIds.map((lessonId) => {
                            const lessonIdx = course.lessons.findIndex(l => l.id === lessonId);
                            if (lessonIdx === -1) return null;
                            const lesson = course.lessons[lessonIdx];
                            const isActive = lessonIdx === activeLessonIndex;
                            
                            return (
                              <button
                                key={lesson.id}
                                onClick={() => handleLessonSelect(lessonIdx)}
                                className={`w-full text-left p-3 rounded-xl transition-all flex items-center justify-between border text-xs md:text-sm ${
                                  isActive && viewLevel === 'lesson'
                                    ? 'bg-amber-500/10 border-amber-500/20 text-amber-900 font-bold shadow-sm'
                                    : 'bg-transparent border-transparent text-slate-655 hover:bg-black/5 hover:text-slate-900'
                                }`}
                              >
                                <span className="truncate max-w-[85%]">{lesson.title[lang]}</span>
                                <Icons.BookOpen className={`h-3.5 w-3.5 shrink-0 ${isActive ? 'text-amber-600' : 'text-gray-400'}`} />
                              </button>
                            );
                          })}
                        </div>
                      )}
                    </div>
                  );
                })}
              </div>
            ) : (
              // Fallback Flat list rendering
              course.lessons.map((lesson, idx) => {
                const isActive = idx === activeLessonIndex;
                return (
                  <button
                    key={lesson.id}
                    onClick={() => setActiveLessonIndex(idx)}
                    className={`w-full text-left p-3.5 rounded-xl transition-all flex items-center justify-between border ${
                      isActive 
                        ? 'bg-amber-500/10 border-amber-500/20 text-amber-900 font-bold shadow-sm' 
                        : 'bg-black/5 border-transparent text-slate-600 hover:bg-black/[0.08] hover:text-slate-900'
                    }`}
                  >
                    <span className="truncate max-w-[85%] text-xs md:text-sm">{lesson.title[lang]}</span>
                    <Icons.BookOpen className={`h-3.5 w-3.5 shrink-0 ${isActive ? 'text-amber-600' : 'text-gray-400'}`} />
                  </button>
                );
              })
            )}
          </div>
        </div>
      </div>

      {/* Main Content Area (Textbook & Slides side-by-side) */}
      <div className="lg:col-span-9 grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
        
        {/* Textbook Pane (Bài đọc) */}
        <div 
          id="textbook-pane" 
          onScroll={handleTextbookScroll}
          className="lg:col-span-7 glass-card rounded-2xl p-6 md:p-8 shadow-md space-y-6 max-h-[82vh] overflow-y-auto scroll-smooth"
        >
          {/* Header */}
          <div className="border-b border-black/5 pb-4">
            <h1 className="text-xl md:text-2xl font-bold text-slate-900 tracking-tight font-serif leading-snug">
              {viewLevel === 'chapter' && activeChapterId && course.chapters
                ? course.chapters.find(ch => ch.id === activeChapterId)?.title[lang]
                : activeLesson.title[lang].replace(/^\d+\.\s/, '')}
            </h1>
          </div>

          {/* Textbook Audio Player */}
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 p-4 rounded-2xl bg-amber-500/5 border border-amber-500/10 shadow-sm print:hidden">
            <div className="flex items-center gap-3">
              <div className={`h-9 w-9 rounded-xl flex items-center justify-center bg-amber-500 text-white shadow-sm transition-all duration-300 ${isAudioPlaying ? 'scale-105 shadow-amber-500/20' : ''}`}>
                <Icons.Headphones className="h-5 w-5" />
              </div>
              <div>
                <h4 className="text-xs font-bold text-slate-800">
                  {lang === 'vi' ? 'Trình đọc giọng nói AI' : 'AI Speech Reader'}
                </h4>
                <p className="text-[10px] text-gray-500 font-medium mt-0.5">
                  {isAudioPlaying 
                    ? (lang === 'vi' ? 'Đang phát âm thanh học tập...' : 'Reading lesson aloud...')
                    : (lang === 'vi' ? 'Nghe giảng bằng giọng đọc AI tự động' : 'Listen to this lesson read by AI')}
                </p>
              </div>
            </div>

            {/* Audio Controls */}
            <div className="flex items-center gap-3 self-end sm:self-center">
              {isAudioPlaying && (
                <div className="flex items-end gap-0.5 h-4 px-2 select-none">
                  <div className="w-0.5 bg-amber-500 rounded-full animate-wave-1 h-3"></div>
                  <div className="w-0.5 bg-amber-500 rounded-full animate-wave-2 h-4"></div>
                  <div className="w-0.5 bg-amber-500 rounded-full animate-wave-3 h-2"></div>
                  <div className="w-0.5 bg-amber-500 rounded-full animate-wave-4 h-3.5"></div>
                </div>
              )}

              <div className="flex items-center gap-0.5 bg-black/5 p-0.5 rounded-lg border border-black/5">
                {[1, 1.25, 1.5].map(speed => (
                  <button
                    key={speed}
                    onClick={() => handleSpeedChange(speed)}
                    className={`px-2 py-0.5 text-[9px] font-bold rounded transition-all cursor-pointer ${
                      audioSpeed === speed 
                        ? 'bg-white text-slate-850 shadow-sm' 
                        : 'text-gray-500 hover:text-slate-855'
                    }`}
                  >
                    {speed}x
                  </button>
                ))}
              </div>

              <div className="flex items-center gap-1.5">
                {!isAudioPlaying ? (
                  <button
                    onClick={handlePlayAudio}
                    className="flex items-center gap-1 px-3 py-1.5 rounded-lg bg-amber-500 hover:bg-amber-600 text-white font-bold text-xs shadow-sm transition-colors cursor-pointer"
                  >
                    <Icons.Play className="h-3 w-3 fill-current" />
                    {lang === 'vi' ? 'Nghe' : 'Listen'}
                  </button>
                ) : (
                  <button
                    onClick={handlePauseAudio}
                    className="flex items-center gap-1 px-3 py-1.5 rounded-lg bg-amber-500/10 hover:bg-amber-500/20 text-amber-700 border border-amber-500/20 font-bold text-xs shadow-sm transition-colors cursor-pointer"
                  >
                    <Icons.Pause className="h-3 w-3" />
                    {lang === 'vi' ? 'Tạm dừng' : 'Pause'}
                  </button>
                )}
                
                {(isAudioPlaying || isAudioPaused) && (
                  <button
                    onClick={handleStopAudio}
                    className="p-1.5 rounded-lg bg-black/5 hover:bg-black/10 text-gray-500 hover:text-slate-850 transition-colors cursor-pointer"
                    title={lang === 'vi' ? 'Dừng hẳn' : 'Stop'}
                  >
                    <Icons.Square className="h-3 w-3 fill-current" />
                  </button>
                )}
              </div>
            </div>
          </div>

          {/* Textbook Markdown Content */}
          <div className="prose max-w-none">
            {viewLevel === 'chapter' && activeChapterId && course.chapters ? (
              // Continuous multi-lesson view
              <div className="space-y-10">
                {course.lessons
                  .filter(l => course.chapters.find(ch => ch.id === activeChapterId)?.lessonIds.includes(l.id))
                  .map((lesson) => (
                    <div 
                      key={lesson.id} 
                      id={`lesson-section-${lesson.id}`} 
                      className="space-y-4 pt-6 border-b border-black/5 pb-8 last:border-b-0 last:pb-0"
                    >
                      <h2 className="text-lg md:text-xl font-bold text-slate-800 font-serif border-b border-black/5 pb-2">
                        {lesson.title[lang]}
                      </h2>
                      <div>
                        {parseMarkdown(lesson.content[lang])}
                      </div>
                    </div>
                  ))
                }
              </div>
            ) : (
              // Single active lesson view
              <div id={`lesson-section-${activeLesson.id}`}>
                {parseMarkdown(activeLesson.content[lang])}
              </div>
            )}
          </div>

          {/* Bottom Pagination */}
          <div className="pt-8 border-t border-black/5 flex items-center justify-between">
            <button
              disabled={activeLessonIndex === 0}
              onClick={() => {
                if (viewLevel === 'chapter') {
                  const currentChIdx = course.chapters.findIndex(ch => ch.id === activeChapterId);
                  if (currentChIdx > 0) {
                    handleChapterSelect(course.chapters[currentChIdx - 1].id);
                  }
                } else {
                  handleLessonSelect(activeLessonIndex - 1);
                }
              }}
              className="flex items-center gap-1 px-4 py-2.5 rounded-xl border border-black/10 hover:bg-black/5 text-xs md:text-sm text-slate-700 disabled:opacity-40 disabled:hover:bg-transparent font-medium transition-colors"
            >
              <Icons.ChevronLeft className="h-4 w-4" />
              {t.prevBtn}
            </button>

            {!isLastLesson ? (
              <button
                onClick={() => {
                  if (viewLevel === 'chapter') {
                    const currentChIdx = course.chapters.findIndex(ch => ch.id === activeChapterId);
                    if (currentChIdx !== -1 && currentChIdx < course.chapters.length - 1) {
                      handleChapterSelect(course.chapters[currentChIdx + 1].id);
                    }
                  } else {
                    handleLessonSelect(activeLessonIndex + 1);
                  }
                }}
                className="flex items-center gap-1 px-5 py-2.5 rounded-xl bg-amber-500 text-white font-bold text-xs md:text-sm hover:bg-amber-600 transition-colors"
              >
                {t.nextBtn}
                <Icons.ChevronRight className="h-4 w-4" />
              </button>
            ) : (
              <button
                onClick={onBackToDashboard}
                className="flex items-center gap-2 px-5 py-2.5 rounded-xl bg-gradient-to-r from-amber-500 to-orange-600 text-white font-bold text-xs md:text-sm hover:opacity-90 transition-opacity"
              >
                <Icons.Check className="h-4 w-4" />
                {t.finishBtn}
              </button>
            )}
          </div>
        </div>

        {/* Slides Pane (Bài giảng - Sticky) */}
        {currentSlides.length > 0 && (
          <div className="lg:col-span-5 glass-card rounded-2xl p-6 shadow-md space-y-4 lg:sticky lg:top-24 max-h-[82vh] flex flex-col justify-between">
            <div>
              {/* Header */}
              <div className="flex items-center justify-between pb-3 border-b border-black/5 mb-3">
                <span className="text-[10px] font-bold text-amber-700 bg-amber-500/10 border border-amber-500/20 px-2 py-0.5 rounded-full uppercase">
                  {viewLevel === 'chapter' ? (lang === 'vi' ? 'Bài giảng gộp' : 'Merged Slides') : (lang === 'vi' ? 'Bài giảng con' : 'Slides')}
                </span>
                <span className="text-[10px] text-gray-500 font-mono font-bold">
                  {currentSlideIndex + 1} / {currentSlides.length}
                </span>
              </div>

              {/* Slide Progress Bar */}
              <div className="w-full bg-black/5 rounded-full h-1 overflow-hidden mb-4">
                <div 
                  className="bg-amber-500 h-1 rounded-full transition-all duration-300"
                  style={{ width: `${((currentSlideIndex + 1) / (currentSlides.length || 1)) * 100}%` }}
                ></div>
              </div>

              {/* Slide Display Area */}
              <div className="relative border border-black/5 rounded-xl bg-[#fdfdfb] shadow-sm h-[440px] flex flex-col justify-center overflow-hidden">
                <div className="absolute inset-0 bg-[linear-gradient(to_right,#00000002_1px,transparent_1px),linear-gradient(to_bottom,#00000002_1px,transparent_1px)] bg-[size:16px_16px] pointer-events-none"></div>
                
                {/* Maximize Button */}
                <button 
                  onClick={() => setIsFullscreen(true)}
                  className="absolute top-3 right-3 z-20 p-1.5 rounded-lg bg-black/5 hover:bg-black/10 text-gray-500 hover:text-slate-900 transition-colors shadow-sm cursor-pointer"
                  title={lang === 'vi' ? 'Toàn màn hình' : 'Fullscreen'}
                >
                  <Icons.Maximize2 className="h-3.5 w-3.5" />
                </button>
                
                <div 
                  className="p-5 md:p-6 flex-grow flex flex-col justify-center relative z-10 overflow-y-auto"
                  dangerouslySetInnerHTML={{ __html: currentSlides[currentSlideIndex] || '' }}
                />
              </div>
            </div>

            {/* Slide Controls */}
            <div className="flex items-center justify-between bg-black/5 p-2.5 rounded-xl border border-black/5 mt-4">
              <button
                disabled={currentSlideIndex === 0}
                onClick={() => setCurrentSlideIndex(prev => prev - 1)}
                className="flex items-center gap-1 px-3 py-1.5 rounded-lg bg-white border border-black/5 text-xs font-bold text-slate-700 hover:bg-slate-50 disabled:opacity-40 disabled:hover:bg-white transition-all shadow-sm cursor-pointer"
              >
                <Icons.ChevronLeft className="h-3.5 w-3.5" />
                {lang === 'vi' ? 'Trước' : 'Prev'}
              </button>

              <button
                disabled={currentSlideIndex === (currentSlides.length || 1) - 1}
                onClick={() => setCurrentSlideIndex(prev => prev + 1)}
                className="flex items-center gap-1 px-3 py-1.5 rounded-lg bg-white border border-black/5 text-xs font-bold text-slate-700 hover:bg-slate-50 disabled:opacity-40 disabled:hover:bg-white transition-all shadow-sm cursor-pointer"
              >
                {lang === 'vi' ? 'Tiếp' : 'Next'}
                <Icons.ChevronRight className="h-3.5 w-3.5" />
              </button>
            </div>
          </div>
        )}

      </div>

      {/* Fullscreen Modal Overlay */}
      {isFullscreen && createPortal(
        <div className="fixed inset-0 z-[9999] bg-[#fdfdfb] flex flex-col justify-center items-center text-slate-800 font-sans p-0 m-0 overflow-hidden select-none">
          {/* Floating Progress Bar */}
          <div className="fixed top-0 left-0 right-0 h-1 bg-black/5 z-50">
            <div 
              className="bg-amber-500 h-1 transition-all duration-300"
              style={{ width: `${((currentSlideIndex + 1) / (currentSlides.length || 1)) * 100}%` }}
            ></div>
          </div>

          {/* Floating Exit Button */}
          <button 
            onClick={() => setIsFullscreen(false)}
            className="fixed top-6 right-6 z-50 p-2.5 rounded-full bg-black/5 hover:bg-black/10 text-gray-500 hover:text-slate-900 transition-colors shadow-sm cursor-pointer"
            title={lang === 'vi' ? 'Thu nhỏ' : 'Exit Fullscreen'}
          >
            <Icons.Minimize2 className="h-4 w-4" />
          </button>

          {/* Floating Slide Controls */}
          <div className="fixed bottom-6 left-6 z-50 bg-white/80 hover:bg-white border border-black/5 backdrop-blur-md rounded-xl p-1.5 flex items-center gap-1 shadow-lg transition-all duration-200">
            <button
              disabled={currentSlideIndex === 0}
              onClick={() => setCurrentSlideIndex(prev => prev - 1)}
              className="p-2 rounded-lg hover:bg-black/5 disabled:opacity-30 disabled:hover:bg-transparent text-slate-700 transition-colors cursor-pointer"
              title={lang === 'vi' ? 'Trước' : 'Prev'}
            >
              <Icons.ChevronLeft className="h-4 w-4" />
            </button>

            <span className="text-xs font-bold text-slate-500 font-mono px-2 select-none">
              {currentSlideIndex + 1} / {currentSlides.length || 0}
            </span>

            <button
              disabled={currentSlideIndex === (currentSlides.length || 1) - 1}
              onClick={() => setCurrentSlideIndex(prev => prev + 1)}
              className="p-2 rounded-lg hover:bg-black/5 disabled:opacity-30 disabled:hover:bg-transparent text-slate-700 transition-colors cursor-pointer"
              title={lang === 'vi' ? 'Tiếp' : 'Next'}
            >
              <Icons.ChevronRight className="h-4 w-4" />
            </button>
          </div>

          {/* Slide Main Content Container */}
          <div className="w-full h-full flex flex-col justify-center items-center py-16 px-6 md:px-12 overflow-y-auto">
            <div className="w-full max-w-7xl flex flex-col justify-center relative p-4 md:p-8">
              <div className="absolute inset-0 bg-[linear-gradient(to_right,#00000001_1px,transparent_1px),linear-gradient(to_bottom,#00000001_1px,transparent_1px)] bg-[size:24px_24px] pointer-events-none"></div>
              <div 
                className="w-full relative z-10 font-sans fullscreen-slide-content"
                dangerouslySetInnerHTML={{ __html: currentSlides[currentSlideIndex] || '' }}
              />
            </div>
          </div>
        </div>,
        document.body
      )}

      </div>
    </div>
  );
}
