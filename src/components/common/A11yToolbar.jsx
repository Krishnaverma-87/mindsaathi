import React from 'react';
import { Type, Eye, Volume2, Globe } from 'lucide-react';

export default function A11yToolbar({ 
  textSize, 
  setTextSize, 
  highContrast, 
  setHighContrast, 
  audioAssist, 
  setAudioAssist, 
  language, 
  setLanguage 
}) {
  return (
    <div className="flex items-center gap-2 bg-white/90 backdrop-blur-sm border border-slate-200 rounded-full px-3 py-1.5 shadow-sm text-sm">
      {/* Font Size Scaling */}
      <div className="flex items-center gap-1 border-r border-slate-200 pr-2">
        <Type className="w-3.5 h-3.5 text-slate-500" />
        <button
          onClick={() => setTextSize('normal')}
          className={`px-1.5 py-0.5 rounded text-xs font-semibold ${
            textSize === 'normal' ? 'bg-teal-600 text-white' : 'text-slate-600 hover:bg-slate-100'
          }`}
          title="Normal Text Size"
        >
          A
        </button>
        <button
          onClick={() => setTextSize('large')}
          className={`px-1.5 py-0.5 rounded text-xs font-bold ${
            textSize === 'large' ? 'bg-teal-600 text-white' : 'text-slate-600 hover:bg-slate-100'
          }`}
          title="Large Text Size"
        >
          A+
        </button>
        <button
          onClick={() => setTextSize('xlarge')}
          className={`px-1.5 py-0.5 rounded text-xs font-black ${
            textSize === 'xlarge' ? 'bg-teal-600 text-white' : 'text-slate-600 hover:bg-slate-100'
          }`}
          title="Extra Large Text Size"
        >
          A++
        </button>
      </div>

      {/* High Contrast Toggle */}
      <button
        onClick={() => setHighContrast(!highContrast)}
        className={`flex items-center gap-1 px-2 py-1 rounded-full text-xs font-medium transition-colors ${
          highContrast ? 'bg-amber-500 text-slate-900 font-bold' : 'text-slate-700 hover:bg-slate-100'
        }`}
        title="Toggle High Contrast for Visual Clarity"
      >
        <Eye className="w-3.5 h-3.5" />
        <span>{highContrast ? 'Contrast ON' : 'Contrast'}</span>
      </button>

      {/* Audio Guidance Toggle */}
      <button
        onClick={() => setAudioAssist(!audioAssist)}
        className={`flex items-center gap-1 px-2 py-1 rounded-full text-xs font-medium transition-colors ${
          audioAssist ? 'bg-emerald-600 text-white' : 'text-slate-700 hover:bg-slate-100'
        }`}
        title="Voice Cues for Elderly Users"
      >
        <Volume2 className="w-3.5 h-3.5" />
        <span>{audioAssist ? 'Audio ON' : 'Audio'}</span>
      </button>

      {/* Language Selector */}
      <div className="flex items-center gap-1 pl-1">
        <Globe className="w-3.5 h-3.5 text-slate-500" />
        <select
          value={language}
          onChange={(e) => setLanguage(e.target.value)}
          className="bg-transparent text-xs font-semibold text-slate-700 focus:outline-none cursor-pointer pr-1"
        >
          <option value="en">English</option>
          <option value="hi">हिंदी (Hindi)</option>
          <option value="as">অসমীয়া (Assamese)</option>
          <option value="mni">মণিপুরী (Manipuri)</option>
          <option value="kha">Ka Ktien Khasi</option>
        </select>
      </div>
    </div>
  );
}
