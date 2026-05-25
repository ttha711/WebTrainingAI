import React, { useState, useEffect } from 'react';
import * as Icons from 'lucide-react';
import { promptTemplates } from '../../data/coursesData';
import { translations } from './translations';
import { promptSimulators } from './promptSimulators';
import TemplateSelector from './TemplateSelector';
import VariableInputs from './VariableInputs';
import PromptPreview from './PromptPreview';
import SimulationOutput from './SimulationOutput';

export default function PromptPlayground({ lang = 'vi' }) {
  const [selectedTemplate, setSelectedTemplate] = useState(promptTemplates[0]);
  const [inputs, setInputs] = useState({});
  const [copiedSystem, setCopiedSystem] = useState(false);
  const [copiedUser, setCopiedUser] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const [simulationResult, setSimulationResult] = useState('');

  useEffect(() => {
    // Reset inputs when template changes
    const initialInputs = {};
    Object.keys(selectedTemplate.placeholders).forEach(key => {
      initialInputs[key] = selectedTemplate.placeholders[key];
    });
    setInputs(initialInputs);
    setSimulationResult('');
  }, [selectedTemplate]);

  const handleInputChange = (key, value) => {
    setInputs(prev => ({
      ...prev,
      [key]: value
    }));
  };

  const getCompiledUserPrompt = () => {
    let prompt = selectedTemplate.userPrompt;
    Object.keys(inputs).forEach(key => {
      prompt = prompt.replace(`[${key}]`, inputs[key] || `[${key}]`);
    });
    return prompt;
  };

  const handleCopy = (text, type) => {
    navigator.clipboard.writeText(text);
    if (type === 'system') {
      setCopiedSystem(true);
      setTimeout(() => setCopiedSystem(false), 2000);
    } else {
      setCopiedUser(true);
      setTimeout(() => setCopiedUser(false), 2000);
    }
  };

  const handleSimulate = () => {
    setIsLoading(true);
    setSimulationResult('');
    
    setTimeout(() => {
      setIsLoading(false);
      const simulator = promptSimulators[selectedTemplate.id];
      if (simulator) {
        setSimulationResult(simulator(inputs, lang));
      } else {
        setSimulationResult('');
      }
    }, 1500);
  };

  const t = translations[lang] || translations.vi;

  return (
    <div className="space-y-8">
      {/* Header */}
      <div>
        <h2 className="text-3xl font-bold text-slate-900 font-serif">{t.headerTitle}</h2>
        <p className="text-gray-500 text-sm mt-1 font-light">
          {t.headerDesc}
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        {/* Template Selector & Inputs */}
        <div className="lg:col-span-5 space-y-6">
          <div className="glass-card rounded-2xl p-6 space-y-5">
            <TemplateSelector
              selectedTemplate={selectedTemplate}
              onTemplateChange={setSelectedTemplate}
              lang={lang}
              selectLabel={t.selectLabel}
            />

            {/* Placeholders Dynamic Inputs */}
            <VariableInputs
              selectedTemplate={selectedTemplate}
              inputs={inputs}
              onInputChange={handleInputChange}
              variablesLabel={t.variablesLabel}
            />

            <button
              onClick={handleSimulate}
              disabled={isLoading}
              className="w-full py-3.5 rounded-xl bg-gradient-to-r from-amber-500 to-orange-600 text-white font-bold text-sm shadow-md flex items-center justify-center gap-2 hover:opacity-95 active:scale-[0.99] transition-transform disabled:opacity-50"
            >
              {isLoading ? (
                <>
                  <Icons.Loader2 className="h-4 w-4 animate-spin" />
                  {t.btnLoading}
                </>
              ) : (
                <>
                  <Icons.Zap className="h-4 w-4 text-amber-200 fill-amber-200/20" />
                  {t.btnSimulate}
                </>
              )}
            </button>
          </div>
        </div>

        {/* Prompt Output & AI Simulator */}
        <div className="lg:col-span-7 space-y-6">
          {/* Output Preview */}
          <PromptPreview
            previewTitle={t.previewTitle}
            systemHeader={t.systemHeader}
            systemPrompt={selectedTemplate.systemPrompt}
            userHeader={t.userHeader}
            compiledUserPrompt={getCompiledUserPrompt()}
            copiedSystem={copiedSystem}
            copiedUser={copiedUser}
            onCopy={handleCopy}
            copiedText={t.copiedText}
            copyText={t.copyText}
          />

          {/* Simulation Output Area */}
          <SimulationOutput
            isLoading={isLoading}
            simulationResult={simulationResult}
            sandboxHeader={t.sandboxHeader}
          />
        </div>
      </div>
    </div>
  );
}
