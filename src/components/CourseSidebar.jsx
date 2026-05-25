import React from 'react';
import * as Icons from 'lucide-react';

export default function CourseSidebar({
  course,
  category,
  lang,
  activeLessonIndex,
  viewLevel,
  activeChapterId,
  expandedChapters,
  toggleChapter,
  handleChapterSelect,
  handleLessonSelect,
  t
}) {
  return (
    <div className="glass-card rounded-2xl p-6 space-y-6">
      <div>
        <span className={`inline-block text-[10px] font-bold px-2.5 py-1 rounded-full bg-gradient-to-r ${category.color} text-white mb-2 uppercase tracking-wider`}>
          {category.title[lang]}
        </span>
        <h2 className="text-lg font-bold text-slate-900 font-serif">{course.title[lang]}</h2>
        <div className="flex items-center gap-3 text-xs text-gray-500 mt-2 font-medium">
          <span className="flex items-center gap-1">
            <Icons.Clock className="h-3.5 w-3.5" /> {course.duration[lang]}
          </span>
          <span className="flex items-center gap-1">
            <Icons.BarChart className="h-3.5 w-3.5" /> {course.level[lang]}
          </span>
        </div>
      </div>

      {/* Lesson List */}
      <div className="space-y-2 border-t border-black/5 pt-4">
        <div className="text-[10px] font-bold uppercase tracking-wider text-gray-400 mb-2">
          {t.lessonsHeader}
        </div>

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
                onClick={() => handleLessonSelect(idx)}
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
  );
}
