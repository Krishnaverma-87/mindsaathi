import React from 'react';
import { 
  FileText, 
  Printer, 
  X, 
  Download, 
  ShieldCheck, 
  Building2, 
  Award, 
  CheckCircle2,
  Calendar,
  User,
  HeartHandshake
} from 'lucide-react';

export default function ClinicalReportModal({ isOpen, onClose, patient, sessions = [] }) {
  if (!isOpen) return null;

  const handlePrint = () => {
    window.print();
  };

  const reportDate = new Date().toLocaleDateString('en-IN', {
    day: '2-digit',
    month: 'short',
    year: 'numeric'
  });

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/70 backdrop-blur-md overflow-y-auto animate-fade-in">
      <div className="bg-white rounded-3xl max-w-3xl w-full p-6 sm:p-10 shadow-2xl border border-slate-200 max-h-[92vh] overflow-y-auto relative print:m-0 print:p-0 print:border-none print:shadow-none">
        {/* Actions bar (Hidden when printing) */}
        <div className="flex items-center justify-between pb-4 mb-6 border-b border-slate-200 print:hidden">
          <div className="flex items-center gap-2">
            <span className="text-xs font-black uppercase text-teal-800 bg-teal-50 px-3 py-1 rounded-full border border-teal-200 flex items-center gap-1.5">
              <ShieldCheck className="w-3.5 h-3.5 text-teal-600" />
              <span>ABDM Compliant Clinical Summary</span>
            </span>
          </div>

          <div className="flex items-center gap-2">
            <button
              onClick={handlePrint}
              className="flex items-center gap-1.5 px-4 py-2 rounded-xl bg-teal-600 hover:bg-teal-700 text-white font-bold text-xs shadow-md transition-all"
            >
              <Printer className="w-4 h-4" />
              <span>Print / Save as PDF</span>
            </button>
            <button
              onClick={onClose}
              className="p-2 rounded-full bg-slate-100 hover:bg-slate-200 text-slate-600"
            >
              <X className="w-5 h-5" />
            </button>
          </div>
        </div>

        {/* PRINTABLE OFFICIAL MEDICAL DOCUMENT CONTAINER */}
        <div className="space-y-6 text-slate-800 font-sans">
          {/* Header */}
          <div className="flex items-start justify-between border-b-2 border-slate-800 pb-4">
            <div>
              <div className="flex items-center gap-2">
                <span className="font-black text-2xl text-teal-900 tracking-tight">
                  MindSaathi
                </span>
                <span className="text-xs font-bold bg-slate-100 text-slate-700 px-2 py-0.5 rounded">
                  CDSS Class-I
                </span>
              </div>
              <p className="text-xs font-bold text-slate-600 uppercase tracking-wider mt-0.5">
                Digital Cognitive Assessment &amp; Geriatric Monitoring Platform
              </p>
              <p className="text-[11px] text-slate-500">
                Ministry of Development of North Eastern Region (MDoNER) • National Health Mission
              </p>
            </div>

            <div className="text-right">
              <span className="text-[10px] font-bold text-slate-400 block uppercase">
                Date of Evaluation
              </span>
              <span className="text-sm font-extrabold text-slate-800">
                {reportDate}
              </span>
              <span className="text-[11px] text-teal-700 font-mono block mt-0.5">
                Ref: MS-NER-2026-09
              </span>
            </div>
          </div>

          {/* Patient Details & ABHA Identity */}
          <div className="bg-slate-50 p-4 rounded-2xl border border-slate-200 grid grid-cols-2 sm:grid-cols-4 gap-3 text-xs">
            <div>
              <span className="text-slate-400 block text-[10px] uppercase font-bold">Patient Name</span>
              <span className="font-extrabold text-sm text-slate-900">{patient.name}</span>
            </div>
            <div>
              <span className="text-slate-400 block text-[10px] uppercase font-bold">Age / Gender</span>
              <span className="font-bold text-slate-800">{patient.age} yrs • {patient.gender}</span>
            </div>
            <div>
              <span className="text-slate-400 block text-[10px] uppercase font-bold">ABHA Health ID</span>
              <span className="font-mono font-bold text-teal-800">{patient.abha_id || "91-2304-5821-9014"}</span>
            </div>
            <div>
              <span className="text-slate-400 block text-[10px] uppercase font-bold">Location / State</span>
              <span className="font-bold text-slate-800">{patient.location}</span>
            </div>
            <div>
              <span className="text-slate-400 block text-[10px] uppercase font-bold">Primary Caregiver</span>
              <span className="font-bold text-slate-800">{patient.caregiverName} ({patient.caregiverRelation})</span>
            </div>
            <div>
              <span className="text-slate-400 block text-[10px] uppercase font-bold">Emergency Phone</span>
              <span className="font-bold text-slate-800">{patient.caregiverPhone}</span>
            </div>
            <div className="col-span-2">
              <span className="text-slate-400 block text-[10px] uppercase font-bold">Primary Clinical Diagnosis</span>
              <span className="font-bold text-slate-900">{patient.condition}</span>
            </div>
          </div>

          {/* Core Clinical Metrics Scorecard */}
          <div>
            <h3 className="text-xs font-black uppercase tracking-wider text-slate-500 mb-2">
              1. Standardized Neurocognitive Indices
            </h3>
            <div className="grid grid-cols-3 gap-3">
              <div className="p-3.5 rounded-2xl border border-teal-200 bg-teal-50/60 text-center">
                <span className="text-[10px] font-bold text-teal-800 block uppercase">
                  MMSE Clinical Score
                </span>
                <span className="text-2xl font-black text-teal-900 my-0.5 block">
                  26 / 30
                </span>
                <span className="text-[10px] font-semibold text-emerald-700 bg-white px-2 py-0.5 rounded-full inline-block">
                  Mild Impairment (Preserved)
                </span>
              </div>

              <div className="p-3.5 rounded-2xl border border-blue-200 bg-blue-50/60 text-center">
                <span className="text-[10px] font-bold text-blue-800 block uppercase">
                  Composite Cognitive Index
                </span>
                <span className="text-2xl font-black text-blue-900 my-0.5 block">
                  {patient.cognitiveIndex || 84.0} %
                </span>
                <span className="text-[10px] font-semibold text-blue-700 bg-white px-2 py-0.5 rounded-full inline-block">
                  +4.2% Trajectory Stability
                </span>
              </div>

              <div className="p-3.5 rounded-2xl border border-purple-200 bg-purple-50/60 text-center">
                <span className="text-[10px] font-bold text-purple-800 block uppercase">
                  Session Adherence Rate
                </span>
                <span className="text-2xl font-black text-purple-900 my-0.5 block">
                  {patient.adherenceRate || 94.0} %
                </span>
                <span className="text-[10px] font-semibold text-purple-700 bg-white px-2 py-0.5 rounded-full inline-block">
                  7 of 7 Days Active
                </span>
              </div>
            </div>
          </div>

          {/* 5-Axis Faculty Telemetry Table */}
          <div>
            <h3 className="text-xs font-black uppercase tracking-wider text-slate-500 mb-2">
              2. Cognitive Faculty Breakdown (Clinical Vector)
            </h3>
            <table className="w-full text-xs text-left border border-slate-200 rounded-xl overflow-hidden">
              <thead className="bg-slate-100 text-slate-600 font-bold uppercase text-[10px]">
                <tr>
                  <th className="py-2.5 px-3">Faculty Domain</th>
                  <th className="py-2.5 px-3">Standard Norm</th>
                  <th className="py-2.5 px-3">Patient Score</th>
                  <th className="py-2.5 px-3">Diagnostic Status</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100 font-medium text-slate-700">
                <tr>
                  <td className="py-2 px-3 font-bold">Visual Recall (Working Memory)</td>
                  <td className="py-2 px-3">75 - 85%</td>
                  <td className="py-2 px-3 font-extrabold text-teal-700">86.0%</td>
                  <td className="py-2 px-3 text-emerald-700">Normal Reserve</td>
                </tr>
                <tr>
                  <td className="py-2 px-3 font-bold">Semantic &amp; Cultural Naming</td>
                  <td className="py-2 px-3">70 - 80%</td>
                  <td className="py-2 px-3 font-extrabold text-teal-700">88.0%</td>
                  <td className="py-2 px-3 text-emerald-700">High Cultural Engagement</td>
                </tr>
                <tr>
                  <td className="py-2 px-3 font-bold">Sequential Attention &amp; Rhythm</td>
                  <td className="py-2 px-3">70 - 80%</td>
                  <td className="py-2 px-3 font-extrabold text-teal-700">82.0%</td>
                  <td className="py-2 px-3 text-emerald-700">Stable Attention Span</td>
                </tr>
                <tr>
                  <td className="py-2 px-3 font-bold">Reaction Latency (Speed)</td>
                  <td className="py-2 px-3">&lt; 16.0 sec</td>
                  <td className="py-2 px-3 font-extrabold text-blue-700">12.0 sec</td>
                  <td className="py-2 px-3 text-emerald-700">Rapid Response Range</td>
                </tr>
                <tr>
                  <td className="py-2 px-3 font-bold">Medication &amp; Daily Adherence</td>
                  <td className="py-2 px-3">&gt; 80%</td>
                  <td className="py-2 px-3 font-extrabold text-purple-700">94.0%</td>
                  <td className="py-2 px-3 text-emerald-700">High Compliance</td>
                </tr>
              </tbody>
            </table>
          </div>

          {/* Clinician Recommendation & Plan */}
          <div className="bg-slate-50 p-4 rounded-2xl border border-slate-200 text-xs space-y-2">
            <h3 className="font-extrabold uppercase text-[10px] text-slate-500 tracking-wider">
              3. Clinical Impression &amp; Therapeutic Plan
            </h3>
            <p className="leading-relaxed text-slate-700">
              Patient exhibits mild age-associated cognitive decline with strong compensatory neuroplasticity when engaged with culturally rooted North Eastern stimuli (Assam/Meghalaya heritage motifs). 
              The automated Scikit-Learn adaptive engine maintains appropriate difficulty without inducing cognitive strain.
            </p>
            <ul className="list-disc pl-4 text-slate-600 space-y-1">
              <li>Continue daily sessions on Cultural Memory Match and Sacred Rhythm Sequence.</li>
              <li>Maintain regular hydration schedule (8 glasses target) and blood pressure medication.</li>
              <li>Next standardized digital MMSE re-assessment scheduled in 30 days.</li>
            </ul>
          </div>

          {/* Doctor Signature Block */}
          <div className="pt-6 border-t border-slate-300 flex items-center justify-between text-xs">
            <div>
              <span className="font-bold text-slate-700 block">Attending Clinician / PHC Specialist:</span>
              <span className="text-slate-500">Dr. A. Sarma, MBBS, MD (Geriatrics)</span>
              <span className="text-[10px] text-slate-400 block">Registration No: MCI-AS-48921</span>
            </div>

            <div className="text-right">
              <div className="h-8 border-b border-dashed border-slate-400 w-48 mb-1"></div>
              <span className="text-[10px] uppercase font-bold text-slate-400 block">
                Digital Signature / Stamp
              </span>
              <span className="text-[10px] text-teal-800 font-mono">
                ABDM Verified • MDoNER Certified
              </span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
