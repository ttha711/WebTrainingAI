import React, { useState, useEffect } from 'react';
import * as Icons from 'lucide-react';
import { courses, categories } from '../data/coursesData';
import CourseSidebar from './CourseSidebar';
import AudioReader from './AudioReader';
import MarkdownRenderer from './MarkdownRenderer';
import SlidesViewer from './SlidesViewer';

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
        <div className="lg:col-span-3 lg:sticky lg:top-24">
          <CourseSidebar
            course={course}
            category={category}
            lang={lang}
            activeLessonIndex={activeLessonIndex}
            viewLevel={viewLevel}
            activeChapterId={activeChapterId}
            expandedChapters={expandedChapters}
            toggleChapter={toggleChapter}
            handleChapterSelect={handleChapterSelect}
            handleLessonSelect={handleLessonSelect}
            t={t}
          />
        </div>

        {/* Main Content Area (Textbook & Slides side-by-side) */}
        <div className="lg:col-span-9 grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
          
          {/* Textbook Pane (Bài đọc) */}
          <div 
            id="textbook-pane" 
            onScroll={handleTextbookScroll}
            className="lg:col-span-7 glass-card rounded-2xl p-6 md:p-8 shadow-md space-y-6 max-h-[82vh] overflow-y-auto scroll-smooth lg:sticky lg:top-24"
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
          <AudioReader
            lessonContent={activeLesson.content[lang]}
            lang={lang}
            lessonId={activeLesson.id}
          />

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
                      <MarkdownRenderer
                        text={lesson.content[lang]}
                        lang={lang}
                      />
                    </div>
                  ))
                }
              </div>
            ) : (
              // Single active lesson view
              <div id={`lesson-section-${activeLesson.id}`}>
                <MarkdownRenderer
                  text={activeLesson.content[lang]}
                  lang={lang}
                />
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
        <SlidesViewer
          slides={currentSlides}
          lang={lang}
          viewLevel={viewLevel}
          activeChapterId={activeChapterId}
          activeLessonIndex={activeLessonIndex}
          courseId={courseId}
        />

      </div>
    </div>
  </div>
  );
}
