import React, { useState, useEffect } from 'react';
import { createPortal } from 'react-dom';
import * as Icons from 'lucide-react';

export default function SlidesViewer({
  slides,
  lang,
  viewLevel,
  activeChapterId,
  activeLessonIndex,
  courseId
}) {
  const [currentSlideIndex, setCurrentSlideIndex] = useState(0);
  const [isFullscreen, setIsFullscreen] = useState(false);

  useEffect(() => {
    setCurrentSlideIndex(0);
    setIsFullscreen(false);
  }, [viewLevel, activeChapterId, activeLessonIndex, lang, courseId]);

  // Handle keyboard navigation for slides
  useEffect(() => {
    if (slides.length === 0) return;

    const handleKeyDown = (e) => {
      if (e.key === 'ArrowRight') {
        setCurrentSlideIndex(prev => Math.min(prev + 1, slides.length - 1));
      } else if (e.key === 'ArrowLeft') {
        setCurrentSlideIndex(prev => Math.max(prev - 1, 0));
      } else if (e.key === 'Escape' && isFullscreen) {
        setIsFullscreen(false);
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [slides, isFullscreen]);

  // Handle mouse scroll wheel navigation for slides
  useEffect(() => {
    if (!isFullscreen || slides.length === 0) return;
    
    let lastScrollTime = 0;
    const handleWheel = (e) => {
      const now = Date.now();
      if (now - lastScrollTime < 700) return; // 700ms throttle to prevent accidental fast skipping
      
      if (e.deltaY > 20) {
        setCurrentSlideIndex(prev => {
          if (prev < slides.length - 1) {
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
  }, [isFullscreen, slides]);

  if (slides.length === 0) return null;

  return (
    <div className="lg:col-span-5 glass-card rounded-2xl p-6 shadow-md space-y-4 lg:sticky lg:top-24 max-h-[82vh] flex flex-col justify-between">
      <div>
        {/* Header */}
        <div className="flex items-center justify-between pb-3 border-b border-black/5 mb-3">
          <span className="text-[10px] font-bold text-amber-700 bg-amber-500/10 border border-amber-500/20 px-2 py-0.5 rounded-full uppercase">
            {viewLevel === 'chapter' ? (lang === 'vi' ? 'Bài giảng gộp' : 'Merged Slides') : (lang === 'vi' ? 'Bài giảng con' : 'Slides')}
          </span>
          <span className="text-[10px] text-gray-500 font-mono font-bold">
            {currentSlideIndex + 1} / {slides.length}
          </span>
        </div>

        {/* Slide Progress Bar */}
        <div className="w-full bg-black/5 rounded-full h-1 overflow-hidden mb-4">
          <div 
            className="bg-amber-500 h-1 rounded-full transition-all duration-300"
            style={{ width: `${((currentSlideIndex + 1) / (slides.length || 1)) * 100}%` }}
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
            dangerouslySetInnerHTML={{ __html: slides[currentSlideIndex] || '' }}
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
          disabled={currentSlideIndex === (slides.length || 1) - 1}
          onClick={() => setCurrentSlideIndex(prev => prev + 1)}
          className="flex items-center gap-1 px-3 py-1.5 rounded-lg bg-white border border-black/5 text-xs font-bold text-slate-700 hover:bg-slate-50 disabled:opacity-40 disabled:hover:bg-white transition-all shadow-sm cursor-pointer"
        >
          {lang === 'vi' ? 'Tiếp' : 'Next'}
          <Icons.ChevronRight className="h-3.5 w-3.5" />
        </button>
      </div>

      {/* Fullscreen Modal Overlay */}
      {isFullscreen && createPortal(
        <div className="fixed inset-0 z-[9999] bg-[#fdfdfb] flex flex-col justify-center items-center text-slate-800 font-sans p-0 m-0 overflow-hidden select-none">
          {/* Floating Progress Bar */}
          <div className="fixed top-0 left-0 right-0 h-1 bg-black/5 z-50">
            <div 
              className="bg-amber-500 h-1 transition-all duration-300"
              style={{ width: `${((currentSlideIndex + 1) / (slides.length || 1)) * 100}%` }}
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
              {currentSlideIndex + 1} / {slides.length || 0}
            </span>

            <button
              disabled={currentSlideIndex === (slides.length || 1) - 1}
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
                dangerouslySetInnerHTML={{ __html: slides[currentSlideIndex] || '' }}
              />
            </div>
          </div>
        </div>,
        document.body
      )}
    </div>
  );
}
