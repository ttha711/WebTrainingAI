import React, { useState, useEffect } from 'react';
import * as Icons from 'lucide-react';
import Dashboard from './components/Dashboard';
import CourseViewer from './components/CourseViewer';
import PromptPlayground from './components/PromptPlayground';
import UseCasesCatalog from './components/UseCasesCatalog';
import { courses } from './data/coursesData';

// Helper to remove Vietnamese diacritics for searching
const removeDiacritics = (str) => {
  if (!str) return '';
  return str
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .replace(/đ/g, 'd')
    .replace(/Đ/g, 'd')
    .toLowerCase();
};

export default function App() {
  const [activeTab, setActiveTab] = useState('dashboard');
  const [activeCourseId, setActiveCourseId] = useState(null);
  const [activeLessonId, setActiveLessonId] = useState(null);
  const [lang, setLang] = useState('vi'); // Default language is Vietnamese

  const [isSearchOpen, setIsSearchOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');
  const [searchResults, setSearchResults] = useState([]);

  // Load language on mount
  useEffect(() => {
    const savedLang = localStorage.getItem('ong_ai_lang');
    if (savedLang) {
      setLang(savedLang);
    }
  }, []);

  // Handle Ctrl+K shortcut
  useEffect(() => {
    const handleKeyDown = (e) => {
      if ((e.ctrlKey || e.metaKey) && e.key === 'k') {
        e.preventDefault();
        setIsSearchOpen((prev) => !prev);
      }
      if (e.key === 'Escape') {
        setIsSearchOpen(false);
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, []);

  // Search logic
  useEffect(() => {
    if (!searchQuery.trim()) {
      setSearchResults([]);
      return;
    }

    const normalizedQuery = removeDiacritics(searchQuery);
    const results = [];

    const getSnippet = (content, query) => {
      const normalizedContent = removeDiacritics(content);
      const normalizedQuery = removeDiacritics(query);
      const index = normalizedContent.indexOf(normalizedQuery);
      if (index === -1) {
        return content.substring(0, 120) + (content.length > 120 ? '...' : '');
      }
      const start = Math.max(0, index - 40);
      const end = Math.min(content.length, index + query.length + 50);
      let snippet = content.substring(start, end);
      if (start > 0) snippet = '...' + snippet;
      if (end < content.length) snippet = snippet + '...';
      return snippet;
    };

    courses.forEach(course => {
      course.lessons.forEach(lesson => {
        const lessonTitleVi = lesson.title?.vi || '';
        const lessonTitleEn = lesson.title?.en || '';
        const lessonContentVi = lesson.content?.vi || '';
        const lessonContentEn = lesson.content?.en || '';

        const normTitleVi = removeDiacritics(lessonTitleVi);
        const normTitleEn = removeDiacritics(lessonTitleEn);
        const normContentVi = removeDiacritics(lessonContentVi);
        const normContentEn = removeDiacritics(lessonContentEn);

        const matchTitleVi = normTitleVi.includes(normalizedQuery);
        const matchTitleEn = normTitleEn.includes(normalizedQuery);
        const matchContentVi = normContentVi.includes(normalizedQuery);
        const matchContentEn = normContentEn.includes(normalizedQuery);

        if (matchTitleVi || matchTitleEn || matchContentVi || matchContentEn) {
          let snippet = '';
          let matchedLang = 'vi';
          
          if (lang === 'vi') {
            if (matchContentVi) {
              snippet = getSnippet(lessonContentVi, searchQuery);
              matchedLang = 'vi';
            } else if (matchContentEn) {
              snippet = getSnippet(lessonContentEn, searchQuery);
              matchedLang = 'en';
            } else {
              snippet = lessonContentVi.substring(0, 100) + '...';
            }
          } else {
            if (matchContentEn) {
              snippet = getSnippet(lessonContentEn, searchQuery);
              matchedLang = 'en';
            } else if (matchContentVi) {
              snippet = getSnippet(lessonContentVi, searchQuery);
              matchedLang = 'vi';
            } else {
              snippet = lessonContentEn.substring(0, 100) + '...';
            }
          }

          results.push({
            courseId: course.id,
            courseTitle: course.title[lang] || course.title.vi,
            lessonId: lesson.id,
            lessonTitle: lesson.title[lang] || lesson.title.vi,
            snippet: snippet.replace(/[\*`#]/g, ''),
            matchedLang
          });
        }
      });
    });

    setSearchResults(results);
  }, [searchQuery, lang]);

  const handleLangChange = (selectedLang) => {
    setLang(selectedLang);
    localStorage.setItem('ong_ai_lang', selectedLang);
  };

  const navigateToCourse = (id, lessonId = null) => {
    setActiveCourseId(id);
    setActiveLessonId(lessonId);
    setActiveTab('course-view');
  };

  const translations = {
    vi: {
      tagline: "Tài liệu hướng dẫn sử dụng AI",
      title: "Cổng tài liệu AI",
      navLearning: "Tài liệu",
      navPlayground: "Prompt Playground",
      navCases: "Tình huống thực tế",
      footerDivision: "Phân ban Công nghệ Số & BIM ONG&ONG",
      footerCopyright: "Mọi quyền được bảo lưu.",
      footerNotice: "Hệ thống được phát triển nhằm mục tiêu hướng dẫn chuyển đổi số nội bộ. Toàn bộ nội dung học tập và mã nguồn thuộc sở hữu của ONG&ONG."
    },
    en: {
      tagline: "ONG&ONG AI Guidebook",
      title: "AI Guidebook",
      navLearning: "Documentation",
      navPlayground: "Prompt Playground",
      navCases: "Real-world cases",
      footerDivision: "ONG&ONG Digital Technology & BIM Division",
      footerCopyright: "All rights reserved.",
      footerNotice: "Developed for internal digital transformation guidance. All course content and source code are proprietary to ONG&ONG."
    }
  };

  const t = translations[lang];

  const renderContent = () => {
    if (activeTab === 'course-view' && activeCourseId) {
      return (
        <CourseViewer
          courseId={activeCourseId}
          initialLessonId={activeLessonId}
          onBackToDashboard={() => {
            setActiveCourseId(null);
            setActiveLessonId(null);
            setActiveTab('dashboard');
          }}
          lang={lang}
        />
      );
    }

    switch (activeTab) {
      case 'dashboard':
        return (
          <Dashboard
            onSelectCourse={navigateToCourse}
            onSelectTab={(tab) => {
              setActiveCourseId(null);
              setActiveTab(tab);
            }}
            lang={lang}
          />
        );
      case 'playground':
        return <PromptPlayground lang={lang} />;
      case 'cases':
        return <UseCasesCatalog lang={lang} />;
      default:
        return <div className="text-gray-400 text-center py-12">Tab not found</div>;
    }
  };

  return (
    <div className="min-h-screen bg-[#f7f6f2] text-[#2c2d30] flex flex-col font-sans antialiased selection:bg-amber-500/20 selection:text-amber-800">
      
      {/* Navigation Header */}
      <header className="sticky top-0 z-40 w-full glass-card border-b border-black/5 backdrop-blur-md print:hidden">
        <div className={`${activeTab === 'course-view' ? 'max-w-[95%] xl:max-w-[1600px]' : 'max-w-7xl'} mx-auto px-4 sm:px-6 lg:px-8 h-20 flex items-center justify-between`}>
          
          {/* Logo Brand */}
          <div 
            onClick={() => {
              setActiveCourseId(null);
              setActiveTab('dashboard');
            }}
            className="flex items-center gap-3 cursor-pointer group"
          >
            <div className="h-10 w-10 rounded-xl bg-gradient-to-tr from-amber-500 to-orange-600 flex items-center justify-center text-white font-black shadow-md group-hover:scale-105 transition-transform">
              O&O
            </div>
            <div className="flex flex-col">
              <span className="text-lg font-bold tracking-tight text-slate-900 group-hover:text-amber-600 transition-colors">
                ONG&ONG
              </span>
              <span className="text-[10px] text-gray-500 font-semibold uppercase tracking-wider font-mono">
                {t.title}
              </span>
            </div>
          </div>

          {/* Desktop Navigation Links */}
          <nav className="hidden md:flex items-center gap-1">
            {[
              { id: 'dashboard', label: t.navLearning, icon: Icons.BookOpen },
              { id: 'playground', label: t.navPlayground, icon: Icons.Terminal },
              { id: 'cases', label: t.navCases, icon: Icons.Briefcase }
            ].map(tab => {
              const TabIcon = tab.icon;
              const isActive = activeTab === tab.id || (tab.id === 'dashboard' && activeTab === 'course-view');
              return (
                <button
                  key={tab.id}
                  onClick={() => {
                    setActiveCourseId(null);
                    setActiveTab(tab.id);
                  }}
                  className={`flex items-center gap-2 px-4 py-2 rounded-xl text-sm font-semibold transition-all ${
                    isActive 
                      ? 'bg-amber-500/10 text-amber-700 border-b border-amber-500/30' 
                      : 'text-gray-600 hover:bg-black/5 hover:text-black'
                  }`}
                >
                  <TabIcon className="h-4 w-4" />
                  {tab.label}
                </button>
              );
            })}
          </nav>

          {/* Right Header Options (Lang Switcher & Search) */}
          <div className="flex items-center gap-3">
            
            {/* Search Input Trigger */}
            <button
              onClick={() => setIsSearchOpen(true)}
              className="flex items-center gap-2 px-3 py-2 rounded-xl bg-black/5 border border-black/5 hover:bg-black/10 text-gray-500 hover:text-slate-900 transition-all text-xs font-bold shadow-sm"
              title={lang === 'vi' ? 'Tìm bài học (Ctrl+K)' : 'Search lessons (Ctrl+K)'}
            >
              <Icons.Search className="h-4 w-4 text-amber-600" />
              <span className="hidden sm:inline">{lang === 'vi' ? 'Tìm kiếm...' : 'Search...'}</span>
              <kbd className="hidden md:inline-flex h-5 select-none items-center gap-0.5 rounded border border-black/10 bg-white px-1.5 font-mono text-[9px] font-bold text-gray-400">
                Ctrl K
              </kbd>
            </button>

            {/* Language Selector */}
            <div className="flex items-center bg-black/5 p-1 rounded-xl border border-black/5">
              <button
                onClick={() => handleLangChange('vi')}
                className={`px-2.5 py-1 text-xs font-bold rounded-lg transition-all ${
                  lang === 'vi'
                    ? 'bg-white text-slate-900 shadow-sm'
                    : 'text-gray-500 hover:text-slate-900'
                }`}
              >
                VI
              </button>
              <button
                onClick={() => handleLangChange('en')}
                className={`px-2.5 py-1 text-xs font-bold rounded-lg transition-all ${
                  lang === 'en'
                    ? 'bg-white text-slate-900 shadow-sm'
                    : 'text-gray-500 hover:text-slate-900'
                }`}
              >
                EN
              </button>
            </div>
          </div>

        </div>

      </header>

      {/* Main Content Area */}
      <main className={`flex-grow ${activeTab === 'course-view' ? 'max-w-[95%] xl:max-w-[1600px]' : 'max-w-7xl'} w-full mx-auto px-4 sm:px-6 lg:px-8 py-10 print:py-0`}>
        {renderContent()}
      </main>

      {/* Footer */}
      <footer className="border-t border-black/5 py-8 bg-[#f1efe9] text-center text-xs text-gray-500 space-y-2 print:hidden">
        <p className="font-semibold text-slate-800 font-mono">{t.footerDivision}</p>
        <p>© {new Date().getFullYear()} ONG&ONG Pte Ltd. {t.footerCopyright}</p>
        <p className="max-w-xl mx-auto leading-normal text-gray-500 font-light px-4">
          {t.footerNotice}
        </p>
      </footer>

      {/* Search Modal */}
      {isSearchOpen && (
        <div className="fixed inset-0 z-50 flex items-start justify-center pt-[10vh] px-4 print:hidden">
          {/* Backdrop */}
          <div 
            className="fixed inset-0 bg-slate-900/40 backdrop-blur-sm transition-opacity"
            onClick={() => setIsSearchOpen(false)}
          ></div>
          
          {/* Modal Content */}
          <div className="relative w-full max-w-2xl rounded-2xl border border-black/5 bg-[#f7f6f2] shadow-2xl overflow-hidden flex flex-col max-h-[70vh] animate-in fade-in zoom-in-95 duration-200">
            {/* Search Input Box */}
            <div className="flex items-center gap-3 px-4 py-4 border-b border-black/5 bg-[#edebe4]">
              <Icons.Search className="h-5 w-5 text-gray-500 shrink-0" />
              <input
                type="text"
                autoFocus
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder={lang === 'vi' ? 'Nhập từ khóa tìm kiếm (Ví dụ: thiết lập, prompt...)' : 'Type keywords to search (e.g., setup, prompt...)'}
                className="w-full bg-transparent border-none outline-none text-slate-900 placeholder-gray-500 font-medium text-sm md:text-base"
              />
              {searchQuery && (
                <button 
                  onClick={() => setSearchQuery('')}
                  className="p-1 rounded-full hover:bg-black/5 text-gray-500 hover:text-slate-800 transition-colors"
                >
                  <Icons.X className="h-4 w-4" />
                </button>
              )}
            </div>

            {/* Results Area */}
            <div className="flex-grow overflow-y-auto p-4 space-y-3 min-h-[150px]">
              {!searchQuery.trim() ? (
                <div className="text-center py-8 text-gray-500 text-xs md:text-sm font-light">
                  <Icons.Search className="h-8 w-8 text-gray-400 mx-auto mb-2 opacity-50" />
                  <p>{lang === 'vi' ? 'Nhập từ khóa để bắt đầu tìm kiếm trong bài học' : 'Enter keywords to search across all lessons'}</p>
                  <div className="mt-4 flex flex-wrap justify-center gap-2">
                    <span className="text-[11px] font-bold text-slate-500 bg-black/5 px-2.5 py-1 rounded-full">Ctrl + K</span>
                    <span className="text-[11px] font-medium text-slate-500 bg-black/5 px-2.5 py-1 rounded-full cursor-pointer hover:bg-amber-500/10 hover:text-amber-700 transition-colors" onClick={() => setSearchQuery(lang === 'vi' ? 'thiết lập' : 'setup')}>{lang === 'vi' ? 'thiết lập' : 'setup'}</span>
                    <span className="text-[11px] font-medium text-slate-500 bg-black/5 px-2.5 py-1 rounded-full cursor-pointer hover:bg-amber-500/10 hover:text-amber-700 transition-colors" onClick={() => setSearchQuery('prompt')}>prompt</span>
                    <span className="text-[11px] font-medium text-slate-500 bg-black/5 px-2.5 py-1 rounded-full cursor-pointer hover:bg-amber-500/10 hover:text-amber-700 transition-colors" onClick={() => setSearchQuery('BIM')}>BIM</span>
                  </div>
                </div>
              ) : searchResults.length === 0 ? (
                <div className="text-center py-8 text-gray-500 text-xs md:text-sm font-light">
                  <Icons.AlertCircle className="h-8 w-8 text-gray-400 mx-auto mb-2 opacity-50" />
                  <p>{lang === 'vi' ? 'Không tìm thấy bài học nào phù hợp' : 'No matching lessons found'}</p>
                </div>
              ) : (
                <div className="space-y-2">
                  <div className="text-[10px] font-bold uppercase tracking-wider text-gray-400 px-1 mb-2">
                    {lang === 'vi' ? `Tìm thấy ${searchResults.length} kết quả` : `Found ${searchResults.length} results`}
                  </div>
                  {searchResults.map((result, idx) => (
                    <div
                      key={idx}
                      onClick={() => {
                        navigateToCourse(result.courseId, result.lessonId);
                        setIsSearchOpen(false);
                      }}
                      className="group cursor-pointer p-4 rounded-xl border border-black/5 bg-white hover:bg-amber-500/5 hover:border-amber-500/20 transition-all shadow-sm"
                    >
                      <div className="flex items-center justify-between gap-2">
                        <span className="text-[10px] font-bold text-amber-700 bg-amber-500/10 border border-amber-500/20 px-2 py-0.5 rounded-full uppercase tracking-wider">
                          {result.courseTitle}
                        </span>
                        <Icons.ChevronRight className="h-4 w-4 text-gray-400 group-hover:text-amber-600 transition-colors" />
                      </div>
                      <h4 className="text-sm font-bold text-slate-900 mt-1.5 group-hover:text-amber-700 transition-colors">
                        {result.lessonTitle}
                      </h4>
                      <p className="text-xs text-gray-500 font-light mt-1.5 leading-relaxed font-mono line-clamp-2">
                        {result.snippet}
                      </p>
                    </div>
                  ))}
                </div>
              )}
            </div>

            {/* Footer */}
            <div className="px-4 py-3 bg-[#edebe4] border-t border-black/5 flex items-center justify-between text-[10px] text-gray-400 font-bold uppercase tracking-wider">
              <span>{lang === 'vi' ? 'Chọn kết quả để xem bài học' : 'Select a result to open lesson'}</span>
              <span>ESC {lang === 'vi' ? 'để đóng' : 'to close'}</span>
            </div>
          </div>
        </div>
      )}

    </div>
  );
}
