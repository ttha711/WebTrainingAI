import React from 'react';
import * as Icons from 'lucide-react';
import { promptTemplates } from '../../data/coursesData';

export default function TemplateSelector({ selectedTemplate, onTemplateChange, lang, selectLabel }) {
  return (
    <div className="space-y-5">
      <div>
        <label className="block text-[10px] font-bold uppercase tracking-wider text-gray-500 mb-2">
          {selectLabel}
        </label>
        <div className="relative">
          <select 
            value={selectedTemplate.id}
            onChange={(e) => {
              const found = promptTemplates.find(t => t.id === e.target.value);
              if (found) onTemplateChange(found);
            }}
            className="w-full bg-white border border-black/10 rounded-xl px-4 py-3 text-slate-800 text-sm focus:border-amber-500 focus:outline-none appearance-none shadow-sm"
          >
            {promptTemplates.map(t => (
              <option key={t.id} value={t.id}>
                {t.department} - {t.title[lang]}
              </option>
            ))}
          </select>
          <div className="absolute right-4 top-3.5 pointer-events-none text-gray-500">
            <Icons.ChevronDown className="h-4 w-4" />
          </div>
        </div>
      </div>

      <div>
        <h4 className="text-sm font-bold text-slate-950 mb-1">{selectedTemplate.title[lang]}</h4>
        <p className="text-xs text-gray-500 font-light">{selectedTemplate.description[lang]}</p>
      </div>
    </div>
  );
}
