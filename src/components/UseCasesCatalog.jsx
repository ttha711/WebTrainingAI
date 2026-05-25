import React, { useState } from 'react';
import * as Icons from 'lucide-react';
import { useCases } from '../data/coursesData';

export default function UseCasesCatalog({ lang = 'vi' }) {
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedDept, setSelectedDept] = useState('All');

  const filteredCases = useCases.filter(uc => {
    const titleText = uc.title[lang] || '';
    const descText = uc.description[lang] || '';
    const matchesSearch = titleText.toLowerCase().includes(searchTerm.toLowerCase()) || 
                          descText.toLowerCase().includes(searchTerm.toLowerCase());
    
    const matchesDept = selectedDept === 'All' || uc.department.includes(selectedDept);
    
    return matchesSearch && matchesDept;
  });

  const translations = {
    vi: {
      title: "Tình huống Thực tế ứng dụng AI",
      subtitle: "Khám phá cách các phòng ban tại ONG&ONG ứng dụng AI để tối ưu hóa quy trình thiết kế, kỹ thuật và quản lý.",
      searchPlaceholder: "Tìm kiếm tình huống...",
      beforeLabel: "QUY TRÌNH THỦ CÔNG (BEFORE)",
      afterLabel: "QUY TRÌNH TỐI ƯU AI (AFTER)",
      impactLabel: "Hiệu suất thực tế",
      emptyState: "Không tìm thấy tình huống phù hợp."
    },
    en: {
      title: "Real-world AI Use Cases",
      subtitle: "Discover how different departments at ONG&ONG leverage AI to optimize their design, engineering, and management workflows.",
      searchPlaceholder: "Search cases...",
      beforeLabel: "TRADITIONAL WORKFLOW (BEFORE)",
      afterLabel: "AI-ENABLED WORKFLOW (AFTER)",
      impactLabel: "Measured impact",
      emptyState: "No matching use cases found."
    }
  };

  const t = translations[lang];

  const departments = [
    { id: 'All', label: { vi: 'Tất cả', en: 'All' } },
    { id: 'Design', label: { vi: 'Thiết kế & Ý tưởng', en: 'Design & Concept' } },
    { id: 'BIM', label: { vi: 'BIM & Công nghệ số', en: 'BIM & Digital Tech' } },
    { id: 'Project Management', label: { vi: 'Quản lý Dự án', en: 'Project Management' } }
  ];

  return (
    <div className="space-y-8">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div>
          <h2 className="text-3xl font-bold text-slate-900 font-serif">{t.title}</h2>
          <p className="text-slate-500 text-sm mt-1 font-light">
            {t.subtitle}
          </p>
        </div>

        {/* Search */}
        <div className="relative w-full sm:w-64">
          <Icons.Search className="absolute left-3.5 top-3 h-4.5 w-4.5 text-slate-400" />
          <input
            type="text"
            placeholder={t.searchPlaceholder}
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="w-full bg-white border border-black/10 rounded-xl pl-11 pr-4 py-2.5 text-slate-800 text-xs font-light focus:border-amber-500 focus:outline-none shadow-sm focus:ring-1 focus:ring-amber-500/30"
          />
        </div>
      </div>

      {/* Dept Filter tags */}
      <div className="flex gap-2 overflow-x-auto pb-1">
        {departments.map(dept => (
          <button
            key={dept.id}
            onClick={() => setSelectedDept(dept.id)}
            className={`px-4 py-2 rounded-xl text-xs font-semibold border transition-all whitespace-nowrap ${
              selectedDept === dept.id
                ? 'bg-amber-500/10 border-amber-500/20 text-amber-800 font-bold shadow-sm'
                : 'bg-black/5 border-transparent text-slate-600 hover:bg-black/[0.08] hover:text-slate-900'
            }`}
          >
            {dept.label[lang]}
          </button>
        ))}
      </div>

      {/* Case list */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {filteredCases.map(uc => (
          <div key={uc.id} className="glass-card rounded-2xl p-6 md:p-8 flex flex-col justify-between space-y-6">
            <div className="space-y-4">
              <div className="flex items-center justify-between">
                <span className="text-xs font-semibold text-amber-700 bg-amber-500/10 border border-amber-500/15 px-2.5 py-1 rounded-full">
                  {uc.department}
                </span>
                <span className="text-xs text-slate-500 font-mono flex items-center gap-1">
                  <Icons.Cpu className="h-3.5 w-3.5 text-slate-400" />
                  {uc.tools}
                </span>
              </div>

              <h3 className="text-xl font-bold text-slate-900 font-serif">{uc.title[lang]}</h3>
              <p className="text-sm text-slate-600 font-light leading-relaxed">{uc.description[lang]}</p>
            </div>

            {/* Before vs After comparison container */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-4 border-t border-black/5">
              <div className="space-y-1.5 p-3.5 rounded-xl bg-rose-500/[0.03] border border-rose-500/10">
                <div className="flex items-center gap-1 text-[10px] font-bold text-rose-700 tracking-wider">
                  <Icons.XCircle className="h-3.5 w-3.5 text-rose-600" />
                  {t.beforeLabel}
                </div>
                <p className="text-xs text-slate-600 font-light leading-relaxed">
                  {uc.before[lang]}
                </p>
              </div>

              <div className="space-y-1.5 p-3.5 rounded-xl bg-emerald-500/[0.03] border border-emerald-500/10">
                <div className="flex items-center gap-1 text-[10px] font-bold text-emerald-700 tracking-wider">
                  <Icons.CheckCircle className="h-3.5 w-3.5 text-emerald-600" />
                  {t.afterLabel}
                </div>
                <p className="text-xs text-slate-600 font-light leading-relaxed">
                  {uc.after[lang]}
                </p>
              </div>
            </div>

            {/* Metric flag */}
            <div className="pt-2 flex items-center justify-between">
              <div className="flex items-center gap-2 text-emerald-700">
                <Icons.TrendingUp className="h-5 w-5" />
                <span className="text-lg font-extrabold font-mono">{uc.metric}</span>
              </div>
              <span className="text-[10px] text-slate-400 uppercase tracking-widest font-mono font-semibold">
                {t.impactLabel}
              </span>
            </div>
          </div>
        ))}
      </div>

      {filteredCases.length === 0 && (
        <div className="text-center py-16 bg-black/[0.02] rounded-2xl border border-dashed border-black/10">
          <Icons.Inbox className="h-10 w-10 text-slate-400 mx-auto mb-2" />
          <p className="text-slate-500 text-sm font-light">{t.emptyState}</p>
        </div>
      )}
    </div>
  );
}
