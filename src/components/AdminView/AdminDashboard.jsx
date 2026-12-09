import React from 'react';
import { 
  Settings, 
  Server, 
  Database, 
  ShieldCheck, 
  Layers, 
  Activity, 
  Cpu, 
  RefreshCw,
  Sparkles,
  CheckCircle2
} from 'lucide-react';
import { NER_CULTURAL_ITEMS } from '../../services/mockData';

export default function AdminDashboard({ t }) {
  return (
    <div className="max-w-6xl mx-auto px-4 py-6 md:py-8 animate-fade-in space-y-6">
      {/* Admin Title */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-black text-slate-800">
            System Administration &amp; Content Management
          </h1>
          <p className="text-xs text-slate-500 mt-1">
            Platform governance, MDoNER cultural motif bank, and hybrid offline sync telemetry
          </p>
        </div>
        <span className="flex items-center gap-1 text-xs font-bold text-emerald-700 bg-emerald-50 border border-emerald-200 px-3 py-1 rounded-full">
          <Server className="w-3.5 h-3.5" /> All Services Healthy
        </span>
      </div>

      {/* 3 System Health Tiles */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <div className="bg-white p-5 rounded-2xl border border-slate-200 shadow-sm">
          <div className="flex items-center justify-between text-xs font-bold text-slate-500 mb-2">
            <span>FastAPI &amp; AI Engine Status</span>
            <Cpu className="w-4 h-4 text-teal-600" />
          </div>
          <span className="text-2xl font-black text-slate-800">Online (v1.0.0)</span>
          <p className="text-[11px] text-slate-500 mt-1">
            Scikit-learn + Hybrid heuristic rule weighting active
          </p>
        </div>

        <div className="bg-white p-5 rounded-2xl border border-slate-200 shadow-sm">
          <div className="flex items-center justify-between text-xs font-bold text-slate-500 mb-2">
            <span>Offline Edge Sync Queue</span>
            <Database className="w-4 h-4 text-blue-600" />
          </div>
          <span className="text-2xl font-black text-slate-800">IndexedDB / SQLite</span>
          <p className="text-[11px] text-slate-500 mt-1">
            Batched sync latency &lt; 450ms across 8 states
          </p>
        </div>

        <div className="bg-white p-5 rounded-2xl border border-slate-200 shadow-sm">
          <div className="flex items-center justify-between text-xs font-bold text-slate-500 mb-2">
            <span>RBAC Security</span>
            <ShieldCheck className="w-4 h-4 text-emerald-600" />
          </div>
          <span className="text-2xl font-black text-slate-800">Active (4 Roles)</span>
          <p className="text-[11px] text-slate-500 mt-1">
            Elderly, Caregiver, Health Worker, Administrator
          </p>
        </div>
      </div>

      {/* Cultural Motif Content Bank */}
      <div className="bg-white rounded-3xl p-6 border border-slate-200 shadow-sm">
        <div className="flex items-center justify-between mb-4">
          <div>
            <h2 className="text-lg font-extrabold text-slate-800">
              MDoNER Cultural Content Bank
            </h2>
            <p className="text-xs text-slate-500">
              Culturally familiar assets loaded for elderly cognitive exercises
            </p>
          </div>
          <span className="text-xs font-bold bg-amber-50 text-amber-800 px-3 py-1 rounded-full border border-amber-200">
            {NER_CULTURAL_ITEMS.length} Motifs Enrolled
          </span>
        </div>

        <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
          {NER_CULTURAL_ITEMS.map((item) => (
            <div key={item.id} className="p-3 rounded-2xl bg-slate-50 border border-slate-200 text-center">
              <span className="text-3xl block mb-1">{item.emoji}</span>
              <span className="font-extrabold text-xs text-slate-800 block">{item.name}</span>
              <span className="text-[10px] text-slate-500 block">{item.asName} • {item.hiName}</span>
              <span className="text-[9px] text-teal-700 font-bold block mt-1">{item.region}</span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
