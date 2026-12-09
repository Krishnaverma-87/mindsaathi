import React, { useState, useEffect, useRef } from 'react';
import { 
  ArrowLeft, 
  RotateCcw, 
  Clock, 
  Target, 
  AlertCircle, 
  Volume2, 
  Sparkles, 
  Play, 
  Music,
  HelpCircle,
  Award
} from 'lucide-react';
import { RHYTHM_INSTRUMENTS } from '../../services/mockData';
import { evaluateGamePerformance } from '../../services/aiEngine';
import { saveNewSession } from '../../services/storageService';
import { speakText } from '../../services/speechService';
import GameCompleteModal from './GameCompleteModal';

export default function RhythmSequenceGame({ 
  onBack, 
  initialDifficulty = "Medium", 
  onViewCaregiver,
  audioAssist, 
  language, 
  t 
}) {
  const [sequence, setSequence] = useState([]);
  const [playerInput, setPlayerInput] = useState([]);
  const [activeHighlight, setActiveHighlight] = useState(null);
  const [isPlayingSequence, setIsPlayingSequence] = useState(false);
  const [round, setRound] = useState(1);
  const maxRounds = initialDifficulty === 'Easy' ? 3 : (initialDifficulty === 'Advanced' ? 5 : 4);
  const [errors, setErrors] = useState(0);
  const [elapsedTime, setElapsedTime] = useState(0);
  const [gameResult, setGameResult] = useState(null);
  const [gameStarted, setGameStarted] = useState(false);

  const timerRef = useRef(null);
  const startTimeRef = useRef(null);
  const audioCtxRef = useRef(null);

  // Initialize Web Audio API synth
  const playBeep = (freq = 440) => {
    try {
      if (!audioCtxRef.current) {
        const AudioContext = window.AudioContext || window.webkitAudioContext;
        audioCtxRef.current = new AudioContext();
      }
      const ctx = audioCtxRef.current;
      if (ctx.state === 'suspended') ctx.resume();

      const osc = ctx.createOscillator();
      const gain = ctx.createGain();

      osc.type = 'sine';
      osc.frequency.setValueAtTime(freq, ctx.currentTime);

      gain.gain.setValueAtTime(0.25, ctx.currentTime);
      gain.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + 0.35);

      osc.connect(gain);
      gain.connect(ctx.destination);

      osc.start();
      osc.stop(ctx.currentTime + 0.35);
    } catch (e) {
      console.warn("Audio synth error:", e);
    }
  };

  // Start sequence for current round
  const generateNewSequence = (length) => {
    const ids = RHYTHM_INSTRUMENTS.map(inst => inst.id);
    const newSeq = [];
    for (let i = 0; i < length; i++) {
      const randomId = ids[Math.floor(Math.random() * ids.length)];
      newSeq.push(randomId);
    }
    return newSeq;
  };

  const startRound = (roundNum) => {
    setPlayerInput([]);
    setIsPlayingSequence(true);

    const length = roundNum + 2; // Round 1: 3 beats, Round 2: 4 beats, etc.
    const newSeq = generateNewSequence(length);
    setSequence(newSeq);

    // Play sequence animation
    let step = 0;
    const interval = setInterval(() => {
      if (step < newSeq.length) {
        const currentInstId = newSeq[step];
        const instObj = RHYTHM_INSTRUMENTS.find(x => x.id === currentInstId);
        setActiveHighlight(currentInstId);
        playBeep(instObj?.toneFreq || 440);

        setTimeout(() => {
          setActiveHighlight(null);
        }, 450);

        step++;
      } else {
        clearInterval(interval);
        setIsPlayingSequence(false);
      }
    }, 750);
  };

  const handleStartGame = () => {
    setGameStarted(true);
    setRound(1);
    setErrors(0);
    setGameResult(null);

    if (timerRef.current) clearInterval(timerRef.current);
    startTimeRef.current = Date.now();
    timerRef.current = setInterval(() => {
      setElapsedTime(Math.floor((Date.now() - startTimeRef.current) / 1000));
    }, 1000);

    if (audioAssist) {
      speakText("Watch and listen to the instruments. Repeat the pattern after they finish.", language);
    }

    setTimeout(() => {
      startRound(1);
    }, 1000);
  };

  useEffect(() => {
    handleStartGame();
    return () => {
      if (timerRef.current) clearInterval(timerRef.current);
      if (audioCtxRef.current) audioCtxRef.current.close();
    };
  }, []);

  const handleInstrumentTap = (instId) => {
    if (isPlayingSequence || !gameStarted || gameResult) return;

    const instObj = RHYTHM_INSTRUMENTS.find(x => x.id === instId);
    setActiveHighlight(instId);
    playBeep(instObj?.toneFreq || 440);
    setTimeout(() => setActiveHighlight(null), 250);

    const nextIndex = playerInput.length;
    const expectedId = sequence[nextIndex];

    if (instId === expectedId) {
      const newInput = [...playerInput, instId];
      setPlayerInput(newInput);

      // Check if sequence completed
      if (newInput.length === sequence.length) {
        if (round < maxRounds) {
          setTimeout(() => {
            setRound(r => r + 1);
            startRound(round + 1);
          }, 800);
        } else {
          handleFinishGame(errors);
        }
      }
    } else {
      // Mistake made
      setErrors(e => e + 1);
      if (audioAssist) {
        speakText("Pattern was slightly off. Let's try again.", language);
      }
      setTimeout(() => {
        startRound(round);
      }, 900);
    }
  };

  const handleFinishGame = (totalErrors) => {
    if (timerRef.current) clearInterval(timerRef.current);
    const timeTaken = Math.max(1, Math.floor((Date.now() - startTimeRef.current) / 1000));
    const accuracy = Math.max(50, Math.min(100, Math.round(100 - (totalErrors * 12))));

    const aiEvaluation = evaluateGamePerformance({
      accuracy,
      responseTimeSec: timeTaken,
      errors: totalErrors,
      completed: true,
      currentDifficulty: initialDifficulty
    });

    const result = {
      activity: "Sacred Rhythm Sequence",
      difficulty: initialDifficulty,
      accuracy,
      responseTime: timeTaken,
      errors: totalErrors,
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

        <div className="flex items-center gap-2 text-xs font-bold text-slate-600">
          <span className="bg-purple-50 text-purple-800 border border-purple-200 px-3 py-1 rounded-full">
            Round {round} of {maxRounds}
          </span>
          <span className="bg-slate-100 px-2.5 py-1 rounded-full">
            Faculty: Sequential Attention
          </span>
        </div>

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

      {/* Instruction Box */}
      <div className="bg-white rounded-3xl p-6 sm:p-8 border-2 border-slate-200 shadow-elderly mb-6 text-center">
        <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-purple-50 border border-purple-200 text-purple-800 text-xs font-bold mb-3">
          <Music className="w-3.5 h-3.5 text-purple-600" />
          <span>Traditional Instruments Rhythm</span>
        </div>

        <h2 className="text-2xl sm:text-3xl font-black text-slate-800 mb-2">
          {isPlayingSequence ? "👀 Listen and Watch the Sequence..." : "👉 Now Your Turn! Tap the Pattern"}
        </h2>
        <p className="text-xs sm:text-sm text-slate-500 max-w-md mx-auto">
          {isPlayingSequence 
            ? "Observe which traditional drums and flutes chime in order." 
            : `Tap the instruments in the same order. (${playerInput.length} of ${sequence.length} tapped)`}
        </p>

        {/* 4 Instrument Pads */}
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 mt-8">
          {RHYTHM_INSTRUMENTS.map((inst) => {
            const isLit = activeHighlight === inst.id;

            return (
              <button
                key={inst.id}
                onClick={() => handleInstrumentTap(inst.id)}
                disabled={isPlayingSequence}
                className={`h-44 rounded-3xl border-4 p-4 flex flex-col items-center justify-center transition-all duration-200 select-none ${
                  isLit
                    ? `bg-gradient-to-tr ${inst.color} text-white scale-105 border-white shadow-2xl`
                    : 'bg-slate-50 border-slate-200 hover:border-purple-300 hover:bg-purple-50/40 text-slate-800'
                }`}
                style={{
                  boxShadow: isLit ? `0 0 30px ${inst.glowColor}` : undefined
                }}
              >
                <span className={`text-5xl mb-2 filter drop-shadow transition-transform ${isLit ? 'scale-125 animate-bounce' : ''}`}>
                  {inst.emoji}
                </span>
                <span className={`font-extrabold text-sm sm:text-base leading-tight ${isLit ? 'text-white' : 'text-slate-800'}`}>
                  {inst.name}
                </span>
                <span className={`text-[11px] font-semibold mt-0.5 ${isLit ? 'text-purple-100' : 'text-slate-400'}`}>
                  {inst.region}
                </span>
              </button>
            );
          })}
        </div>

        {/* Replay Sequence Button */}
        <div className="mt-8 flex items-center justify-center gap-2">
          <button
            onClick={() => startRound(round)}
            disabled={isPlayingSequence}
            className="flex items-center gap-1.5 px-4 py-2 rounded-xl bg-slate-100 hover:bg-slate-200 text-slate-700 font-bold text-xs transition-all disabled:opacity-50"
          >
            <RotateCcw className="w-3.5 h-3.5" />
            <span>Hear Pattern Again</span>
          </button>
        </div>
      </div>

      {/* Game Complete Celebration Modal */}
      {gameResult && (
        <GameCompleteModal
          result={gameResult}
          onPlayAgain={() => handleStartGame()}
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
