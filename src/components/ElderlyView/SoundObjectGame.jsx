import React, { useState, useEffect, useRef } from 'react';
import { 
  ArrowLeft, 
  RotateCcw, 
  Clock, 
  Target, 
  AlertCircle, 
  Volume2, 
  Sparkles, 
  CheckCircle2, 
  XCircle,
  HelpCircle,
  Compass,
  Award
} from 'lucide-react';
import { SOUND_OBJECT_CLUES } from '../../services/mockData';
import { evaluateGamePerformance } from '../../services/aiEngine';
import { saveNewSession } from '../../services/storageService';
import { speakText } from '../../services/speechService';
import GameCompleteModal from './GameCompleteModal';

export default function SoundObjectGame({ 
  onBack, 
  initialDifficulty = "Medium", 
  onViewCaregiver,
  audioAssist, 
  language, 
  t 
}) {
  const [currentIdx, setCurrentIdx] = useState(0);
  const [selectedOption, setSelectedOption] = useState(null);
  const [isAnswerChecked, setIsAnswerChecked] = useState(false);
  const [score, setScore] = useState(0);
  const [errors, setErrors] = useState(0);
  const [elapsedTime, setElapsedTime] = useState(0);
  const [gameActive, setGameActive] = useState(true);
  const [gameResult, setGameResult] = useState(null);

  const timerRef = useRef(null);
  const startTimeRef = useRef(null);

  const questions = SOUND_OBJECT_CLUES;
  const currentQ = questions[currentIdx];

  const startTimer = () => {
    if (timerRef.current) clearInterval(timerRef.current);
    startTimeRef.current = Date.now();
    timerRef.current = setInterval(() => {
      setElapsedTime(Math.floor((Date.now() - startTimeRef.current) / 1000));
    }, 1000);
  };

  useEffect(() => {
    startTimer();
    return () => {
      if (timerRef.current) clearInterval(timerRef.current);
    };
  }, []);

  const getQuestionText = () => {
    if (language === 'as') return currentQ.asQuestion || currentQ.question;
    if (language === 'hi') return currentQ.hiQuestion || currentQ.question;
    if (language === 'mni') return currentQ.mniQuestion || currentQ.question;
    if (language === 'kha') return currentQ.khaQuestion || currentQ.question;
    return currentQ.question;
  };

  const handlePlayAudioClue = () => {
    speakText(`${currentQ.soundAudioText} Question: ${getQuestionText()}`, language);
  };

  const handleSelectOption = (opt) => {
    if (isAnswerChecked) return;
    setSelectedOption(opt);
    setIsAnswerChecked(true);

    if (opt.isCorrect) {
      setScore(s => s + 1);
      if (audioAssist) {
        speakText(`Correct! That is the ${opt.name} from ${currentQ.region}.`, language);
      }
    } else {
      setErrors(e => e + 1);
      if (audioAssist) {
        speakText(`Good try, but the correct answer is ${currentQ.correctAnswer}.`, language);
      }
    }

    // Advance or Finish after 1.8 seconds
    setTimeout(() => {
      if (currentIdx + 1 < questions.length) {
        setCurrentIdx(idx => idx + 1);
        setSelectedOption(null);
        setIsAnswerChecked(false);
      } else {
        handleFinishGame();
      }
    }, 1800);
  };

  const handleFinishGame = () => {
    if (timerRef.current) clearInterval(timerRef.current);
    setGameActive(false);

    const timeTaken = Math.max(1, Math.floor((Date.now() - startTimeRef.current) / 1000));
    const totalQ = questions.length;
    const finalScore = score + (selectedOption?.isCorrect ? 1 : 0);
    const accuracy = Math.round((finalScore / totalQ) * 100);

    const aiEvaluation = evaluateGamePerformance({
      accuracy,
      responseTimeSec: timeTaken,
      errors,
      completed: true,
      currentDifficulty: initialDifficulty
    });

    const result = {
      activity: "Cultural Sound & Object Detective",
      difficulty: initialDifficulty,
      accuracy,
      responseTime: timeTaken,
      errors,
      cognitiveScore: aiEvaluation.cognitiveIndex,
      aiEvaluation,
      level: aiEvaluation.recommendedDifficulty,
      timestamp: new Date().toLocaleTimeString()
    };

    saveNewSession(result);
    setGameResult(result);
  };

  return (
    <div className="max-w-4xl mx-auto px-4 py-6">
      {/* Top Bar */}
      <div className="flex flex-wrap items-center justify-between gap-4 mb-6 bg-white p-4 rounded-2xl border border-slate-200 shadow-sm">
        <button
          onClick={onBack}
          className="flex items-center gap-2 px-3 py-2 rounded-xl bg-slate-100 hover:bg-slate-200 text-slate-700 font-bold text-sm transition-all"
        >
          <ArrowLeft className="w-4 h-4" />
          <span>{t.continueToHome || "Back"}</span>
        </button>

        {/* Question Counter */}
        <div className="flex items-center gap-2 text-xs font-bold text-slate-600">
          <span className="bg-teal-50 text-teal-800 border border-teal-200 px-3 py-1 rounded-full">
            Clue {currentIdx + 1} of {questions.length}
          </span>
          <span className="bg-slate-100 px-2.5 py-1 rounded-full">
            Category: Semantic Memory
          </span>
        </div>

        {/* Timer & Mistakes */}
        <div className="flex items-center gap-3 text-xs font-bold">
          <div className="flex items-center gap-1 bg-blue-50 text-blue-800 px-3 py-1.5 rounded-xl border border-blue-200">
            <Clock className="w-3.5 h-3.5 text-blue-600" />
            <span>{elapsedTime}s</span>
          </div>

          <div className="flex items-center gap-1 bg-amber-50 text-amber-800 px-3 py-1.5 rounded-xl border border-amber-200">
            <AlertCircle className="w-3.5 h-3.5 text-amber-600" />
            <span>{errors} Mistakes</span>
          </div>
        </div>
      </div>

      {/* Main Question Card */}
      <div className="bg-white rounded-3xl p-6 sm:p-8 border-2 border-slate-200 shadow-elderly mb-6 relative overflow-hidden">
        <div className="flex items-center justify-between gap-2 mb-4">
          <span className="text-xs font-bold text-teal-700 uppercase tracking-wider flex items-center gap-1.5">
            <Compass className="w-4 h-4" />
            <span>{currentQ.region}</span>
          </span>

          <button
            onClick={handlePlayAudioClue}
            className="flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-teal-50 hover:bg-teal-100 text-teal-800 font-bold text-xs transition-all"
          >
            <Volume2 className="w-4 h-4 text-teal-600" />
            <span>Hear Clue Aloud</span>
          </button>
        </div>

        {/* Audio Clue Sound Description Box */}
        <div className="bg-gradient-to-r from-amber-50 to-orange-50 border border-amber-200/80 rounded-2xl p-4 mb-5 flex items-center gap-3">
          <div className="w-12 h-12 rounded-xl bg-white shadow-sm flex items-center justify-center text-2xl shrink-0">
            🔔
          </div>
          <div>
            <span className="text-[10px] font-extrabold uppercase text-amber-800 block">
              Auditory Sound Clue:
            </span>
            <p className="text-sm font-semibold text-slate-800 italic">
              "{currentQ.soundDescription}"
            </p>
          </div>
        </div>

        {/* Question Text */}
        <h2 className="text-xl sm:text-2xl font-black text-slate-800 leading-snug mb-6">
          {getQuestionText()}
        </h2>

        {/* 3 Choices */}
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
          {currentQ.options.map((opt, i) => {
            let buttonStyle = "bg-slate-50 border-slate-200 hover:border-teal-500 hover:bg-teal-50/50";
            
            if (isAnswerChecked) {
              if (opt.isCorrect) {
                buttonStyle = "bg-emerald-50 border-emerald-500 text-emerald-900 ring-2 ring-emerald-400";
              } else if (selectedOption === opt) {
                buttonStyle = "bg-rose-50 border-rose-500 text-rose-900 ring-2 ring-rose-400";
              } else {
                buttonStyle = "bg-slate-50 border-slate-200 opacity-50";
              }
            }

            return (
              <button
                key={i}
                onClick={() => handleSelectOption(opt)}
                disabled={isAnswerChecked}
                className={`p-5 rounded-2xl border-2 transition-all flex flex-col items-center justify-center text-center cursor-pointer ${buttonStyle}`}
              >
                <span className="text-4xl mb-2 filter drop-shadow-sm">
                  {opt.emoji}
                </span>
                <span className="font-extrabold text-sm text-slate-800">
                  {opt.name}
                </span>

                {isAnswerChecked && opt.isCorrect && (
                  <span className="flex items-center gap-1 text-[11px] font-bold text-emerald-700 mt-2">
                    <CheckCircle2 className="w-3.5 h-3.5" /> Correct
                  </span>
                )}
                {isAnswerChecked && selectedOption === opt && !opt.isCorrect && (
                  <span className="flex items-center gap-1 text-[11px] font-bold text-rose-700 mt-2">
                    <XCircle className="w-3.5 h-3.5" /> Incorrect
                  </span>
                )}
              </button>
            );
          })}
        </div>
      </div>

      {/* Celebration Modal on completion */}
      {gameResult && (
        <GameCompleteModal
          result={gameResult}
          onPlayAgain={() => {
            setCurrentIdx(0);
            setSelectedOption(null);
            setIsAnswerChecked(false);
            setScore(0);
            setErrors(0);
            setGameActive(true);
            setGameResult(null);
            startTimer();
          }}
          onGoHome={onBack}
          onViewCaregiver={onViewCaregiver}
          audioAssist={audioAssist}
          language={language}
          t={t}
        />
      )}
    </div>
  );
}
