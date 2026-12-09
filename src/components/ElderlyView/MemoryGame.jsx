import React, { useState, useEffect, useRef } from 'react';
import { 
  ArrowLeft, 
  RotateCcw, 
  Clock, 
  Target, 
  AlertCircle, 
  Sparkles, 
  Volume2,
  HelpCircle,
  Award,
  Brain
} from 'lucide-react';
import { NER_CULTURAL_ITEMS } from '../../services/mockData';
import { evaluateGamePerformance } from '../../services/aiEngine';
import { saveNewSession } from '../../services/storageService';
import { speakText } from '../../services/speechService';
import GameCompleteModal from './GameCompleteModal';

export default function MemoryGame({ 
  onBack, 
  initialDifficulty = "Medium", 
  onViewCaregiver,
  audioAssist, 
  language, 
  t 
}) {
  const [difficulty, setDifficulty] = useState(initialDifficulty);
  const [cards, setCards] = useState([]);
  const [flippedIndexes, setFlippedIndexes] = useState([]);
  const [matchedPairs, setMatchedPairs] = useState([]);
  const [moves, setMoves] = useState(0);
  const [errors, setErrors] = useState(0);
  const [elapsedTime, setElapsedTime] = useState(0);
  const [gameActive, setGameActive] = useState(false);
  const [gameResult, setGameResult] = useState(null);

  const timerRef = useRef(null);
  const startTimeRef = useRef(null);

  // Setup game board based on difficulty
  const setupBoard = (diffLevel = difficulty) => {
    let pairCount = 4; // Medium default: 8 cards
    if (diffLevel === "Easy") pairCount = 2; // 4 cards
    if (diffLevel === "Advanced") pairCount = 6; // 12 cards

    // Pick cultural items
    const selectedItems = [...NER_CULTURAL_ITEMS].sort(() => 0.5 - Math.random()).slice(0, pairCount);
    
    // Duplicate to make pairs
    const deck = [];
    selectedItems.forEach((item, idx) => {
      deck.push({ ...item, instanceId: `${item.id}-1`, pairKey: item.id });
      deck.push({ ...item, instanceId: `${item.id}-2`, pairKey: item.id });
    });

    // Shuffle deck
    const shuffled = deck.sort(() => 0.5 - Math.random());
    setCards(shuffled);
    setFlippedIndexes([]);
    setMatchedPairs([]);
    setMoves(0);
    setErrors(0);
    setElapsedTime(0);
    setGameActive(true);
    setGameResult(null);

    if (timerRef.current) clearInterval(timerRef.current);
    startTimeRef.current = Date.now();
    timerRef.current = setInterval(() => {
      setElapsedTime(Math.floor((Date.now() - startTimeRef.current) / 1000));
    }, 1000);

    if (audioAssist) {
      speakText(`Find matching pairs of cultural symbols. You have chosen the ${diffLevel} level.`, language);
    }
  };

  useEffect(() => {
    setupBoard(difficulty);
    return () => {
      if (timerRef.current) clearInterval(timerRef.current);
    };
  }, [difficulty]);

  // Card click handler
  const handleCardClick = (index) => {
    if (!gameActive) return;
    if (flippedIndexes.length === 2) return;
    if (flippedIndexes.includes(index)) return;
    if (matchedPairs.includes(cards[index].pairKey)) return;

    const newFlipped = [...flippedIndexes, index];
    setFlippedIndexes(newFlipped);

    if (newFlipped.length === 2) {
      setMoves(m => m + 1);
      const firstCard = cards[newFlipped[0]];
      const secondCard = cards[newFlipped[1]];

      if (firstCard.pairKey === secondCard.pairKey) {
        // MATCH!
        const newMatched = [...matchedPairs, firstCard.pairKey];
        setMatchedPairs(newMatched);
        setFlippedIndexes([]);

        if (audioAssist) {
          const name = language === 'as' ? firstCard.asName : (language === 'hi' ? firstCard.hiName : firstCard.name);
          speakText(`Wonderful! Matched ${name}.`, language);
        }

        // Check if all pairs found
        const totalPairs = cards.length / 2;
        if (newMatched.length === totalPairs) {
          handleGameWon(newMatched.length, moves + 1, errors);
        }
      } else {
        // MISMATCH
        setErrors(e => e + 1);
        setTimeout(() => {
          setFlippedIndexes([]);
        }, 950);
      }
    }
  };

  const handleGameWon = (pairsCount, totalMoves, errorCount) => {
    if (timerRef.current) clearInterval(timerRef.current);
    setGameActive(false);

    const timeTaken = Math.max(1, Math.floor((Date.now() - startTimeRef.current) / 1000));
    const rawAccuracy = Math.round((pairsCount / (pairsCount + errorCount)) * 100);
    const accuracy = Math.min(100, Math.max(40, rawAccuracy));

    // Evaluate via AI Adaptive Engine
    const aiEvaluation = evaluateGamePerformance({
      accuracy,
      responseTimeSec: timeTaken,
      errors: errorCount,
      completed: true,
      currentDifficulty: difficulty
    });

    const result = {
      activity: "Cultural Memory Match",
      difficulty,
      accuracy,
      responseTime: timeTaken,
      errors: errorCount,
      cognitiveScore: aiEvaluation.cognitiveIndex,
      aiEvaluation,
      level: aiEvaluation.recommendedDifficulty,
      timestamp: new Date().toLocaleTimeString()
    };

    // Save session to offline storage or cloud
    saveNewSession(result);
    setGameResult(result);
  };

  const getCardLabel = (item) => {
    if (language === 'as') return item.asName;
    if (language === 'hi') return item.hiName;
    return item.name;
  };

  return (
    <div className="max-w-4xl mx-auto px-4 py-6">
      {/* Top Controls Bar */}
      <div className="flex flex-wrap items-center justify-between gap-4 mb-6 bg-white p-4 rounded-2xl border border-slate-200 shadow-sm">
        <button
          onClick={onBack}
          className="flex items-center gap-2 px-3 py-2 rounded-xl bg-slate-100 hover:bg-slate-200 text-slate-700 font-bold text-sm transition-all"
        >
          <ArrowLeft className="w-4 h-4" />
          <span>{t.continueToHome || "Back"}</span>
        </button>

        {/* Difficulty Selector */}
        <div className="flex items-center gap-1.5 bg-slate-100 p-1 rounded-xl">
          {["Easy", "Medium", "Advanced"].map((level) => (
            <button
              key={level}
              onClick={() => setDifficulty(level)}
              className={`px-3 py-1.5 rounded-lg text-xs font-bold transition-all ${
                difficulty === level
                  ? 'bg-teal-600 text-white shadow-sm'
                  : 'text-slate-600 hover:bg-slate-200'
              }`}
            >
              {level}
            </button>
          ))}
        </div>

        {/* Live Counters */}
        <div className="flex items-center gap-4 text-sm font-bold text-slate-700">
          <div className="flex items-center gap-1.5 bg-blue-50 text-blue-800 px-3 py-1.5 rounded-xl border border-blue-200">
            <Clock className="w-4 h-4 text-blue-600" />
            <span>{elapsedTime}s</span>
          </div>

          <div className="flex items-center gap-1.5 bg-amber-50 text-amber-800 px-3 py-1.5 rounded-xl border border-amber-200">
            <AlertCircle className="w-4 h-4 text-amber-600" />
            <span>{errors} {t.errorsMade || "Errors"}</span>
          </div>

          <button
            onClick={() => setupBoard()}
            className="p-2 rounded-xl bg-slate-100 hover:bg-slate-200 text-slate-600"
            title="Restart Game"
          >
            <RotateCcw className="w-4 h-4" />
          </button>
        </div>
      </div>

      {/* Cultural Heritage Banner */}
      <div className="mb-6 bg-gradient-to-r from-emerald-800 to-teal-900 text-white rounded-2xl p-4 shadow-md flex items-center justify-between">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-xl bg-white/20 flex items-center justify-center text-xl">
            🦏
          </div>
          <div>
            <h2 className="font-extrabold text-lg text-emerald-100">
              {t.memoryGameTitle || "North Eastern Cultural Memory Match"}
            </h2>
            <p className="text-xs text-emerald-200/90">
              {t.memoryGameDesc || "Culturally tailored symbols to stimulate neuroplasticity and familiar recall."}
            </p>
          </div>
        </div>

        <div className="hidden sm:flex items-center gap-1 bg-white/10 px-3 py-1.5 rounded-xl text-xs font-semibold">
          <Sparkles className="w-3.5 h-3.5 text-amber-300" />
          <span>AI Adaptive Mode</span>
        </div>
      </div>

      {/* Game Cards Grid */}
      <div className={`grid gap-4 ${
        difficulty === "Easy"
          ? 'grid-cols-2 max-w-md mx-auto'
          : difficulty === "Medium"
          ? 'grid-cols-2 sm:grid-cols-4'
          : 'grid-cols-3 sm:grid-cols-4'
      }`}>
        {cards.map((item, index) => {
          const isFlipped = flippedIndexes.includes(index) || matchedPairs.includes(item.pairKey);
          const isMatched = matchedPairs.includes(item.pairKey);

          return (
            <button
              key={item.instanceId}
              onClick={() => handleCardClick(index)}
              disabled={isMatched || flippedIndexes.includes(index)}
              className={`h-36 sm:h-40 rounded-3xl border-4 p-3 transition-all duration-300 flex flex-col items-center justify-center cursor-pointer select-none text-center relative ${
                isFlipped
                  ? `bg-gradient-to-b ${item.bgColor} ${item.borderColor} shadow-lg scale-100`
                  : 'bg-white border-slate-200 hover:border-teal-400 hover:shadow-md active:scale-95'
              } ${isMatched ? 'opacity-90 ring-4 ring-emerald-400/50' : ''}`}
            >
              {isFlipped ? (
                <div className="animate-scale-up flex flex-col items-center justify-center">
                  <span className="text-4xl sm:text-5xl mb-1 filter drop-shadow-sm">
                    {item.emoji}
                  </span>
                  <span className="font-extrabold text-xs sm:text-sm text-slate-800 leading-tight">
                    {getCardLabel(item)}
                  </span>
                  <span className="text-[10px] text-slate-500 mt-0.5 hidden sm:block">
                    {item.region}
                  </span>
                  {isMatched && (
                    <span className="absolute top-2 right-2 w-5 h-5 rounded-full bg-emerald-500 text-white flex items-center justify-center text-[10px] font-bold">
                      ✓
                    </span>
                  )}
                </div>
              ) : (
                <div className="flex flex-col items-center justify-center opacity-60">
                  <div className="w-12 h-12 rounded-2xl bg-teal-50 border border-teal-200 flex items-center justify-center text-teal-600 mb-1">
                    <Brain className="w-6 h-6" />
                  </div>
                  <span className="text-xs font-bold text-slate-400 uppercase tracking-wider">
                    MindSaathi
                  </span>
                </div>
              )}
            </button>
          );
        })}
      </div>

      {/* Bottom Hint */}
      <div className="mt-8 text-center text-xs text-slate-500 flex items-center justify-center gap-1.5">
        <HelpCircle className="w-4 h-4 text-teal-600" />
        <span>Tap any card to flip it and find its matching North Eastern cultural pair.</span>
      </div>

      {/* Game Completed Celebration Modal */}
      {gameResult && (
        <GameCompleteModal
          result={gameResult}
          onPlayAgain={() => {
            setDifficulty(gameResult.aiEvaluation.recommendedDifficulty);
            setupBoard(gameResult.aiEvaluation.recommendedDifficulty);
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
