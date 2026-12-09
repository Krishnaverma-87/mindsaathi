import React, { useEffect } from 'react';
import confetti from 'canvas-confetti';
import { 
  Trophy, 
  Sparkles, 
  Clock, 
  Target, 
  AlertCircle, 
  ArrowRight, 
  Home, 
  Brain,
  CheckCircle2,
  TrendingUp,
  Volume2
} from 'lucide-react';
import { speakText } from '../../services/speechService';

export default function GameCompleteModal({ 
  result, 
  onPlayAgain, 
  onGoHome, 
  onViewCaregiver, 
  audioAssist, 
  language,
  t 
}) {
  useEffect(() => {
    // Launch celebratory confetti burst
    try {
      confetti({
        particleCount: 75,
        spread: 70,
        origin: { y: 0.6 }
      });
    } catch (e) {
      console.error(e);
    }

    if (audioAssist) {
      const speech = `Great job, Bhaben! You completed the activity with ${result.accuracy}% accuracy. The AI has recommended the ${result.aiEvaluation.recommendedDifficulty} level for your next session.`;
      speakText(speech, language);
    }
  }, []);

  const { accuracy, responseTime, errors, cognitiveScore, aiEvaluation } = result;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/60 backdrop-blur-sm animate-fade-in">
      <div className="bg-white rounded-3xl max-w-lg w-full p-6 md:p-8 shadow-2xl border-4 border-teal-500/30 overflow-hidden relative">
        {/* Top Header Badge */}
        <div className="text-center mb-6">
          <div className="inline-flex items-center justify-center w-16 h-16 rounded-full bg-gradient-to-tr from-amber-400 to-amber-500 text-white shadow-lg shadow-amber-500/30 mb-3 animate-bounce">
            <Trophy className="w-8 h-8" />
          </div>
          <h2 className="text-2xl md:text-3xl font-extrabold text-slate-800 tracking-tight">
            {t.greatJob || "Great Job, Bhaben!"} 🎉
          </h2>
          <p className="text-slate-600 text-sm mt-1">
            {t.gameSummary || "You finished your daily cognitive recall exercise"}
          </p>
        </div>

        {/* 3 Metric Cards */}
        <div className="grid grid-cols-3 gap-3 mb-6">
          <div className="bg-teal-50/80 border border-teal-200 rounded-2xl p-3 text-center">
            <div className="flex items-center justify-center gap-1 text-teal-700 text-xs font-bold mb-1">
              <Target className="w-3.5 h-3.5" />
              <span>{t.accuracy}</span>
            </div>
            <span className="text-2xl font-black text-teal-800">{accuracy}%</span>
          </div>

          <div className="bg-blue-50/80 border border-blue-200 rounded-2xl p-3 text-center">
            <div className="flex items-center justify-center gap-1 text-blue-700 text-xs font-bold mb-1">
              <Clock className="w-3.5 h-3.5" />
              <span>{t.timeTaken}</span>
            </div>
            <span className="text-2xl font-black text-blue-800">{responseTime}s</span>
          </div>

          <div className="bg-amber-50/80 border border-amber-200 rounded-2xl p-3 text-center">
            <div className="flex items-center justify-center gap-1 text-amber-700 text-xs font-bold mb-1">
              <AlertCircle className="w-3.5 h-3.5" />
              <span>{t.errorsMade}</span>
            </div>
            <span className="text-2xl font-black text-amber-800">{errors}</span>
          </div>
        </div>

        {/* AI Personalization Hero Box */}
        <div className="bg-gradient-to-br from-slate-900 to-teal-950 text-white rounded-2xl p-5 mb-6 shadow-md border border-teal-500/40">
          <div className="flex items-center justify-between gap-2 mb-3 border-b border-teal-700/50 pb-2">
            <div className="flex items-center gap-2">
              <Brain className="w-5 h-5 text-teal-400" />
              <span className="text-xs font-bold uppercase tracking-wider text-teal-300">
                {t.aiInsightTitle || "AI Personalization Engine"}
              </span>
            </div>
            <span className="text-[11px] bg-teal-800/80 text-teal-200 px-2.5 py-0.5 rounded-full font-semibold">
              Confidence: {Math.round(aiEvaluation.confidenceScore * 100)}%
            </span>
          </div>

          <div className="flex items-center justify-between mb-3 bg-white/10 rounded-xl p-3">
            <div>
              <span className="text-xs text-slate-300 block">{t.nextDifficulty}:</span>
              <span className="text-lg font-black text-amber-300 flex items-center gap-1.5 mt-0.5">
                <TrendingUp className="w-4 h-4 text-emerald-400" />
                {aiEvaluation.currentDifficulty} → {aiEvaluation.recommendedDifficulty}
              </span>
            </div>
            <div className="text-right">
              <span className="text-xs text-slate-300 block">Cognitive Index:</span>
              <span className="text-lg font-extrabold text-teal-300">{cognitiveScore} / 100</span>
            </div>
          </div>

          <p className="text-xs text-slate-200 leading-relaxed bg-slate-800/60 p-2.5 rounded-lg border border-slate-700/50">
            🤖 <span className="font-semibold text-teal-300">AI Rationale:</span> {aiEvaluation.rationale}
          </p>
        </div>

        {/* Actions */}
        <div className="flex flex-col sm:flex-row items-center gap-3">
          <button
            onClick={onPlayAgain}
            className="w-full sm:flex-1 py-3.5 px-4 rounded-xl bg-teal-600 hover:bg-teal-700 text-white font-bold text-sm flex items-center justify-center gap-2 shadow-md shadow-teal-600/20 transition-all"
          >
            <ArrowRight className="w-4 h-4" />
            <span>Play {aiEvaluation.recommendedDifficulty}</span>
          </button>

          <button
            onClick={onViewCaregiver}
            className="w-full sm:flex-1 py-3.5 px-4 rounded-xl bg-amber-500 hover:bg-amber-600 text-slate-950 font-extrabold text-sm flex items-center justify-center gap-2 shadow-md transition-all"
          >
            <TrendingUp className="w-4 h-4" />
            <span>Caregiver Dashboard</span>
          </button>
        </div>

        <div className="mt-3 text-center">
          <button
            onClick={onGoHome}
            className="text-xs text-slate-500 hover:text-slate-800 font-medium py-1 px-3 rounded-lg"
          >
            ← {t.continueToHome || "Back to Home"}
          </button>
        </div>
      </div>
    </div>
  );
}
