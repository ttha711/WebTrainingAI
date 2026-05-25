import React from 'react';

export default function VariableInputs({ selectedTemplate, inputs, onInputChange, variablesLabel }) {
  return (
    <div className="space-y-4 border-t border-black/5 pt-4">
      <span className="block text-[10px] font-bold uppercase tracking-wider text-gray-400">
        {variablesLabel}
      </span>
      
      {Object.keys(selectedTemplate.placeholders).map((key) => (
        <div key={key} className="space-y-1.5">
          <label className="block text-xs text-slate-700 font-bold capitalize">
            {key.replace('_', ' ')}
          </label>
          {key === 'transcript' || key === 'features' ? (
            <textarea
              value={inputs[key] || ''}
              onChange={(e) => onInputChange(key, e.target.value)}
              rows={4}
              className="w-full bg-white border border-black/10 rounded-xl p-3 text-slate-800 text-xs font-light focus:border-amber-500 focus:outline-none leading-relaxed shadow-inner"
            />
          ) : (
            <input
              type="text"
              value={inputs[key] || ''}
              onChange={(e) => onInputChange(key, e.target.value)}
              className="w-full bg-white border border-black/10 rounded-xl px-4 py-2.5 text-slate-800 text-xs font-light focus:border-amber-500 focus:outline-none shadow-inner"
            />
          )}
        </div>
      ))}
    </div>
  );
}
