import React, { useState } from 'react';
import { 
  TrendingUp, 
  Brain, 
  AlertTriangle, 
  CheckCircle2, 
  Clock, 
  Calendar, 
  Plus, 
  UserCheck, 
  Phone, 
  MapPin, 
  Award,
  Sparkles,
  WifiOff,
  Bell,
  Activity,
  Droplet,
  FileText,
  Stethoscope,
  Trash2,
  Pill,
  X,
  User,
  Edit3
} from 'lucide-react';
import CognitiveRadarChart from './CognitiveRadarChart';
import { 
  getStoredSessions, 
  getStoredAlerts, 
  getStoredPatient, 
  addNewReminder,
  getStoredReminders,
  deleteReminder
} from '../../services/storageService';

export default function CaregiverDashboard({ t, onDataUpdated, onInspectAI, onOpenReport, onOpenMMSE, onOpenEditProfile }) {
  const patient = getStoredPatient();
  const sessions = getStoredSessions();
  const [alerts, setAlerts] = useState(getStoredAlerts());
  const [reminders, setReminders] = useState(getStoredReminders());
  const [showAddReminder, setShowAddReminder] = useState(false);
  const [newTitle, setNewTitle] = useState('');
  const [newTime, setNewTime] = useState('07:00 PM');
  const [newCategory, setNewCategory] = useState('medication');
  const [newDosage, setNewDosage] = useState('');

  // 7-day trend data from sessions (last 7)
  const recent7Sessions = [...sessions].reverse().slice(-7);
  const trendScores = recent7Sessions.map(s => s.cognitiveScore || 80);

  // SVG Area Chart calculations
  const chartWidth = 500;
  const chartHeight = 180;
  const padding = 30;

  const getChartCoordinates = () => {
    if (trendScores.length === 0) return [];
    const minVal = 50;
    const maxVal = 100;
    const stepX = (chartWidth - padding * 2) / (trendScores.length - 1 || 1);

    return trendScores.map((val, idx) => {
      const x = padding + idx * stepX;
      const y = chartHeight - padding - ((val - minVal) / (maxVal - minVal)) * (chartHeight - padding * 2);
      return { x, y, val, label: recent7Sessions[idx]?.date || `Day ${idx + 1}` };
    });
  };

  const chartCoords = getChartCoordinates();
  const linePath = chartCoords.map((pt, i) => `${i === 0 ? 'M' : 'L'} ${pt.x},${pt.y}`).join(' ');
  const areaPath = chartCoords.length > 0
    ? `${linePath} L ${chartCoords[chartCoords.length - 1].x},${chartHeight - padding} L ${chartCoords[0].x},${chartHeight - padding} Z`
    : '';

  const handleCreateReminder = (e) => {
    e.preventDefault();
    if (!newTitle) return;

    const updated = addNewReminder({
      title: newTitle,
      time: newTime || "08:00 AM",
      category: newCategory || "medication",
      dosage: newDosage || "As prescribed",
      audioText: `Time for ${newTitle}.`
    });

    setReminders(updated);
    setNewTitle('');
    setNewDosage('');
    setShowAddReminder(false);
    if (onDataUpdated) onDataUpdated();
  };

  const handleDeleteReminder = (id) => {
    const updated = deleteReminder(id);
    setReminders(updated);
    if (onDataUpdated) onDataUpdated();
  };

  const isFresh = (patient.cognitiveIndex ?? patient.cognitive_index ?? 0) === 0;
  const faculties = isFresh ? {
    memory: 0,
    attention: 0,
    visualRecall: 0,
    speed: 0,
    consistency: 0
  } : {
    memory: 88,
    attention: 82,
    visualRecall: 86,
    speed: 79,
    consistency: 92
  };

  return (
    <div className="max-w-6xl mx-auto px-4 py-6 md:py-8 animate-fade-in space-y-6">
      {/* Caregiver Portal Identity Banner */}
      <div className="bg-gradient-to-r from-teal-900 via-emerald-950 to-slate-900 text-white rounded-3xl p-5 shadow-lg border border-teal-500/20 flex flex-wrap items-center justify-between gap-4">
        <div className="flex items-center gap-3.5">
          <div className="w-12 h-12 rounded-2xl bg-teal-500/20 border border-teal-400/30 text-teal-300 flex items-center justify-center font-black text-base shadow-sm">
            {(patient.caregiverName || "Caregiver").split(' ').map(n => n[0]).join('').slice(0, 2).toUpperCase()}
          </div>
          <div>
            <div className="flex items-center gap-2">
              <span className="text-[10px] uppercase font-black tracking-widest text-emerald-300 bg-emerald-950/90 px-2.5 py-0.5 rounded-full border border-emerald-500/40">
                Caregiver Monitoring Console
              </span>
              <span className="text-xs text-teal-200/90">
                • {patient.caregiverRelation || "Family Caregiver"}
              </span>
            </div>
            <h2 className="text-lg sm:text-xl font-black text-white mt-1">
              Caregiver: {patient.caregiverName || "Registered Caregiver"}
            </h2>
          </div>
        </div>

        <div className="flex items-center gap-3">
          <div className="flex items-center gap-2.5 bg-white/10 backdrop-blur-md px-4 py-2 rounded-2xl border border-white/15">
            <User className="w-4 h-4 text-amber-300" />
            <div className="text-left">
              <span className="text-[10px] uppercase tracking-wider text-teal-200 block font-bold">
                Monitored Patient
              </span>
              <span className="text-sm font-black text-amber-300 block">
                {patient.name} ({patient.age || 72}y)
              </span>
            </div>
          </div>

          <button
            type="button"
            onClick={() => onOpenEditProfile && onOpenEditProfile()}
            className="px-3 py-2 rounded-xl bg-teal-500/20 hover:bg-teal-500/30 text-white font-bold text-xs border border-teal-400/30 flex items-center gap-1.5 transition"
            title="Edit Caregiver & Patient details"
          >
            <Edit3 className="w-3.5 h-3.5 text-amber-300" />
            <span>Edit</span>
          </button>
        </div>
      </div>

      {/* Patient Header Card */}
      <div className="bg-white rounded-3xl p-6 border border-slate-200 shadow-sm flex flex-wrap items-center justify-between gap-4">
        <div className="flex items-center gap-4">
          <div className="w-16 h-16 rounded-2xl bg-gradient-to-tr from-teal-600 to-emerald-500 text-white flex items-center justify-center font-black text-2xl shadow-md">
            {(patient.name || "Patient").split(' ').map(n => n[0]).join('').slice(0, 2).toUpperCase()}
          </div>
          <div>
            <div className="flex items-center gap-2">
              <span className="text-[10px] font-black uppercase text-teal-700 bg-teal-50 px-2 py-0.5 rounded-md border border-teal-200">
                Patient Under Care
              </span>
              <h1 className="text-2xl font-extrabold text-slate-800">
                {patient.name}
              </h1>
              <span className="bg-teal-100 text-teal-800 text-xs font-bold px-2.5 py-0.5 rounded-full">
                {patient.condition}
              </span>
            </div>
            <div className="flex flex-wrap items-center gap-3 text-xs text-slate-500 mt-1 font-medium">
              <span className="flex items-center gap-1">
                <MapPin className="w-3.5 h-3.5 text-teal-600" />
                {patient.location}
              </span>
              <span>•</span>
              <span className="flex items-center gap-1">
                <UserCheck className="w-3.5 h-3.5 text-slate-400" />
                Caregiver: {patient.caregiverName}
              </span>
              <span>•</span>
              <span className="flex items-center gap-1">
                <Phone className="w-3.5 h-3.5 text-slate-400" />
                {patient.caregiverPhone}
              </span>
            </div>
          </div>
        </div>

        <div className="flex flex-wrap items-center gap-2">
          <button
            onClick={() => onOpenReport && onOpenReport()}
            className="flex items-center gap-1.5 px-3.5 py-2.5 rounded-xl bg-slate-100 hover:bg-slate-200 text-slate-800 border border-slate-200 text-xs font-bold shadow-sm transition-all"
            title="Download Doctor-Ready ABDM Assessment Report"
          >
            <FileText className="w-4 h-4 text-teal-700" />
            <span>Clinical Report (PDF)</span>
          </button>

          <button
            onClick={() => onOpenMMSE && onOpenMMSE()}
            className="flex items-center gap-1.5 px-3.5 py-2.5 rounded-xl bg-blue-50 hover:bg-blue-100 text-blue-900 border border-blue-200 text-xs font-bold shadow-sm transition-all"
            title="Start Standardized Mini-Mental State Examination"
          >
            <Stethoscope className="w-4 h-4 text-blue-600" />
            <span>MMSE Test (0-30)</span>
          </button>

          <button
            onClick={() => onInspectAI && onInspectAI()}
            className="flex items-center gap-1.5 px-3.5 py-2.5 rounded-xl bg-purple-50 hover:bg-purple-100 text-purple-900 border border-purple-200 text-xs font-bold shadow-sm transition-all"
            title="Inspect CDSS Adaptive Neural Decision Boundaries"
          >
            <Sparkles className="w-4 h-4 text-purple-600" />
            <span>Clinical AI Diagnostics</span>
          </button>

          <button
            onClick={() => setShowAddReminder(true)}
            className="flex items-center gap-1.5 px-4 py-2.5 rounded-xl bg-teal-600 hover:bg-teal-700 text-white text-xs font-bold shadow-sm transition-all"
          >
            <Plus className="w-4 h-4" />
            <span>{t.addReminder || "Add Remote Reminder"}</span>
          </button>
        </div>
      </div>

      {/* 4 KPI Cards */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        <div className="bg-white p-5 rounded-2xl border border-slate-200 shadow-sm">
          <div className="flex items-center justify-between text-xs font-bold text-slate-500 mb-2">
            <span>Cognitive Index</span>
            <Brain className="w-4 h-4 text-teal-600" />
          </div>
          <div className="flex items-baseline gap-2">
            <span className="text-3xl font-black text-slate-800">
              {patient.cognitiveIndex ?? patient.cognitive_index ?? 0}%
            </span>
            {(patient.cognitiveIndex ?? patient.cognitive_index ?? 0) > 0 ? (
              <span className="text-xs font-bold text-emerald-600 flex items-center">
                <TrendingUp className="w-3 h-3 mr-0.5" /> +4.2% wk
              </span>
            ) : (
              <span className="text-[10px] font-bold text-slate-500 bg-slate-100 px-2 py-0.5 rounded-full">
                Baseline Pending
              </span>
            )}
          </div>
          <span className="text-[11px] text-slate-400 block mt-1">
            Current Tier: <strong className="text-teal-700">{patient.currentLevel || "Evaluating"}</strong>
          </span>
        </div>

        <div className="bg-white p-5 rounded-2xl border border-slate-200 shadow-sm">
          <div className="flex items-center justify-between text-xs font-bold text-slate-500 mb-2">
            <span>Activity Adherence</span>
            <Activity className="w-4 h-4 text-blue-600" />
          </div>
          <div className="flex items-baseline gap-2">
            <span className="text-3xl font-black text-slate-800">
              {patient.adherenceRate ?? patient.adherence_rate ?? 0}%
            </span>
            <span className="text-xs font-bold text-slate-500">
              {(patient.adherenceRate ?? patient.adherence_rate ?? 0) > 0 ? "Active" : "Initial"}
            </span>
          </div>
          <span className="text-[11px] text-slate-400 block mt-1">
            {sessions.length > 0 ? `${sessions.length} sessions completed` : "0 of 4 daily games played"}
          </span>
        </div>

        <div className="bg-white p-5 rounded-2xl border border-slate-200 shadow-sm">
          <div className="flex items-center justify-between text-xs font-bold text-slate-500 mb-2">
            <span>Daily Hydration</span>
            <Droplet className="w-4 h-4 text-sky-600" />
          </div>
          <div className="flex items-baseline gap-2">
            <span className="text-3xl font-black text-slate-800">
              {patient.waterGlassesToday ?? patient.water_glasses ?? 0}/{patient.waterGoal ?? patient.water_goal ?? 8}
            </span>
            <span className="text-xs font-bold text-slate-500">Glasses</span>
          </div>
          <span className="text-[11px] text-slate-400 block mt-1">
            {(patient.waterGlassesToday ?? patient.water_glasses ?? 0) > 0 ? "Hydration logged today" : "No water logged today"}
          </span>
        </div>

        <div className="bg-white p-5 rounded-2xl border border-slate-200 shadow-sm">
          <div className="flex items-center justify-between text-xs font-bold text-slate-500 mb-2">
            <span>Active Alerts</span>
            <Bell className="w-4 h-4 text-amber-500" />
          </div>
          <div className="flex items-baseline gap-2">
            <span className={`text-3xl font-black ${alerts.length > 0 ? 'text-amber-600' : 'text-slate-800'}`}>
              {alerts.length}
            </span>
            <span className={`text-xs font-bold px-1.5 py-0.5 rounded ${
              alerts.length > 0 ? 'text-amber-700 bg-amber-100' : 'text-emerald-700 bg-emerald-50'
            }`}>
              {alerts.length > 0 ? "Needs Notice" : "All Clear"}
            </span>
          </div>
          <span className="text-[11px] text-slate-400 block mt-1">
            {alerts.length > 0 ? `${alerts.length} observation(s) logged` : "No urgent issues reported"}
          </span>
        </div>
      </div>

      {/* Charts Section: 7-Day Trend & 5-Faculty Radar */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        {/* 7-Day Trend Chart (Spans 7 cols) */}
        <div className="lg:col-span-7 bg-white p-6 rounded-3xl border border-slate-200 shadow-sm">
          <div className="flex items-center justify-between mb-4">
            <div>
              <h2 className="text-lg font-extrabold text-slate-800">
                {t.cognitiveTrends || "7-Day Cognitive Performance Trend"}
              </h2>
              <p className="text-xs text-slate-500">
                Based on adaptive recall accuracy and reaction response latency
              </p>
            </div>
            <span className="text-xs font-bold bg-teal-50 text-teal-700 border border-teal-200 px-2.5 py-1 rounded-full">
              {sessions.length > 0 ? "Stable Neuro-Response" : "Baseline Assessment Pending"}
            </span>
          </div>

          {sessions.length === 0 ? (
            <div className="h-48 flex flex-col items-center justify-center text-center p-4 bg-slate-50/80 rounded-2xl border border-dashed border-slate-200">
              <Brain className="w-8 h-8 text-teal-600/50 mb-2 animate-pulse" />
              <span className="font-bold text-xs text-slate-700">No Assessment Sessions Recorded</span>
              <span className="text-[11px] text-slate-400 max-w-xs mt-0.5">
                The 7-day cognitive performance trendline will plot here once the patient plays therapy games.
              </span>
            </div>
          ) : (
            <div className="w-full overflow-x-auto">
              <svg viewBox={`0 0 ${chartWidth} ${chartHeight}`} className="w-full h-48 select-none">
              <defs>
                <linearGradient id="trendGradient" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="0%" stopColor="#0D9488" stopOpacity="0.3" />
                  <stop offset="100%" stopColor="#0D9488" stopOpacity="0.0" />
                </linearGradient>
              </defs>

              {/* Grid Lines */}
              {[60, 80, 100].map((val) => {
                const y = chartHeight - padding - ((val - 50) / 50) * (chartHeight - padding * 2);
                return (
                  <g key={val}>
                    <line
                      x1={padding}
                      y1={y}
                      x2={chartWidth - padding}
                      y2={y}
                      stroke="#F1F5F9"
                      strokeWidth="1"
                    />
                    <text
                      x={padding - 8}
                      y={y + 3}
                      textAnchor="end"
                      className="text-[9px] fill-slate-400 font-bold"
                    >
                      {val}%
                    </text>
                  </g>
                );
              })}

              {/* Filled Area */}
              {areaPath && (
                <path d={areaPath} fill="url(#trendGradient)" />
              )}

              {/* Line */}
              {linePath && (
                <path
                  d={linePath}
                  fill="none"
                  stroke="#0D9488"
                  strokeWidth="3"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
              )}

              {/* Points */}
              {chartCoords.map((pt, i) => (
                <g key={i}>
                  <circle
                    cx={pt.x}
                    cy={pt.y}
                    r="4.5"
                    fill="#0D9488"
                    stroke="#FFFFFF"
                    strokeWidth="2"
                    className="hover:scale-150 transition-transform cursor-pointer"
                  />
                  <text
                    x={pt.x}
                    y={chartHeight - 10}
                    textAnchor="middle"
                    className="text-[9px] fill-slate-500 font-medium"
                  >
                    {pt.label.split(' ')[0]}
                  </text>
                </g>
              ))}
            </svg>
          </div>
          )}

          <div className="flex items-center justify-between text-xs text-slate-500 pt-2 border-t border-slate-100">
            <span>● Green Line: Daily Cognitive Composite Index</span>
            <span className="font-semibold text-teal-700">Baseline Stability Index: 80%</span>
          </div>
        </div>

        {/* 5-Faculty Radar (Spans 5 cols) */}
        <div className="lg:col-span-5 bg-white p-6 rounded-3xl border border-slate-200 shadow-sm flex flex-col justify-between">
          <div>
            <div className="flex items-center justify-between mb-2">
              <h2 className="text-lg font-extrabold text-slate-800">
                {t.facultiesBreakdown || "Cognitive Faculty Radar"}
              </h2>
              <span className="text-[10px] font-bold bg-slate-100 text-slate-600 px-2 py-0.5 rounded">
                5 Dimensions
              </span>
            </div>
            <p className="text-xs text-slate-500 mb-2">
              Multimodal cognitive assessment across dementia target faculties
            </p>
          </div>

          <div className="py-2">
            <CognitiveRadarChart faculties={faculties} />
          </div>

          <div className="text-[11px] text-slate-500 text-center bg-slate-50 p-2 rounded-xl">
            Strongest faculty: <strong className="text-teal-700">Consistency (92%)</strong> &amp; <strong className="text-teal-700">Memory Recall (88%)</strong>
          </div>
        </div>
      </div>

      {/* Two Column Lower Grid: Recent Sessions & Live Alerts */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        {/* Recent Game Sessions Table (7 cols) */}
        <div className="lg:col-span-7 bg-white p-6 rounded-3xl border border-slate-200 shadow-sm">
          <div className="flex items-center justify-between mb-4">
            <h2 className="text-lg font-extrabold text-slate-800">
              {t.recentSessions || "Recent Game Sessions"}
            </h2>
            <span className="text-xs text-slate-500">Live Auto-Updated</span>
          </div>

          <div className="overflow-x-auto">
            <table className="w-full text-left text-xs">
              <thead>
                <tr className="border-b border-slate-200 text-slate-400 font-bold">
                  <th className="pb-3">Date / Time</th>
                  <th className="pb-3">Activity</th>
                  <th className="pb-3">Difficulty</th>
                  <th className="pb-3">Accuracy</th>
                  <th className="pb-3">Latency</th>
                  <th className="pb-3 text-right">Status</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100 text-slate-700 font-medium">
                {sessions.length === 0 ? (
                  <tr>
                    <td colSpan="6" className="py-8 text-center text-xs text-slate-400">
                      No clinical game sessions recorded yet. Completed therapy sessions will automatically sync here.
                    </td>
                  </tr>
                ) : (
                  sessions.slice(0, 6).map((s, idx) => (
                    <tr key={s.id || idx} className="hover:bg-slate-50/80 transition-colors">
                      <td className="py-3 font-semibold text-slate-800">
                        {s.date} {s.timestamp ? `(${s.timestamp})` : ''}
                      </td>
                      <td className="py-3">{s.activity}</td>
                      <td className="py-3">
                        <span className={`px-2 py-0.5 rounded-full font-bold text-[10px] ${
                          s.level === 'Advanced' ? 'bg-purple-100 text-purple-800' :
                          s.level === 'Medium' ? 'bg-teal-100 text-teal-800' : 'bg-slate-100 text-slate-700'
                        }`}>
                          {s.level}
                        </span>
                      </td>
                      <td className="py-3 font-bold text-teal-700">{s.accuracy}%</td>
                      <td className="py-3">{s.responseTime}s</td>
                      <td className="py-3 text-right">
                        {s.offline ? (
                          <span className="inline-flex items-center gap-1 text-[10px] text-amber-700 font-bold bg-amber-50 px-2 py-0.5 rounded-full border border-amber-200">
                            <WifiOff className="w-3 h-3" /> Queued Offline
                          </span>
                        ) : (
                          <span className="inline-flex items-center gap-1 text-[10px] text-emerald-700 font-bold bg-emerald-50 px-2 py-0.5 rounded-full border border-emerald-200">
                            <CheckCircle2 className="w-3 h-3" /> Synced
                          </span>
                        )}
                      </td>
                    </tr>
                  ))
                )}
              </tbody>
            </table>
          </div>
        </div>

        {/* Live Alerts & Remote Reminders (5 cols) */}
        <div className="lg:col-span-5 space-y-6">
          {/* Alerts Feed */}
          <div className="bg-white p-6 rounded-3xl border border-slate-200 shadow-sm">
            <div className="flex items-center justify-between mb-4">
              <h2 className="text-lg font-extrabold text-slate-800">
                {t.alertsFeed || "Care Alerts & Observations"}
              </h2>
              <span className={`text-xs font-bold px-2 py-0.5 rounded-full ${
                alerts.length > 0 ? 'text-amber-600 bg-amber-50' : 'text-emerald-700 bg-emerald-50'
              }`}>
                {alerts.length > 0 ? "Real-time" : "Clear"}
              </span>
            </div>

            <div className="space-y-3">
              {alerts.length === 0 ? (
                <div className="p-6 text-center text-xs text-slate-400 bg-slate-50/80 rounded-2xl border border-dashed border-slate-200">
                  <CheckCircle2 className="w-7 h-7 text-emerald-500 mx-auto mb-1 opacity-80" />
                  <span className="font-bold text-slate-700 block">All Clear • No Active Alerts</span>
                  <span className="text-[11px] text-slate-400">Clinical observations and emergency notices will appear here.</span>
                </div>
              ) : (
                alerts.slice(0, 4).map((alt) => (
                  <div 
                    key={alt.id}
                    className={`p-3.5 rounded-2xl border text-xs ${
                      alt.type === 'warning' ? 'bg-amber-50/80 border-amber-200 text-amber-950' :
                      alt.type === 'positive' ? 'bg-emerald-50/80 border-emerald-200 text-emerald-950' :
                      'bg-blue-50/80 border-blue-200 text-blue-950'
                    }`}
                  >
                    <div className="flex items-center justify-between font-bold mb-1">
                      <span>{alt.title}</span>
                      <span className="text-[10px] opacity-70">{alt.timestamp}</span>
                    </div>
                    <p className="opacity-90 leading-relaxed">
                      {alt.message}
                    </p>
                  </div>
                ))
              )}
            </div>
          </div>

          {/* Remote Patient Reminders Card */}
          <div className="bg-white p-6 rounded-3xl border border-slate-200 shadow-sm">
            <div className="flex items-center justify-between mb-4">
              <div>
                <h2 className="text-lg font-extrabold text-slate-800">
                  Patient Reminders & Schedule
                </h2>
                <p className="text-xs text-slate-500">
                  Syncs in real-time to {patient.name}'s phone
                </p>
              </div>
              <button
                onClick={() => setShowAddReminder(true)}
                className="px-3 py-1.5 rounded-xl bg-teal-50 hover:bg-teal-100 text-teal-700 font-bold text-xs flex items-center gap-1 transition shadow-sm"
              >
                <Plus className="w-3.5 h-3.5" />
                <span>Add Reminder</span>
              </button>
            </div>

            <div className="space-y-2.5 max-h-60 overflow-y-auto pr-1">
              {reminders.length === 0 ? (
                <div className="p-5 text-center text-xs text-slate-400 bg-slate-50/80 rounded-2xl border border-dashed border-slate-200">
                  <Calendar className="w-7 h-7 text-slate-300 mx-auto mb-1" />
                  <span className="font-bold text-slate-600 block">No Reminders Scheduled</span>
                  <span className="text-[11px] text-slate-400">Click '+ Add Reminder' to schedule medication or routines.</span>
                </div>
              ) : (
                reminders.map((rem) => (
                  <div
                    key={rem.id}
                    className="p-3 rounded-2xl border border-slate-200 bg-white hover:border-teal-300 flex items-center justify-between gap-3 text-xs transition"
                  >
                    <div className="flex items-center gap-2.5 min-w-0">
                      <div className="p-1.5 rounded-lg bg-teal-50 text-teal-700 shrink-0">
                        {rem.category === 'medication' ? <Pill className="w-4 h-4 text-rose-500" /> :
                         rem.category === 'hydration' ? <Droplet className="w-4 h-4 text-blue-500" /> :
                         <Clock className="w-4 h-4 text-amber-500" />}
                      </div>
                      <div className="min-w-0">
                        <span className="font-bold text-slate-800 block truncate">{rem.title}</span>
                        <span className="text-[10px] text-slate-400 flex items-center gap-1">
                          <Clock className="w-3 h-3 text-slate-400" />
                          {rem.time} • {rem.dosage || 'Prescribed'}
                        </span>
                      </div>
                    </div>
                    <button
                      onClick={() => handleDeleteReminder(rem.id)}
                      className="p-1.5 rounded-lg text-slate-300 hover:text-rose-500 hover:bg-rose-50 transition"
                      title="Delete Reminder"
                    >
                      <Trash2 className="w-3.5 h-3.5" />
                    </button>
                  </div>
                ))
              )}
            </div>
          </div>
        </div>
      </div>

      {/* Modal to Add Remote Reminder */}
      {showAddReminder && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/60 backdrop-blur-sm">
          <div className="bg-white rounded-3xl max-w-md w-full p-6 shadow-2xl border border-slate-200">
            <h2 className="text-xl font-extrabold text-slate-800 mb-1">
              Add Patient Reminder
            </h2>
            <p className="text-xs text-slate-500 mb-4">
              This reminder will sync directly to {patient.name || "the patient"}'s elderly dashboard and voice assistant.
            </p>

            <form onSubmit={handleCreateReminder} className="space-y-3 text-xs font-medium text-slate-700">
              <div>
                <label className="block font-bold mb-1">Reminder Title / Medication</label>
                <input
                  type="text"
                  required
                  placeholder="e.g. Evening Blood Pressure Tablet"
                  value={newTitle}
                  onChange={(e) => setNewTitle(e.target.value)}
                  className="w-full p-2.5 rounded-xl border border-slate-300 focus:outline-none focus:border-teal-600"
                />
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block font-bold mb-1">Scheduled Time</label>
                  <input
                    type="text"
                    required
                    placeholder="e.g. 07:30 PM"
                    value={newTime}
                    onChange={(e) => setNewTime(e.target.value)}
                    className="w-full p-2.5 rounded-xl border border-slate-300 focus:outline-none focus:border-teal-600"
                  />
                </div>

                <div>
                  <label className="block font-bold mb-1">Category</label>
                  <select
                    value={newCategory}
                    onChange={(e) => setNewCategory(e.target.value)}
                    className="w-full p-2.5 rounded-xl border border-slate-300 focus:outline-none focus:border-teal-600 bg-white"
                  >
                    <option value="medication">💊 Medicine</option>
                    <option value="hydration">💧 Hydration</option>
                    <option value="routine">🚶 Routine</option>
                  </select>
                </div>
              </div>

              <div>
                <label className="block font-bold mb-1">Dosage / Instructions</label>
                <input
                  type="text"
                  placeholder="e.g. 1 tablet with lukewarm water after dinner"
                  value={newDosage}
                  onChange={(e) => setNewDosage(e.target.value)}
                  className="w-full p-2.5 rounded-xl border border-slate-300 focus:outline-none focus:border-teal-600"
                />
              </div>

              <div className="flex items-center justify-end gap-2 pt-3">
                <button
                  type="button"
                  onClick={() => setShowAddReminder(false)}
                  className="px-4 py-2 rounded-xl bg-slate-100 hover:bg-slate-200 text-slate-700 font-bold"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="px-4 py-2 rounded-xl bg-teal-600 hover:bg-teal-700 text-white font-bold"
                >
                  Save Reminder
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
