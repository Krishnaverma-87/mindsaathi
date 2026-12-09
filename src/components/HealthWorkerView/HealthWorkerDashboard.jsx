import React, { useState } from 'react';
import { 
  Stethoscope, 
  Users, 
  MapPin, 
  Download, 
  Search, 
  Filter, 
  AlertTriangle, 
  CheckCircle2, 
  TrendingUp, 
  TrendingDown, 
  FileText,
  Building2
} from 'lucide-react';
import { REGIONAL_COHORT_PATIENTS } from '../../services/mockData';

export default function HealthWorkerDashboard({ t }) {
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedRisk, setSelectedRisk] = useState('All');
  const [downloadSuccess, setDownloadSuccess] = useState(false);

  const filteredPatients = REGIONAL_COHORT_PATIENTS.filter(p => {
    const matchesSearch = p.name.toLowerCase().includes(searchTerm.toLowerCase()) || 
                          p.location.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesRisk = selectedRisk === 'All' || p.risk === selectedRisk;
    return matchesSearch && matchesRisk;
  });

  const handleExportReport = () => {
    setDownloadSuccess(true);
    setTimeout(() => setDownloadSuccess(false), 3000);
  };

  return (
    <div className="max-w-6xl mx-auto px-4 py-6 md:py-8 animate-fade-in space-y-6">
      {/* Top Banner */}
      <div className="bg-gradient-to-r from-blue-900 to-indigo-900 text-white rounded-3xl p-6 sm:p-7 shadow-lg flex flex-wrap items-center justify-between gap-4">
        <div>
          <div className="flex items-center gap-2 mb-1 text-blue-300 text-xs font-bold uppercase tracking-wider">
            <Building2 className="w-4 h-4" />
            <span>MDoNER Regional Health Cohort Monitoring</span>
          </div>
          <h1 className="text-2xl sm:text-3xl font-black">
            Community Dementia &amp; Cognitive Registry
          </h1>
          <p className="text-blue-100 text-xs sm:text-sm mt-1 max-w-xl">
            Empowering ASHA workers and Primary Health Centers (PHCs) across North Eastern states to monitor cognitive trajectories and early interventions.
          </p>
        </div>

        <button
          onClick={handleExportReport}
          className="flex items-center gap-2 px-4 py-2.5 rounded-xl bg-white text-indigo-950 font-extrabold text-xs shadow-md hover:bg-blue-50 transition-all"
        >
          <Download className="w-4 h-4" />
          <span>{downloadSuccess ? "Report Downloaded (PDF)" : "Export Cohort Summary (PDF)"}</span>
        </button>
      </div>

      {/* Cohort Stats */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
        <div className="bg-white p-4 rounded-2xl border border-slate-200 shadow-sm">
          <span className="text-xs text-slate-500 font-bold block">Enrolled Patients</span>
          <span className="text-2xl font-black text-slate-800">42</span>
          <span className="text-[11px] text-teal-600 block mt-0.5">Across 4 NER Districts</span>
        </div>
        <div className="bg-white p-4 rounded-2xl border border-slate-200 shadow-sm">
          <span className="text-xs text-slate-500 font-bold block">Avg. Recall Adherence</span>
          <span className="text-2xl font-black text-emerald-600">89.4%</span>
          <span className="text-[11px] text-slate-500 block mt-0.5">Daily game completion</span>
        </div>
        <div className="bg-white p-4 rounded-2xl border border-slate-200 shadow-sm">
          <span className="text-xs text-slate-500 font-bold block">Under Cognitive Decline Alert</span>
          <span className="text-2xl font-black text-amber-600">3</span>
          <span className="text-[11px] text-amber-700 block mt-0.5">Prompt home visit advised</span>
        </div>
        <div className="bg-white p-4 rounded-2xl border border-slate-200 shadow-sm">
          <span className="text-xs text-slate-500 font-bold block">Offline Data Sync Rate</span>
          <span className="text-2xl font-black text-blue-600">98.2%</span>
          <span className="text-[11px] text-slate-500 block mt-0.5">Sync on hill-station connect</span>
        </div>
      </div>

      {/* Search & Filter Bar */}
      <div className="bg-white p-4 rounded-2xl border border-slate-200 shadow-sm flex flex-wrap items-center justify-between gap-3">
        <div className="flex items-center gap-2 bg-slate-50 border border-slate-200 rounded-xl px-3 py-1.5 w-full sm:w-72">
          <Search className="w-4 h-4 text-slate-400" />
          <input
            type="text"
            placeholder="Search by patient or state..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="bg-transparent text-xs w-full focus:outline-none text-slate-700 font-medium"
          />
        </div>

        <div className="flex items-center gap-2 text-xs font-semibold text-slate-600">
          <Filter className="w-3.5 h-3.5 text-slate-400" />
          <span>Risk Filter:</span>
          {['All', 'Low', 'Moderate'].map((risk) => (
            <button
              key={risk}
              onClick={() => setSelectedRisk(risk)}
              className={`px-2.5 py-1 rounded-lg text-xs font-bold transition-all ${
                selectedRisk === risk
                  ? 'bg-indigo-600 text-white'
                  : 'bg-slate-100 text-slate-600 hover:bg-slate-200'
              }`}
            >
              {risk}
            </button>
          ))}
        </div>
      </div>

      {/* Cohort Registry Table */}
      <div className="bg-white rounded-3xl border border-slate-200 shadow-sm overflow-hidden">
        <div className="p-4 border-b border-slate-100 flex items-center justify-between">
          <h2 className="font-extrabold text-sm text-slate-800">
            Regional Patient Registry (NER Cohort)
          </h2>
          <span className="text-xs text-slate-500">
            Showing {filteredPatients.length} records
          </span>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full text-left text-xs">
            <thead className="bg-slate-50 border-b border-slate-200 text-slate-500 font-bold uppercase tracking-wider">
              <tr>
                <th className="py-3 px-4">Patient Name &amp; ID</th>
                <th className="py-3 px-4">Age / Location</th>
                <th className="py-3 px-4">Cognitive Trend</th>
                <th className="py-3 px-4">Last Activity</th>
                <th className="py-3 px-4">Risk Category</th>
                <th className="py-3 px-4 text-right">Clinical Action</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100 text-slate-700 font-medium">
              {filteredPatients.map((p) => (
                <tr key={p.id} className="hover:bg-slate-50/60 transition-colors">
                  <td className="py-3.5 px-4">
                    <div className="font-extrabold text-slate-800 text-sm">{p.name}</div>
                    <span className="text-[10px] text-slate-400 font-mono">{p.id}</span>
                  </td>
                  <td className="py-3.5 px-4">
                    <div>{p.age} yrs</div>
                    <span className="text-slate-500 flex items-center gap-1 mt-0.5 text-[11px]">
                      <MapPin className="w-3 h-3 text-slate-400" />
                      {p.location}
                    </span>
                  </td>
                  <td className="py-3.5 px-4">
                    <span className={`inline-flex items-center gap-1 font-bold ${
                      p.trend.includes('+') ? 'text-emerald-600' : 'text-amber-600'
                    }`}>
                      {p.trend.includes('+') ? <TrendingUp className="w-3.5 h-3.5" /> : <TrendingDown className="w-3.5 h-3.5" />}
                      {p.trend}
                    </span>
                  </td>
                  <td className="py-3.5 px-4 text-slate-500">
                    {p.lastActive}
                  </td>
                  <td className="py-3.5 px-4">
                    <span className={`px-2.5 py-1 rounded-full text-[10px] font-bold ${
                      p.risk === 'Low' ? 'bg-emerald-100 text-emerald-800' : 'bg-amber-100 text-amber-800'
                    }`}>
                      {p.risk} Risk
                    </span>
                  </td>
                  <td className="py-3.5 px-4 text-right">
                    <button 
                      onClick={() => alert(`Opening medical notes & consultation history for ${p.name}`)}
                      className="text-xs text-indigo-600 hover:text-indigo-800 font-bold bg-indigo-50 hover:bg-indigo-100 px-3 py-1.5 rounded-lg transition-colors"
                    >
                      View Chart
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
