import React from 'react';
import * as Icons from 'lucide-react';
import { categories, courses } from '../data/coursesData';

export default function Dashboard({ 
  onSelectCourse, 
  onSelectTab,
  lang = 'vi'
}) {
  const getCourseCount = (catId) => {
    return courses.filter(c => c.categoryId === catId).length;
  };

  const translations = {
    vi: {
      tagline: "CẨM NANG HƯỚNG DẪN SỬ DỤNG AI - ONG&ONG",
      heroTitle: "Cổng Tài Liệu AI",
      heroDesc: "Thực hiện Chỉ thị Chiến lược của GCEO về giới hạn trần nhân sự (~150 HC), cổng tài liệu này cung cấp các hướng dẫn chi tiết giúp nhân sự ONG&ONG & Rankine & Hill chủ động tích hợp AI vào quy trình sản xuất thực tế bao gồm Kiến trúc, Thiết kế, Kỹ thuật, Quản lý dự án và BIM.",
      btnClaude: "Xem tài liệu ngay",
      btnPlayground: "Prompt Playground",
      modulesTitle: "Tài Liệu Hướng Dẫn Theo Phòng Ban",
      modulesSubtitle: "chuyên mục chính",
      docsLabel: "hướng dẫn",
      startLearn: "Đọc tài liệu",
      caseTag: "Tình Huống Thực Tế Tại Doanh Nghiệp",
      caseTitle: "Thư viện Case Studies ONG&ONG",
      caseDesc: "Khám phá cách các kiến trúc sư, kỹ sư và quản lý dự án tại ONG&ONG tự động hóa công việc bằng AI, tiết kiệm hàng chục giờ vẽ thiết kế và xuất hồ sơ.",
      caseMetric: "Thời gian lập trình Dynamo và Revit được rút ngắn nhờ Claude 3.5.",
      caseBtn: "Xem các dự án điển hình",
      featuredTag: "Nâng cao hiệu suất BIM",
      featuredTitle: "Tự động hóa Revit & Dynamo",
      featuredDesc: "Hướng dẫn nâng cao dành cho các kỹ sư và chuyên viên BIM. Học cách viết Script Python tự động thay đổi tham số, quản lý bản vẽ và đồng bộ dữ liệu.",
      featuredBtn: "Đọc hướng dẫn",
      durationUnit: "phút",
      levelAdv: "Nâng cao"
    },
    en: {
      tagline: "ONG&ONG AI DOCUMENTATION & GUIDEBOOK",
      heroTitle: "AI Guidebook Portal",
      heroDesc: "In line with GCEO's strategic mandate on the ~150 headcount ceiling, this guidebook provides detailed manuals to help ONG&ONG & Rankine & Hill staff integrate AI into Architecture, Design, Engineering, Project Management, and BIM workflows.",
      btnClaude: "Browse Documentation",
      btnPlayground: "Prompt Playground",
      modulesTitle: "Guides by Department",
      modulesSubtitle: "core categories",
      docsLabel: "guides",
      startLearn: "Read Guide",
      caseTag: "Enterprise Case Studies",
      caseTitle: "ONG&ONG Real-world Case Library",
      caseDesc: "Discover how architects, engineers, and project managers at ONG&ONG automate tasks with AI, saving dozens of modeling and drawing hours.",
      caseMetric: "Reduction in Dynamo and Revit programming hours achieved using Claude 3.5.",
      caseBtn: "View typical case studies",
      featuredTag: "BIM Performance Boost",
      featuredTitle: "Revit & Dynamo Automations",
      featuredDesc: "Advanced guide for engineers and BIM specialists. Learn to write Python scripts to automate parameter changes and sheet synchronization.",
      featuredBtn: "Read manual",
      durationUnit: "mins",
      levelAdv: "Advanced"
    }
  };

  const t = translations[lang];

  return (
    <div className="space-y-12">
      {/* Hero Section */}
      <div className="relative overflow-hidden rounded-3xl border border-black/5 bg-gradient-to-tr from-[#edebe4] via-[#f7f6f2] to-[#ffffff] p-8 md:p-12 shadow-md">
        <div className="absolute inset-0 bg-[linear-gradient(to_right,#00000003_1px,transparent_1px),linear-gradient(to_bottom,#00000003_1px,transparent_1px)] bg-[size:24px_24px] pointer-events-none"></div>
        <div className="absolute -top-40 -right-40 h-80 w-80 rounded-full bg-amber-500/5 blur-[100px] pointer-events-none animate-pulse-glow"></div>
        <div className="absolute -bottom-40 -left-40 h-80 w-80 rounded-full bg-emerald-500/5 blur-[100px] pointer-events-none animate-pulse-glow"></div>
        
        <div className="relative z-10 max-w-3xl space-y-6">
          <div className="inline-flex items-center gap-2 rounded-full border border-amber-600/10 bg-amber-500/5 px-4 py-1.5 text-xs font-bold text-amber-700 tracking-wider uppercase">
            <Icons.Sparkles className="h-3.5 w-3.5" />
            {t.tagline}
          </div>
          
          <h1 className="text-4xl md:text-6xl font-bold tracking-tight text-slate-900 leading-tight font-serif">
            ONG&ONG <span className="text-transparent bg-clip-text bg-gradient-to-r from-amber-600 to-orange-600">{t.heroTitle}</span>
          </h1>
          
          <p className="text-base md:text-lg text-slate-600 leading-relaxed max-w-2xl font-light">
            {t.heroDesc}
          </p>

          <div className="flex flex-wrap gap-4 pt-2">
            <button 
              onClick={() => onSelectCourse(courses[0].id)}
              className="flex items-center gap-2 rounded-xl bg-gradient-to-r from-amber-500 to-orange-600 px-6 py-3.5 font-bold text-white shadow-md transition-transform hover:-translate-y-0.5 hover:shadow-orange-500/20 active:translate-y-0"
            >
              {t.btnClaude}
              <Icons.ArrowRight className="h-4 w-4" />
            </button>
            <button 
              onClick={() => onSelectTab('playground')}
              className="flex items-center gap-2 rounded-xl border border-black/10 bg-white px-6 py-3.5 font-bold text-slate-700 hover:bg-slate-50 transition-colors shadow-sm"
            >
              <Icons.Terminal className="h-4 w-4 text-amber-600" />
              {t.btnPlayground}
            </button>
          </div>
        </div>
      </div>

      {/* Course Categories Grid */}
      <div className="space-y-6">
        <div className="flex items-center justify-between">
          <h2 className="text-2xl md:text-3xl font-bold text-slate-900 font-serif">{t.modulesTitle}</h2>
          <span className="text-xs text-gray-500 font-medium">{categories.length} {t.modulesSubtitle}</span>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {categories.map((category) => {
            const IconComponent = Icons[category.icon] || Icons.HelpCircle;
            const catCourses = courses.filter(c => c.categoryId === category.id);
            const total = catCourses.length;

            return (
              <div 
                key={category.id}
                className="glass-card glass-card-hover rounded-2xl p-6 flex flex-col justify-between min-h-[280px] h-auto"
              >
                <div>
                  <div className="flex items-center justify-between mb-4">
                    <div className={`rounded-xl bg-gradient-to-br ${category.color} p-3 text-white shadow-sm`}>
                      <IconComponent className="h-5 w-5" />
                    </div>
                    <span className="text-[11px] text-gray-500 bg-black/5 border border-black/5 px-2.5 py-1 rounded-full font-medium">
                      {total} {t.docsLabel}
                    </span>
                  </div>

                  <h3 className="text-lg font-bold text-slate-900 mb-2">{category.title[lang]}</h3>
                  <p className="text-xs text-slate-500 line-clamp-2 leading-relaxed font-light mb-4">
                    {category.description[lang]}
                  </p>
                </div>

                <div className="space-y-2 border-t border-black/5 pt-4">
                  {catCourses.map((c) => (
                    <button
                      key={c.id}
                      onClick={() => onSelectCourse(c.id)}
                      className="w-full flex items-center justify-between text-left text-xs font-semibold text-slate-700 hover:text-amber-700 bg-black/5 hover:bg-amber-500/10 px-3 py-2.5 rounded-xl transition-all border border-transparent hover:border-amber-500/20"
                    >
                      <span className="truncate max-w-[85%]">{c.title[lang]}</span>
                      <Icons.ChevronRight className="h-3.5 w-3.5 text-gray-400 shrink-0" />
                    </button>
                  ))}
                </div>
              </div>
            );
          })}
        </div>
      </div>

      {/* Featured Courses & Use Case Callout */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        {/* Featured Case Study */}
        <div className="glass-card rounded-2xl p-8 relative overflow-hidden flex flex-col justify-between">
          <div className="absolute top-0 right-0 h-40 w-40 rounded-full bg-emerald-500/5 blur-[60px] pointer-events-none"></div>
          <div>
            <span className="text-[10px] font-bold text-emerald-700 tracking-wider uppercase bg-emerald-500/10 border border-emerald-500/20 px-3 py-1 rounded-full">
              {t.caseTag}
            </span>
            <h3 className="text-xl md:text-2xl font-bold text-slate-900 mt-4 font-serif">{t.caseTitle}</h3>
            <p className="text-slate-500 mt-2 font-light text-xs md:text-sm leading-relaxed">
              {t.caseDesc}
            </p>
            <div className="mt-4 flex items-center gap-4 text-emerald-600">
              <span className="text-3xl font-extrabold font-mono">98%</span>
              <span className="text-xs text-gray-500 border-l border-black/10 pl-4 leading-normal font-light">
                {t.caseMetric}
              </span>
            </div>
          </div>
          <div className="pt-6">
            <button 
              onClick={() => onSelectTab('cases')}
              className="inline-flex items-center gap-2 rounded-xl bg-white border border-black/10 px-5 py-2.5 font-bold text-slate-700 hover:bg-slate-50 transition-colors text-xs shadow-sm"
            >
              {t.caseBtn}
              <Icons.ArrowRight className="h-4 w-4" />
            </button>
          </div>
        </div>

        {/* Featured Tutorial */}
        <div className="glass-card rounded-2xl p-8 relative overflow-hidden flex flex-col justify-between">
          <div className="absolute top-0 right-0 h-40 w-40 rounded-full bg-purple-500/5 blur-[60px] pointer-events-none"></div>
          <div>
            <span className="text-[10px] font-bold text-purple-700 tracking-wider uppercase bg-purple-500/10 border border-purple-500/20 px-3 py-1 rounded-full">
              {t.featuredTag}
            </span>
            <h3 className="text-xl md:text-2xl font-bold text-slate-900 mt-4 font-serif">{t.featuredTitle}</h3>
            <p className="text-slate-500 mt-2 font-light text-xs md:text-sm leading-relaxed">
              {t.featuredDesc}
            </p>
            <div className="mt-4 flex items-center gap-6">
              <span className="flex items-center gap-1.5 text-xs text-gray-500 font-light">
                <Icons.Clock className="h-4 w-4 text-purple-500" /> 25 {t.durationUnit}
              </span>
              <span className="flex items-center gap-1.5 text-xs text-gray-500 font-light">
                <Icons.BarChart2 className="h-4 w-4 text-purple-500" /> {t.levelAdv}
              </span>
            </div>
          </div>
          <div className="pt-6">
            <button 
              onClick={() => onSelectCourse('ai-bim-idd')}
              className="inline-flex items-center gap-2 rounded-xl bg-white border border-black/10 px-5 py-2.5 font-bold text-slate-700 hover:bg-slate-50 transition-colors text-xs shadow-sm"
            >
              {t.featuredBtn}
              <Icons.Play className="h-4 w-4 text-purple-600 fill-purple-600/10" />
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
