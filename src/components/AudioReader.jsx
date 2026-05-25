import React, { useState, useEffect } from 'react';
import * as Icons from 'lucide-react';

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

export default function AudioReader({ lessonContent, lang, lessonId }) {
  // Audio Speech Synthesis States & Handlers
  const [isAudioPlaying, setIsAudioPlaying] = useState(false);
  const [isAudioPaused, setIsAudioPaused] = useState(false);
  const [audioSpeed, setAudioSpeed] = useState(1);

  // Stop any reading on lesson or language changes
  useEffect(() => {
    window.speechSynthesis.cancel();
    setIsAudioPlaying(false);
    setIsAudioPaused(false);
  }, [lessonId, lang]);

  // Cleanup on unmount
  useEffect(() => {
    return () => {
      window.speechSynthesis.cancel();
    };
  }, []);

  const handlePlayAudio = () => {
    if (isAudioPaused) {
      window.speechSynthesis.resume();
      setIsAudioPlaying(true);
      setIsAudioPaused(false);
      return;
    }

    window.speechSynthesis.cancel();

    const cleanText = cleanTextForTTS(lessonContent);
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
        const cleanText = cleanTextForTTS(lessonContent);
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

  return (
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
              className="p-1.5 rounded-lg bg-black/5 hover:bg-black/10 text-gray-500 hover:text-slate-855 transition-colors cursor-pointer"
              title={lang === 'vi' ? 'Dừng hẳn' : 'Stop'}
            >
              <Icons.Square className="h-3 w-3 fill-current" />
            </button>
          )}
        </div>
      </div>
    </div>
  );
}
