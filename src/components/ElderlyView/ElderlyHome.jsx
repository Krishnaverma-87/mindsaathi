import React, { useState } from 'react';
import { 
  Brain, 
  Play, 
  Mic, 
  Bell, 
  Droplet, 
  Calendar, 
  Volume2, 
  Sparkles, 
  Award, 
  ChevronRight, 
  Heart, 
  Sun, 
  ShieldCheck, 
  CheckCircle2, 
  Music, 
  Search, 
  User, 
  Phone, 
  Clock, 
  Flame,
  Smile,
  Activity,
  Stethoscope,
  Edit3
} from 'lucide-react';
import { speakText } from '../../services/speechService';
import { updateStoredPatient, getStoredReminders } from '../../services/storageService';
import { api } from '../../services/apiClient';

export default function ElderlyHome({
  patient,
  onStartGame,
  onOpenVoice,
  onOpenReminders,
  onOpenProfile,
  onOpenEditProfile,
  onOpenMMSE,
  audioAssist,
  language,
  t,
  onDataUpdated
}) {
  const [selectedMood, setSelectedMood] = useState(patient.dailyMood || "Calm & Alert");
  const [waterAnimation, setWaterAnimation] = useState(false);

  const handleGreetingAudio = () => {
    const greeting = `${t.greetingMorning || "Good Morning"}, ${patient.name}! Welcome to your daily cognitive therapy session.`;
    speakText(greeting, language);
  };

  const handleAddWater = () => {
    const current = patient.waterGlassesToday ?? patient.water_glasses ?? 0;
    const goal = patient.waterGoal ?? patient.water_goal ?? 8;
    const updatedGlasses = Math.min(goal, current + 1);
    updateStoredPatient({ waterGlassesToday: updatedGlasses, water_glasses: updatedGlasses });
    if (patient.id) {
      api.updatePatient(patient.id, { water_glasses: updatedGlasses }).catch(() => {});
    }
    setWaterAnimation(true);
    setTimeout(() => setWaterAnimation(false), 1200);

    if (audioAssist) {
      speakText(`Recorded one glass of water. You have reached ${updatedGlasses} glasses today.`, language);
    }
    if (onDataUpdated) onDataUpdated();
  };

  const handleMoodSelect = (mood) => {
    setSelectedMood(mood);
    updateStoredPatient({ dailyMood: mood });
    if (audioAssist) {
      speakText(`Logged your mood as ${mood}.`, language);
    }
    if (onDataUpdated) onDataUpdated();
  };

  const waterCount = patient.waterGlassesToday ?? patient.water_glasses ?? 0;
  const waterGoal = patient.waterGoal ?? patient.water_goal ?? 8;
  const reminders = getStoredReminders();
  const streak = patient.streakDays ?? (patient.isDemo ? 7 : 0);
  const caregiverInitials = patient.caregiverName 
    ? patient.caregiverName.split(' ').map(n => n[0]).join('').slice(0, 2).toUpperCase() 
    : 'CG';

  return (
    <div className="max-w-7xl mx-auto px-4 py-6 pb-28 md:pb-6 space-y-6 animate-fade-in">
      {/* Top Banner: Patient Status & Regional Health Info */}
      <div className="bg-gradient-to-r from-teal-800 via-teal-900 to-slate-900 text-white rounded-3xl p-6 sm:p-7 shadow-xl relative overflow-hidden flex flex-wrap items-center justify-between gap-4">
        <div className="relative z-10">
          <div className="flex items-center gap-2 mb-2">
            <span className="flex items-center gap-1.5 px-3 py-1 rounded-full bg-white/20 text-white text-xs font-bold backdrop-blur-sm">
              <Sun className="w-3.5 h-3.5 text-amber-300" />
              <span>{patient.location}</span>
            </span>
            <button
              onClick={handleGreetingAudio}
              className="p-1.5 rounded-full bg-white/20 hover:bg-white/30 text-white transition-all"
              title="Hear Greeting"
            >
              <Volume2 className="w-3.5 h-3.5" />
            </button>
          </div>

          <h1 className="text-2xl sm:text-3xl font-black text-white tracking-tight">
            {t.greetingMorning || "Good Morning"}, {patient.name} 👋
          </h1>
          <p className="text-teal-100/90 text-xs sm:text-sm mt-1 max-w-xl">
            {patient.condition} • Connected with {patient.caregiverName} {patient.caregiverRelation ? `(${patient.caregiverRelation})` : ""}
          </p>
        </div>

        {/* Cognitive Index Banner Badge */}
        <div className="flex items-center gap-3">
          <div className="bg-white/10 backdrop-blur-md rounded-2xl p-3 border border-white/20 text-center min-w-[120px]">
            <span className="text-[10px] uppercase font-bold text-teal-200 block">
              Cognitive Index
            </span>
            <span className="text-3xl font-black text-amber-300">
              {patient.cognitiveIndex || 84}%
            </span>
            <span className="text-[10px] text-teal-100 font-semibold block mt-0.5">
              Tier: {patient.currentLevel || "Medium"}
            </span>
          </div>

          <button
            onClick={onOpenMMSE}
            className="px-4 py-3 rounded-2xl bg-indigo-600/80 hover:bg-indigo-600 text-white font-extrabold text-xs shadow-md transition-all flex items-center gap-1.5"
            title="Start Standardized Geriatric MMSE Screening"
          >
            <Stethoscope className="w-4 h-4 text-indigo-200" />
            <span>MMSE Test</span>
          </button>

          <button
            onClick={onOpenProfile}
            className="px-4 py-3 rounded-2xl bg-teal-600 hover:bg-teal-500 text-white font-extrabold text-xs shadow-md transition-all flex items-center gap-1.5"
          >
            <User className="w-4 h-4" />
            <span>Profile</span>
          </button>
        </div>
      </div>

      {/* 3-COLUMN BALANCED WIDESCREEN GRID */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        {/* LEFT COLUMN: Vitals, Hydration & Voice AI (Spans 3.5 cols) */}
        <div className="lg:col-span-4 space-y-6">
          {/* Hydration Tracker */}
          <div className="bg-white rounded-3xl p-5 border border-slate-200 shadow-sm">
            <div className="flex items-center justify-between mb-3">
              <div className="flex items-center gap-2.5">
                <div className={`w-10 h-10 rounded-2xl bg-blue-50 border border-blue-200 text-blue-600 flex items-center justify-center ${waterAnimation ? 'scale-125 transition-transform' : ''}`}>
                  <Droplet className="w-5 h-5 fill-blue-500" />
                </div>
                <div>
                  <span className="font-extrabold text-slate-800 text-sm block">
                    {t.hydrationTitle || "Daily Hydration"}
                  </span>
                  <span className="text-xs text-slate-500">
                    Goal: {waterGoal} glasses today
                  </span>
                </div>
              </div>
              <span className="text-xl font-black text-blue-600">
                {waterCount}/{waterGoal}
              </span>
            </div>

            {/* Progress Bar */}
            <div className="w-full bg-slate-100 rounded-full h-3 overflow-hidden mb-3">
              <div 
                className="bg-gradient-to-r from-blue-400 to-blue-600 h-full rounded-full transition-all duration-500"
                style={{ width: `${Math.min(100, (waterCount / waterGoal) * 100)}%` }}
              ></div>
            </div>

            <button
              onClick={handleAddWater}
              className="w-full py-2.5 px-3 rounded-xl bg-blue-50 hover:bg-blue-100 text-blue-700 font-bold text-xs flex items-center justify-center gap-1.5 transition-colors"
            >
              <Droplet className="w-3.5 h-3.5 fill-blue-600" />
              <span>+1 Glass of Fresh Water</span>
            </button>
          </div>

          {/* Daily Mood & Wellness Check-in */}
          <div className="bg-white rounded-3xl p-5 border border-slate-200 shadow-sm">
            <div className="flex items-center justify-between mb-3">
              <span className="font-extrabold text-slate-800 text-sm flex items-center gap-2">
                <Smile className="w-4 h-4 text-amber-500" />
                <span>Daily Mind &amp; Mood State</span>
              </span>
              <span className="text-[10px] font-bold text-teal-700 bg-teal-50 px-2 py-0.5 rounded-full">
                Self-Reported
              </span>
            </div>

            <div className="grid grid-cols-3 gap-2">
              {[
                { label: "Calm & Alert", emoji: "🌿" },
                { label: "Cheerful", emoji: "☀️" },
                { label: "Tired", emoji: "🌙" }
              ].map((m) => (
                <button
                  key={m.label}
                  onClick={() => handleMoodSelect(m.label)}
                  className={`p-2.5 rounded-2xl border text-center transition-all ${
                    selectedMood === m.label
                      ? 'bg-teal-50 border-teal-500 ring-2 ring-teal-400/50 text-teal-900 font-extrabold'
                      : 'bg-slate-50 border-slate-200 text-slate-600 hover:bg-slate-100'
                  }`}
                >
                  <span className="text-xl block mb-0.5">{m.emoji}</span>
                  <span className="text-[11px] block">{m.label}</span>
                </button>
              ))}
            </div>
          </div>

          {/* VOICE ASSISTANT HERO CARD */}
          <div 
            onClick={onOpenVoice}
            className="bg-gradient-to-br from-teal-700 to-emerald-800 text-white rounded-3xl p-6 shadow-md cursor-pointer hover:shadow-lg transition-all group border border-teal-500/30"
          >
            <div className="flex items-center gap-4 mb-3">
              <div className="w-14 h-14 rounded-full bg-white text-teal-700 flex items-center justify-center shadow-lg group-hover:scale-105 transition-transform pulse-assist shrink-0">
                <Mic className="w-7 h-7" />
              </div>
              <div>
                <span className="text-[10px] bg-amber-400 text-slate-950 font-black px-2 py-0.5 rounded-full uppercase tracking-wider">
                  Voice AI
                </span>
                <h3 className="text-lg font-black text-white mt-1">
                  {t.voiceAssistantBtn || "Talk to Saathi"}
                </h3>
              </div>
            </div>
            <p className="text-xs text-teal-100 leading-relaxed mb-3">
              {t.voiceAssistantHelp || "Ask anything in Assamese, Manipuri, Khasi, Hindi, or English."}
            </p>
            <button className="w-full py-2.5 rounded-xl bg-white text-teal-800 font-extrabold text-xs shadow-sm hover:bg-teal-50 transition-all text-center">
              Tap to Speak with Saathi
            </button>
          </div>
        </div>

        {/* CENTER COLUMN: 3 COGNITIVE GAMES (Spans 5 cols) */}
        <div className="lg:col-span-5 space-y-4">
          <div className="flex items-center justify-between mb-1">
            <div>
              <h2 className="font-extrabold text-base text-slate-800 flex items-center gap-2">
                <Brain className="w-5 h-5 text-teal-600" />
                <span>{t.todayActivities || "Today's Cognitive Therapy Deck"}</span>
              </h2>
              <p className="text-xs text-slate-500">
                AI adapts each exercise to individual memory and reaction latency
              </p>
            </div>
            <span className="text-xs font-bold text-teal-700 bg-teal-50 px-2.5 py-1 rounded-full border border-teal-200">
              4 Clinical Games Active
            </span>
          </div>

          {/* GAME 1: CULTURAL MEMORY MATCH */}
          <div 
            onClick={() => onStartGame('game-memory')}
            className="bg-white rounded-3xl p-5 border-2 border-teal-200 hover:border-teal-500 shadow-sm hover:shadow-md transition-all cursor-pointer group"
          >
            <div className="flex items-start justify-between gap-3 mb-2">
              <div className="flex items-center gap-3">
                <div className="w-12 h-12 rounded-2xl bg-teal-50 border border-teal-200 text-2xl flex items-center justify-center group-hover:scale-105 transition-transform">
                  🦏
                </div>
                <div>
                  <div className="flex items-center gap-2">
                    <h3 className="font-extrabold text-slate-800 text-base group-hover:text-teal-700 transition-colors">
                      {t.memoryGameTitle || "Cultural Memory Match"}
                    </h3>
                    <span className="text-[10px] bg-teal-100 text-teal-800 font-bold px-2 py-0.5 rounded-full">
                      Tier: {patient.currentLevel}
                    </span>
                  </div>
                  <span className="text-[11px] font-semibold text-teal-600">
                    Faculty: Visual Recall &amp; Pattern Retention
                  </span>
                </div>
              </div>
              <button className="p-2.5 rounded-xl bg-teal-600 text-white font-bold text-xs group-hover:bg-teal-700 transition-colors shrink-0">
                <Play className="w-3.5 h-3.5 fill-white" />
              </button>
            </div>
            <p className="text-xs text-slate-600 leading-relaxed">
              {t.memoryGameDesc || "Match sacred North Eastern motifs like the Kaziranga rhino, Assam tea, and Bihu Dhol."}
            </p>
          </div>

          {/* GAME 2: CULTURAL SOUND & OBJECT DETECTIVE */}
          <div 
            onClick={() => onStartGame('game-detective')}
            className="bg-white rounded-3xl p-5 border-2 border-amber-200 hover:border-amber-500 shadow-sm hover:shadow-md transition-all cursor-pointer group"
          >
            <div className="flex items-start justify-between gap-3 mb-2">
              <div className="flex items-center gap-3">
                <div className="w-12 h-12 rounded-2xl bg-amber-50 border border-amber-200 text-2xl flex items-center justify-center group-hover:scale-105 transition-transform">
                  🔔
                </div>
                <div>
                  <div className="flex items-center gap-2">
                    <h3 className="font-extrabold text-slate-800 text-base group-hover:text-amber-700 transition-colors">
                      {t.detectiveGameTitle || "Cultural Sound & Object Detective"}
                    </h3>
                    <span className="text-[10px] bg-amber-100 text-amber-900 font-bold px-2 py-0.5 rounded-full">
                      Semantic AI
                    </span>
                  </div>
                  <span className="text-[11px] font-semibold text-amber-700">
                    Faculty: Semantic Memory &amp; Regional Clues
                  </span>
                </div>
              </div>
              <button className="p-2.5 rounded-xl bg-amber-500 text-slate-950 font-bold text-xs group-hover:bg-amber-600 transition-colors shrink-0">
                <Play className="w-3.5 h-3.5 fill-slate-950" />
              </button>
            </div>
            <p className="text-xs text-slate-600 leading-relaxed">
              {t.detectiveGameDesc || "Identify heritage artifacts, traditional music, and sacred wildlife from auditory and descriptive clues."}
            </p>
          </div>

          {/* GAME 3: SACRED RHYTHM & SEQUENCE */}
          <div 
            onClick={() => onStartGame('game-rhythm')}
            className="bg-white rounded-3xl p-5 border-2 border-purple-200 hover:border-purple-500 shadow-sm hover:shadow-md transition-all cursor-pointer group"
          >
            <div className="flex items-start justify-between gap-3 mb-2">
              <div className="flex items-center gap-3">
                <div className="w-12 h-12 rounded-2xl bg-purple-50 border border-purple-200 text-2xl flex items-center justify-center group-hover:scale-105 transition-transform">
                  🥁
                </div>
                <div>
                  <div className="flex items-center gap-2">
                    <h3 className="font-extrabold text-slate-800 text-base group-hover:text-purple-700 transition-colors">
                      {t.rhythmGameTitle || "Sacred Rhythm & Sequence"}
                    </h3>
                    <span className="text-[10px] bg-purple-100 text-purple-900 font-bold px-2 py-0.5 rounded-full">
                      Working Memory
                    </span>
                  </div>
                  <span className="text-[11px] font-semibold text-purple-700">
                    Faculty: Sequential Attention &amp; Rhythm
                  </span>
                </div>
              </div>
              <button className="p-2.5 rounded-xl bg-purple-600 text-white font-bold text-xs group-hover:bg-purple-700 transition-colors shrink-0">
                <Play className="w-3.5 h-3.5 fill-white" />
              </button>
            </div>
            <p className="text-xs text-slate-600 leading-relaxed">
              {t.rhythmGameDesc || "Listen to sequences of traditional drums and flutes (Dhol, Pung, Tangmuri) and tap the rhythm back."}
            </p>
          </div>

          {/* GAME 4: NER HERITAGE TRAIL & SAFE WAYFINDING */}
          <div 
            onClick={() => onStartGame('game-trail')}
            className="bg-white rounded-3xl p-5 border-2 border-emerald-200 hover:border-emerald-500 shadow-sm hover:shadow-md transition-all cursor-pointer group"
          >
            <div className="flex items-start justify-between gap-3 mb-2">
              <div className="flex items-center gap-3">
                <div className="w-12 h-12 rounded-2xl bg-emerald-50 border border-emerald-200 text-2xl flex items-center justify-center group-hover:scale-105 transition-transform">
                  🧭
                </div>
                <div>
                  <div className="flex items-center gap-2">
                    <h3 className="font-extrabold text-slate-800 text-base group-hover:text-emerald-700 transition-colors">
                      {t.trailGameTitle || "NER Heritage Trail & Wayfinding"}
                    </h3>
                    <span className="text-[10px] bg-emerald-100 text-emerald-800 font-bold px-2 py-0.5 rounded-full">
                      Tier: {patient.currentLevel}
                    </span>
                  </div>
                  <span className="text-[11px] font-semibold text-emerald-700">
                    Faculty: Spatial Orientation &amp; Wandering Prevention
                  </span>
                </div>
              </div>
              <button className="p-2.5 rounded-xl bg-emerald-600 text-white font-bold text-xs group-hover:bg-emerald-700 transition-colors shrink-0">
                <Play className="w-3.5 h-3.5 fill-white" />
              </button>
            </div>
            <p className="text-xs text-slate-600 leading-relaxed">
              {t.trailGameDesc || "Navigate step-by-step through regional Northeast landmarks (Kamakhya, Majuli, Living Root Bridge, Loktak) to train allocentric topographical memory."}
            </p>
          </div>
        </div>

        {/* RIGHT COLUMN: Medication Timeline & Caregiver Contact (Spans 3.5 cols) */}
        <div className="lg:col-span-3 space-y-6">
          {/* Daily Schedule & Medication */}
          <div 
            onClick={onOpenReminders}
            className="bg-white rounded-3xl p-5 border border-slate-200 shadow-sm cursor-pointer hover:border-amber-400 transition-all group"
          >
            <div className="flex items-center justify-between mb-3">
              <span className="font-extrabold text-slate-800 text-sm flex items-center gap-1.5">
                <Bell className="w-4 h-4 text-amber-600" />
                <span>{t.remindersTitle || "Daily Reminders"}</span>
              </span>
              <span className="text-[10px] font-bold bg-amber-50 text-amber-800 px-2 py-0.5 rounded-full">
                {reminders.length > 0 ? `${reminders.length} Active` : "Tap to Add"}
              </span>
            </div>

            <div className="space-y-2.5">
              {reminders.length === 0 ? (
                <div className="p-4 rounded-2xl bg-amber-50/40 border border-dashed border-amber-200 text-center py-5">
                  <Bell className="w-6 h-6 text-amber-400 mx-auto mb-1.5 opacity-60" />
                  <span className="font-extrabold text-slate-700 text-xs block mb-0.5">
                    No Reminders Scheduled
                  </span>
                  <span className="text-[11px] text-amber-700 block">
                    Tap here to schedule medicines or daily tasks
                  </span>
                </div>
              ) : (
                reminders.slice(0, 4).map((rem) => (
                  <div 
                    key={rem.id} 
                    className={`p-2.5 rounded-xl border flex items-center justify-between text-xs transition-colors ${
                      rem.completed 
                        ? 'bg-emerald-50/60 border-emerald-200' 
                        : 'bg-slate-50 border-slate-100 hover:border-amber-200'
                    }`}
                  >
                    <div className="truncate mr-2">
                      <span className={`font-bold block truncate ${rem.completed ? 'text-emerald-900 line-through' : 'text-slate-800'}`}>
                        {rem.time} • {rem.title}
                      </span>
                      <span className="text-[10px] text-slate-400">
                        {rem.category || 'Medication'}{rem.dosage ? ` (${rem.dosage})` : ''}
                      </span>
                    </div>
                    {rem.completed ? (
                      <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0" />
                    ) : (
                      <Clock className="w-4 h-4 text-amber-600 shrink-0" />
                    )}
                  </div>
                ))
              )}
            </div>
          </div>

          {/* Linked Family Caregiver Card */}
          <div className="bg-white rounded-3xl p-5 border border-slate-200 shadow-sm">
            <div className="flex items-center justify-between mb-2">
              <span className="text-[10px] font-extrabold uppercase tracking-wider text-slate-400 block">
                Linked Family Support
              </span>
              <button
                type="button"
                onClick={() => onOpenEditProfile && onOpenEditProfile()}
                className="text-[11px] font-bold text-teal-700 hover:text-teal-900 flex items-center gap-1 hover:underline"
                title="Edit Caregiver & Relationship Status"
              >
                <Edit3 className="w-3 h-3" />
                <span>Edit</span>
              </button>
            </div>

            <div className="flex items-center gap-3 mb-3">
              <div className="w-10 h-10 rounded-2xl bg-teal-50 border border-teal-200 text-teal-700 font-bold flex items-center justify-center text-sm">
                {caregiverInitials}
              </div>
              <div className="truncate">
                <span className="font-black text-slate-800 text-sm block truncate">
                  {patient.caregiverName || "Primary Caregiver"}
                </span>
                <span className="text-[11px] text-teal-700 font-semibold block leading-tight">
                  {patient.caregiverRelation ? `${patient.caregiverRelation} • Connected` : "Family Caregiver • Connected"}
                </span>
              </div>
            </div>

            <a
              href={`tel:${patient.caregiverPhone || "+919876543210"}`}
              onClick={(e) => {
                e.preventDefault();
                alert(`Calling caregiver ${patient.caregiverName || "Caregiver"} at ${patient.caregiverPhone || "+919876543210"}`);
              }}
              className="w-full py-2.5 px-3 rounded-xl bg-slate-100 hover:bg-slate-200 text-slate-800 font-bold text-xs flex items-center justify-center gap-1.5 transition-colors"
            >
              <Phone className="w-3.5 h-3.5 text-teal-600" />
              <span>Call Caregiver ({patient.caregiverPhone || "Emergency Call"})</span>
            </a>
          </div>

          {/* Adherence Streak Badge */}
          <div className="bg-gradient-to-tr from-amber-500/10 to-orange-500/10 border border-amber-200 rounded-3xl p-4 flex items-center gap-3">
            <div className="w-10 h-10 rounded-2xl bg-amber-500 text-white flex items-center justify-center font-black">
              <Flame className="w-5 h-5 fill-white" />
            </div>
            <div>
              <span className="font-extrabold text-xs text-amber-950 block">
                {streak > 0 ? `${streak}-Day Consistency Streak!` : "Day 1 - Ready to Begin!"}
              </span>
              <span className="text-[10px] text-amber-800 font-medium">
                {streak > 0 
                  ? "Neuroplasticity exercise goal achieved daily" 
                  : "Complete your first exercise to start building your streak"}
              </span>
            </div>
          </div>
        </div>
      </div>

      {/* ELDER-FRIENDLY MOBILE FLOATING DOCK (Visible on phone screens) */}
      <div className="md:hidden fixed bottom-0 left-0 right-0 z-40 bg-white/95 backdrop-blur-md border-t border-slate-200 px-3 py-2 shadow-2xl flex items-center justify-around gap-2">
        {/* Quick Water Button */}
        <button
          onClick={handleAddWater}
          className="flex-1 min-h-[50px] py-2 px-1 rounded-2xl bg-blue-50 border border-blue-200 text-blue-700 font-extrabold text-xs flex flex-col items-center justify-center gap-0.5 active:scale-95 transition-all shadow-sm"
          aria-label="Add 1 glass of water"
        >
          <Droplet className="w-5 h-5 fill-blue-600 text-blue-600" />
          <span className="text-[10px] leading-tight font-black">+ Water ({waterCount}/{waterGoal})</span>
        </button>

        {/* Central Hero Voice Button - Extra Large for Shaky Hands / Presbyopia */}
        <button
          onClick={onOpenVoice}
          className="w-16 h-16 -mt-5 rounded-full bg-gradient-to-tr from-teal-600 to-emerald-600 text-white font-black flex flex-col items-center justify-center shadow-xl ring-4 ring-white active:scale-95 transition-all pulse-assist shrink-0"
          aria-label="Talk with Saathi Voice Assistant"
        >
          <Mic className="w-7 h-7" />
          <span className="text-[9px] font-black uppercase tracking-wider -mt-0.5">Saathi</span>
        </button>

        {/* Quick Reminders Button */}
        <button
          onClick={onOpenReminders}
          className="flex-1 min-h-[50px] py-2 px-1 rounded-2xl bg-amber-50 border border-amber-200 text-amber-900 font-extrabold text-xs flex flex-col items-center justify-center gap-0.5 active:scale-95 transition-all shadow-sm"
          aria-label="Open Reminders"
        >
          <Bell className="w-5 h-5 text-amber-600" />
          <span className="text-[10px] leading-tight font-black">Reminders ({reminders.length})</span>
        </button>
      </div>
    </div>
  );
}
