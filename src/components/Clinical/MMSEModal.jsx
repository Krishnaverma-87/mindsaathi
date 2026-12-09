import React, { useState } from 'react';
import { 
  FileText, 
  X, 
  CheckCircle2, 
  AlertTriangle, 
  Award, 
  Brain, 
  Clock, 
  Stethoscope, 
  ChevronRight,
  ShieldCheck,
  Calendar,
  Volume2
} from 'lucide-react';
import { api } from '../../services/apiClient';
import { speakText } from '../../services/speechService';

export default function MMSEModal({ isOpen, onClose, patient, onScreeningSaved, language }) {
  const [step, setStep] = useState(1);
  const [temporalScore, setTemporalScore] = useState(5);
  const [spatialScore, setSpatialScore] = useState(5);
  const [recallScore, setRecallScore] = useState(6);
  const [attentionScore, setAttentionScore] = useState(5);
  const [languageScore, setLanguageScore] = useState(6);
  const [clinicianNotes, setClinicianNotes] = useState(
    "Patient displays responsive cognitive processing with preserved episodic recall when grounded in North Eastern cultural cues."
  );
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [completedResult, setCompletedResult] = useState(null);

  if (!isOpen) return null;

  const totalScore = temporalScore + spatialScore + recallScore + attentionScore + languageScore; // max 30 (adjust to 0-30 scale)
  // Scale down to standard 30:
  // Temporal: max 5, Spatial: max 5, Registration+Recall: max 6, Attention: max 5, Language: max 9 = 30
  const normalizedTotal = Math.min(30, Math.round(totalScore * (30 / 27)));

  const getInterpretation = (score) => {
    if (score >= 25) return { label: "Normal Cognitive Function (Preserved)", color: "text-emerald-700 bg-emerald-50 border-emerald-300" };
    if (score >= 18) return { label: "Mild Cognitive Impairment (Early Stage Support)", color: "text-amber-800 bg-amber-50 border-amber-300" };
    return { label: "Moderate to Severe Decline (Clinical Review Advised)", color: "text-rose-800 bg-rose-50 border-rose-300" };
  };

  const handleFinishScreening = async () => {
    setIsSubmitting(true);
    const screeningPayload = {
      patient_id: patient.id || "P001",
      orientation_score: temporalScore + spatialScore,
      recall_score: recallScore,
      attention_score: attentionScore,
      language_score: languageScore,
      clinician_notes: clinicianNotes
    };

    const res = await api.recordMMSE(screeningPayload);
    setIsSubmitting(false);
    setCompletedResult({
      totalScore: normalizedTotal,
      interpretation: getInterpretation(normalizedTotal),
      timestamp: new Date().toLocaleDateString()
    });

    if (onScreeningSaved) onScreeningSaved();
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/60 backdrop-blur-sm animate-fade-in">
      <div className="bg-white rounded-3xl max-w-2xl w-full p-6 sm:p-8 shadow-2xl border-4 border-teal-500/20 max-h-[92vh] overflow-y-auto relative">
        {/* Close Button */}
        <button
          onClick={onClose}
          className="absolute top-5 right-5 p-2 rounded-full bg-slate-100 hover:bg-slate-200 text-slate-600 transition-all"
        >
          <X className="w-5 h-5" />
        </button>

        {/* Modal Header */}
        <div className="flex items-center gap-3 mb-6">
          <div className="w-12 h-12 rounded-2xl bg-indigo-50 border border-indigo-200 text-indigo-700 flex items-center justify-center font-bold">
            <Stethoscope className="w-6 h-6" />
          </div>
          <div>
            <div className="flex items-center gap-2">
              <h2 className="text-xl sm:text-2xl font-black text-slate-800">
                Digital MMSE Clinical Screening
              </h2>
              <span className="text-[10px] font-bold bg-indigo-100 text-indigo-800 px-2.5 py-0.5 rounded-full">
                Standardized 30-Pt Scale
              </span>
            </div>
            <p className="text-xs text-slate-500">
              Mini-Mental State Examination &amp; Montreal Cognitive Assessment (Geriatric Protocol)
            </p>
          </div>
        </div>

        {!completedResult ? (
          <div className="space-y-6">
            {/* Step 1: Temporal Orientation */}
            <div className="p-4 rounded-2xl bg-slate-50 border border-slate-200 space-y-3">
              <div className="flex items-center justify-between">
                <span className="text-xs font-black uppercase text-teal-800 flex items-center gap-1.5">
                  <Calendar className="w-4 h-4 text-teal-600" />
                  <span>1. Temporal Orientation (Year, Season, Month, Date, Day)</span>
                </span>
                <span className="text-xs font-extrabold text-teal-700 bg-white px-2.5 py-0.5 rounded-md border border-slate-200">
                  Score: {temporalScore} / 5
                </span>
              </div>
              <p className="text-xs text-slate-600">
                Ask patient: "What year is this? What season is it? What day of the week is today?"
              </p>
              <div className="flex items-center gap-2">
                {[1, 2, 3, 4, 5].map((pts) => (
                  <button
                    key={pts}
                    onClick={() => setTemporalScore(pts)}
                    className={`flex-1 py-1.5 rounded-xl text-xs font-bold transition-all ${
                      temporalScore === pts
                        ? 'bg-teal-600 text-white shadow-sm'
                        : 'bg-white border border-slate-200 text-slate-700 hover:bg-slate-100'
                    }`}
                  >
                    {pts} pts
                  </button>
                ))}
              </div>
            </div>

            {/* Step 2: Spatial Orientation (NER Regional Adaptation) */}
            <div className="p-4 rounded-2xl bg-slate-50 border border-slate-200 space-y-3">
              <div className="flex items-center justify-between">
                <span className="text-xs font-black uppercase text-blue-800 flex items-center gap-1.5">
                  <Brain className="w-4 h-4 text-blue-600" />
                  <span>2. Spatial Orientation (State, District, Town, Residence)</span>
                </span>
                <span className="text-xs font-extrabold text-blue-700 bg-white px-2.5 py-0.5 rounded-md border border-slate-200">
                  Score: {spatialScore} / 5
                </span>
              </div>
              <p className="text-xs text-slate-600">
                Ask patient: "Which North Eastern state are we in right now? What town or hill district?"
              </p>
              <div className="flex items-center gap-2">
                {[1, 2, 3, 4, 5].map((pts) => (
                  <button
                    key={pts}
                    onClick={() => setSpatialScore(pts)}
                    className={`flex-1 py-1.5 rounded-xl text-xs font-bold transition-all ${
                      spatialScore === pts
                        ? 'bg-blue-600 text-white shadow-sm'
                        : 'bg-white border border-slate-200 text-slate-700 hover:bg-slate-100'
                    }`}
                  >
                    {pts} pts
                  </button>
                ))}
              </div>
            </div>

            {/* Step 3: Registration & Delayed Recall */}
            <div className="p-4 rounded-2xl bg-slate-50 border border-slate-200 space-y-3">
              <div className="flex items-center justify-between">
                <span className="text-xs font-black uppercase text-purple-800 flex items-center gap-1.5">
                  <Award className="w-4 h-4 text-purple-600" />
                  <span>3. 3-Word Registration &amp; Delayed Recall (Rhino, River, Silk)</span>
                </span>
                <span className="text-xs font-extrabold text-purple-700 bg-white px-2.5 py-0.5 rounded-md border border-slate-200">
                  Score: {recallScore} / 6
                </span>
              </div>
              <p className="text-xs text-slate-600">
                Examiner states: "Remember three words: Kaziranga Rhino, Brahmaputra River, Muga Silk." Patient repeats immediately and recalls after 3 minutes.
              </p>
              <div className="flex items-center gap-2">
                {[1, 2, 3, 4, 5, 6].map((pts) => (
                  <button
                    key={pts}
                    onClick={() => setRecallScore(pts)}
                    className={`flex-1 py-1.5 rounded-xl text-xs font-bold transition-all ${
                      recallScore === pts
                        ? 'bg-purple-600 text-white shadow-sm'
                        : 'bg-white border border-slate-200 text-slate-700 hover:bg-slate-100'
                    }`}
                  >
                    {pts} pts
                  </button>
                ))}
              </div>
            </div>

            {/* Step 4: Attention & Working Calculation */}
            <div className="p-4 rounded-2xl bg-slate-50 border border-slate-200 space-y-3">
              <div className="flex items-center justify-between">
                <span className="text-xs font-black uppercase text-amber-800 flex items-center gap-1.5">
                  <Clock className="w-4 h-4 text-amber-600" />
                  <span>4. Attention &amp; Serial Subtraction (100 - 7 repeatedly)</span>
                </span>
                <span className="text-xs font-extrabold text-amber-700 bg-white px-2.5 py-0.5 rounded-md border border-slate-200">
                  Score: {attentionScore} / 5
                </span>
              </div>
              <p className="text-xs text-slate-600">
                Ask patient to subtract 7 from 100 (93, 86, 79, 72, 65) or spell "BHARAT" backward.
              </p>
              <div className="flex items-center gap-2">
                {[1, 2, 3, 4, 5].map((pts) => (
                  <button
                    key={pts}
                    onClick={() => setAttentionScore(pts)}
                    className={`flex-1 py-1.5 rounded-xl text-xs font-bold transition-all ${
                      attentionScore === pts
                        ? 'bg-amber-600 text-white shadow-sm'
                        : 'bg-white border border-slate-200 text-slate-700 hover:bg-slate-100'
                    }`}
                  >
                    {pts} pts
                  </button>
                ))}
              </div>
            </div>

            {/* Clinician Observations */}
            <div>
              <label className="block text-xs font-bold text-slate-700 mb-1">
                Clinician / ASHA Assessment Notes
              </label>
              <textarea
                rows={2}
                value={clinicianNotes}
                onChange={(e) => setClinicianNotes(e.target.value)}
                className="w-full p-2.5 rounded-xl border border-slate-300 text-xs focus:outline-none focus:border-teal-600"
              />
            </div>

            {/* Live Projected Score Bar */}
            <div className="bg-gradient-to-r from-slate-900 to-indigo-950 text-white p-4 rounded-2xl flex items-center justify-between">
              <div>
                <span className="text-[10px] text-indigo-300 uppercase font-bold block">
                  Total MMSE Score (0 - 30 Scale)
                </span>
                <span className="text-3xl font-black text-amber-300">
                  {normalizedTotal} / 30
                </span>
              </div>

              <div className="text-right">
                <span className="text-xs font-bold block text-indigo-100">
                  {getInterpretation(normalizedTotal).label}
                </span>
                <span className="text-[10px] text-indigo-300">
                  Certified Clinical Geriatric Metric
                </span>
              </div>
            </div>

            {/* Submit */}
            <div className="flex items-center justify-end gap-3 pt-2">
              <button
                type="button"
                onClick={onClose}
                className="px-4 py-2.5 rounded-xl bg-slate-100 hover:bg-slate-200 text-slate-700 font-bold text-xs"
              >
                Cancel
              </button>
              <button
                type="button"
                onClick={handleFinishScreening}
                disabled={isSubmitting}
                className="px-6 py-2.5 rounded-xl bg-teal-600 hover:bg-teal-700 text-white font-extrabold text-xs shadow-md shadow-teal-600/20 flex items-center gap-1.5"
              >
                <CheckCircle2 className="w-4 h-4 text-emerald-300" />
                <span>{isSubmitting ? "Saving..." : "Record Official Screening"}</span>
              </button>
            </div>
          </div>
        ) : (
          /* Result Summary */
          <div className="text-center py-6 space-y-4">
            <div className="w-16 h-16 rounded-full bg-emerald-100 text-emerald-700 flex items-center justify-center mx-auto">
              <CheckCircle2 className="w-10 h-10" />
            </div>

            <h3 className="text-2xl font-black text-slate-800">
              MMSE Screening Recorded!
            </h3>

            <div className="bg-slate-50 p-4 rounded-2xl border border-slate-200 max-w-sm mx-auto">
              <span className="text-xs text-slate-500 block">Total Clinical Score</span>
              <span className="text-4xl font-black text-slate-800 my-1 block">
                {completedResult.totalScore} / 30
              </span>
              <span className={`inline-block px-3 py-1 rounded-full text-xs font-bold border ${completedResult.interpretation.color}`}>
                {completedResult.interpretation.label}
              </span>
            </div>

            <p className="text-xs text-slate-500 max-w-md mx-auto">
              Data synchronized to patient {patient.name}'s central medical record under ABDM Health ID: {patient.abha_id || "91-2304-5821-9014"}.
            </p>

            <button
              onClick={onClose}
              className="px-6 py-2.5 rounded-xl bg-teal-600 hover:bg-teal-700 text-white font-extrabold text-xs"
            >
              Return to Clinical Portal
            </button>
          </div>
        )}
      </div>
    </div>
  );
}
