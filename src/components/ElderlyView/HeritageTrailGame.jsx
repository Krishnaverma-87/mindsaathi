import React, { useState, useEffect, useRef } from 'react';
import { 
  Compass, 
  MapPin, 
  ArrowLeft, 
  Volume2, 
  RotateCcw, 
  Award, 
  CheckCircle2, 
  AlertCircle, 
  Clock, 
  Sparkles, 
  ChevronRight,
  Eye,
  Navigation,
  Mountain,
  Map,
  ShieldCheck
} from 'lucide-react';
import { TRAIL_LANDMARKS, TRAIL_EXPEDITIONS } from '../../services/mockData';
import { speakText } from '../../services/speechService';
import { api } from '../../services/apiClient';
import { saveNewSession, getStoredPatient, updateStoredPatient } from '../../services/storageService';

export default function HeritageTrailGame({
  initialDifficulty = "Medium",
  onBack,
  onViewCaregiver,
  audioAssist,
  language,
  t
}) {
  const [difficulty, setDifficulty] = useState(initialDifficulty);
  const [gameState, setGameState] = useState('memorize'); // 'memorize' | 'navigating' | 'completed'
  
  // Select expedition based on difficulty
  const expedition = TRAIL_EXPEDITIONS.find(e => e.level.toLowerCase() === difficulty.toLowerCase()) || TRAIL_EXPEDITIONS[0];
  const targetIds = expedition.targetSequence;
  const targetLandmarks = targetIds.map(id => TRAIL_LANDMARKS.find(l => l.id === id)).filter(Boolean);

  const [memorizeCountdown, setMemorizeCountdown] = useState(8);
  const [shuffledLandmarks, setShuffledLandmarks] = useState([]);
  const [currentStepIndex, setCurrentStepIndex] = useState(0);
  const [selectedSequence, setSelectedSequence] = useState([]);
  const [errorsCount, setErrorsCount] = useState(0);
  const [startTime, setStartTime] = useState(null);
  const [elapsedSeconds, setElapsedSeconds] = useState(0);
  const [feedbackMsg, setFeedbackMsg] = useState('');
  const [isErrorShake, setIsErrorShake] = useState(false);
  const [savingSession, setSavingSession] = useState(false);

  const timerRef = useRef(null);

  // Initialize or reset game
  const setupGame = () => {
    setGameState('memorize');
    setMemorizeCountdown(difficulty === 'Easy' ? 7 : difficulty === 'Medium' ? 9 : 12);
    setCurrentStepIndex(0);
    setSelectedSequence([]);
    setErrorsCount(0);
    setElapsedSeconds(0);
    setFeedbackMsg('');
    setIsErrorShake(false);

    // Shuffle all landmarks for the navigation phase
    const pool = [...targetLandmarks];
    // Add 1 or 2 distractor landmarks if needed
    const distractors = TRAIL_LANDMARKS.filter(l => !targetIds.includes(l.id)).slice(0, 2);
    const combined = [...pool, ...distractors].sort(() => Math.random() - 0.5);
    setShuffledLandmarks(combined);
  };

  useEffect(() => {
    setupGame();
  }, [difficulty]);

  // Memorization countdown timer
  useEffect(() => {
    if (gameState === 'memorize') {
      if (audioAssist) {
        speakText(`Memorize the safe trail sequence: ${targetLandmarks.map(l => l.name).join(', then ')}`, language);
      }
      const interval = setInterval(() => {
        setMemorizeCountdown(prev => {
          if (prev <= 1) {
            clearInterval(interval);
            startNavigationPhase();
            return 0;
          }
          return prev - 1;
        });
      }, 1000);
      return () => clearInterval(interval);
    }
  }, [gameState]);

  // Navigation elapsed time timer
  useEffect(() => {
    if (gameState === 'navigating') {
      timerRef.current = setInterval(() => {
        setElapsedSeconds(prev => prev + 1);
      }, 1000);
    } else {
      if (timerRef.current) clearInterval(timerRef.current);
    }
    return () => {
      if (timerRef.current) clearInterval(timerRef.current);
    };
  }, [gameState]);

  const startNavigationPhase = () => {
    setGameState('navigating');
    setStartTime(Date.now());
    if (audioAssist) {
      speakText(`Now trace the safe waypoints in order. Step 1: Find ${targetLandmarks[0]?.name}`, language);
    }
  };

  const handleLandmarkSelect = (landmark) => {
    if (gameState !== 'navigating') return;

    const expectedLandmark = targetLandmarks[currentStepIndex];

    if (landmark.id === expectedLandmark.id) {
      // Correct step
      const newSequence = [...selectedSequence, landmark];
      setSelectedSequence(newSequence);
      setFeedbackMsg(`✓ Perfect! Reached ${landmark.name}`);
      
      if (audioAssist) {
        speakText(`Safe waypoint reached: ${landmark.name}`, language);
      }

      if (newSequence.length === targetLandmarks.length) {
        // Completed all checkpoints!
        handleGameCompleted(newSequence);
      } else {
        setCurrentStepIndex(prev => prev + 1);
      }
    } else {
      // Mistake / Deviation
      setErrorsCount(prev => prev + 1);
      setIsErrorShake(true);
      setFeedbackMsg(`Wayfinding Deviation: Look for ${expectedLandmark.name} (${expectedLandmark.direction})`);
      if (audioAssist) {
        speakText(`Gentle reminder: Look for ${expectedLandmark.name}`, language);
      }
      setTimeout(() => setIsErrorShake(false), 600);
    }
  };

  const handleGameCompleted = async (finalSequence) => {
    setGameState('completed');
    if (timerRef.current) clearInterval(timerRef.current);

    const totalTime = elapsedSeconds || 15;
    const accuracy = Math.max(50, Math.min(100, Math.round((targetLandmarks.length / (targetLandmarks.length + errorsCount)) * 100)));
    const cognitiveScore = Math.max(65, Math.round(accuracy * 0.7 + (100 - Math.min(totalTime, 60)) * 0.3));

    setSavingSession(true);

    // Save to local storage
    const newSession = {
      id: `SES-${Date.now().toString().slice(-4)}`,
      date: "Today",
      activity: "NER Heritage Trail & Safe Wayfinding",
      level: difficulty,
      accuracy,
      responseTime: totalTime,
      errors: errorsCount,
      cognitiveScore,
      status: "Completed",
      offline: false
    };

    saveNewSession(newSession);

    // Update patient live scores
    const currentPatient = getStoredPatient();
    const updatedCognitive = Math.round((currentPatient.cognitiveIndex * 0.8) + (cognitiveScore * 0.2));
    updateStoredPatient({
      cognitiveIndex: updatedCognitive,
      lastActive: "Just now"
    });

    // Post to FastAPI backend for adaptive ML telemetry
    try {
      await api.createSession({
        patient_id: currentPatient.id || "P001",
        activity_type: "Heritage Trail & Safe Wayfinding",
        difficulty_level: difficulty,
        accuracy_pct: accuracy,
        response_time_sec: totalTime,
        errors_count: errorsCount,
        cognitive_score: cognitiveScore,
        is_offline: false
      });
    } catch (err) {
      console.warn("Backend offline, telemetry saved locally in edge DB.");
    } finally {
      setSavingSession(false);
    }

    if (audioAssist) {
      speakText(`Congratulations! Safe path completed with ${accuracy}% spatial navigation accuracy.`, language);
    }
  };

  const getLocalizedName = (l) => {
    if (language === 'as' && l.asName) return l.asName;
    if (language === 'hi' && l.hiName) return l.hiName;
    if (language === 'mni' && l.mniName) return l.mniName;
    if (language === 'kha' && l.khaName) return l.khaName;
    return l.name;
  };

  const getLocalizedClue = (l) => {
    if (language === 'as' && l.asClue) return l.asClue;
    if (language === 'hi' && l.hiClue) return l.hiClue;
    return l.clue;
  };

  return (
    <div className="max-w-5xl mx-auto px-4 py-6 font-sans">
      {/* Game Header & Controls */}
      <div className="flex flex-wrap items-center justify-between gap-4 bg-white p-5 rounded-3xl border border-slate-200 shadow-sm mb-6">
        <div className="flex items-center gap-3">
          <button
            onClick={onBack}
            className="p-2.5 rounded-2xl bg-slate-100 hover:bg-slate-200 text-slate-700 transition"
            title="Return to Home Dashboard"
          >
            <ArrowLeft className="w-5 h-5" />
          </button>
          <div>
            <div className="flex items-center gap-2">
              <h1 className="text-xl font-black text-slate-900 flex items-center gap-2">
                <Compass className="w-6 h-6 text-teal-600 animate-spin-slow" />
                <span>NER Heritage Trail &amp; Wayfinding</span>
              </h1>
              <span className="px-2.5 py-0.5 rounded-full text-xs font-bold bg-teal-50 text-teal-800 border border-teal-200">
                Spatial Orientation
              </span>
            </div>
            <p className="text-xs text-slate-500 font-medium">
              Train hippocampal allocentric memory and prevent elderly wandering through regional cultural landmarks.
            </p>
          </div>
        </div>

        {/* Difficulty Pill Selectors */}
        <div className="flex items-center gap-2">
          {['Easy', 'Medium', 'Advanced'].map(lvl => (
            <button
              key={lvl}
              onClick={() => setDifficulty(lvl)}
              className={`px-3 py-1.5 rounded-xl text-xs font-bold border transition ${
                difficulty === lvl 
                  ? 'bg-teal-600 text-white border-teal-600 shadow-sm' 
                  : 'bg-slate-50 text-slate-600 border-slate-200 hover:bg-slate-100'
              }`}
            >
              {lvl}
            </button>
          ))}
          <button
            onClick={setupGame}
            className="p-2 rounded-xl bg-slate-100 hover:bg-slate-200 text-slate-600 transition"
            title="Restart Trail"
          >
            <RotateCcw className="w-4 h-4" />
          </button>
        </div>
      </div>

      {/* STAGE 1: MEMORIZATION PHASE */}
      {gameState === 'memorize' && (
        <div className="bg-gradient-to-br from-teal-900 to-emerald-950 rounded-3xl p-6 sm:p-8 text-white shadow-xl border border-teal-800 animate-fade-in relative overflow-hidden">
          <div className="absolute top-0 right-0 w-96 h-96 bg-teal-500/10 rounded-full blur-3xl pointer-events-none"></div>

          <div className="flex flex-wrap items-center justify-between gap-4 mb-6">
            <div>
              <span className="text-xs uppercase font-extrabold tracking-wider text-teal-300 flex items-center gap-1.5 mb-1">
                <Eye className="w-4 h-4 text-emerald-300" />
                <span>Phase 1: Memorize Safe Journey Waypoints</span>
              </span>
              <h2 className="text-2xl font-bold text-white">
                {language === 'as' ? expedition.asTitle : language === 'hi' ? expedition.hiTitle : expedition.title}
              </h2>
              <p className="text-teal-200 text-xs mt-1 max-w-xl">
                {expedition.description} Look at the ordered landmarks below carefully before the timer expires.
              </p>
            </div>

            <div className="flex items-center gap-3">
              <div className="bg-white/10 px-4 py-2 rounded-2xl border border-white/20 text-center">
                <span className="text-[10px] uppercase font-bold text-teal-200 block">Starting In</span>
                <span className="text-2xl font-black text-amber-300 font-mono">{memorizeCountdown}s</span>
              </div>
              <button
                onClick={startNavigationPhase}
                className="py-2.5 px-5 bg-emerald-500 hover:bg-emerald-600 text-slate-950 font-bold rounded-2xl text-xs flex items-center gap-2 shadow-lg transition"
              >
                <span>Ready to Navigate</span>
                <ChevronRight className="w-4 h-4" />
              </button>
            </div>
          </div>

          {/* Sequential Route Display */}
          <div className="grid grid-cols-1 sm:grid-cols-3 md:grid-cols-5 gap-3 pt-2">
            {targetLandmarks.map((landmark, idx) => (
              <div 
                key={landmark.id}
                className="bg-white/10 backdrop-blur-md rounded-2xl p-4 border border-white/20 text-center relative flex flex-col justify-between"
              >
                <div className="absolute top-2 left-2 w-6 h-6 rounded-full bg-teal-500 text-slate-950 font-black text-xs flex items-center justify-center">
                  {idx + 1}
                </div>
                <div className="text-4xl my-3">{landmark.emoji}</div>
                <div>
                  <h3 className="font-bold text-sm text-white">{getLocalizedName(landmark)}</h3>
                  <span className="text-[10px] text-teal-300 block font-medium">{landmark.state}</span>
                  <p className="text-[11px] text-teal-100/80 mt-1 line-clamp-2">{getLocalizedClue(landmark)}</p>
                </div>
              </div>
            ))}
          </div>

          <div className="mt-6 flex items-center justify-between text-xs text-teal-300 pt-4 border-t border-white/10">
            <span className="flex items-center gap-1.5">
              <Navigation className="w-4 h-4 text-emerald-400" />
              <span>Route Distance: {targetLandmarks.length} Sacred Regional Checkpoints</span>
            </span>
            <span>Focus on sequential association: Step 1 → Step 2 → Step 3</span>
          </div>
        </div>
      )}

      {/* STAGE 2: ACTIVE NAVIGATION WAYFINDING PHASE */}
      {gameState === 'navigating' && (
        <div className="space-y-6 animate-fade-in">
          {/* Progress Bar & Instructions */}
          <div className="bg-white rounded-3xl p-5 border border-slate-200 shadow-sm flex flex-wrap items-center justify-between gap-4">
            <div>
              <div className="flex items-center gap-2">
                <span className="text-xs font-bold text-slate-400 uppercase tracking-wider">
                  Target Waypoint:
                </span>
                <span className="text-base font-extrabold text-teal-800">
                  Step {currentStepIndex + 1} of {targetLandmarks.length}
                </span>
              </div>
              <p className="text-xs text-slate-600 mt-0.5">
                Next Landmark to find: <strong className="text-slate-900">{getLocalizedName(targetLandmarks[currentStepIndex])}</strong>
              </p>
            </div>

            <div className="flex items-center gap-4">
              <div className="flex items-center gap-2 text-xs font-bold text-slate-600 bg-slate-100 px-3 py-1.5 rounded-xl">
                <Clock className="w-4 h-4 text-teal-600" />
                <span>{elapsedSeconds}s</span>
              </div>
              <div className="flex items-center gap-2 text-xs font-bold text-slate-600 bg-slate-100 px-3 py-1.5 rounded-xl">
                <AlertCircle className="w-4 h-4 text-amber-500" />
                <span>Deviations: {errorsCount}</span>
              </div>
            </div>
          </div>

          {/* Feedback message banner */}
          {feedbackMsg && (
            <div className={`p-3 rounded-2xl text-xs font-bold flex items-center gap-2 transition ${
              feedbackMsg.startsWith('✓') 
                ? 'bg-emerald-50 text-emerald-800 border border-emerald-200' 
                : 'bg-amber-50 text-amber-800 border border-amber-200'
            }`}>
              {feedbackMsg.startsWith('✓') ? <CheckCircle2 className="w-4 h-4 text-emerald-600" /> : <AlertCircle className="w-4 h-4 text-amber-600" />}
              <span>{feedbackMsg}</span>
            </div>
          )}

          {/* Breadcrumb Path Route Completed So Far */}
          <div className="bg-slate-50 p-4 rounded-2xl border border-slate-200">
            <span className="text-[11px] font-bold text-slate-400 uppercase tracking-wider block mb-2">
              Safe Path Established So Far:
            </span>
            <div className="flex flex-wrap items-center gap-2">
              {selectedSequence.map((l, i) => (
                <div key={l.id} className="flex items-center gap-2">
                  <span className="px-3 py-1 rounded-xl bg-emerald-100 text-emerald-900 font-bold text-xs flex items-center gap-1 border border-emerald-200">
                    <CheckCircle2 className="w-3.5 h-3.5 text-emerald-600" />
                    <span>{l.emoji} {getLocalizedName(l)}</span>
                  </span>
                  {i < targetLandmarks.length - 1 && (
                    <ChevronRight className="w-4 h-4 text-slate-300" />
                  )}
                </div>
              ))}
              {selectedSequence.length < targetLandmarks.length && (
                <span className="px-3 py-1 rounded-xl bg-amber-50 border border-dashed border-amber-300 text-amber-800 font-bold text-xs animate-pulse">
                  ? Pending Checkpoint {selectedSequence.length + 1}
                </span>
              )}
            </div>
          </div>

          {/* Scrambled Landmarks Grid */}
          <div className="grid grid-cols-2 sm:grid-cols-3 gap-4">
            {shuffledLandmarks.map((landmark) => {
              const isAlreadySelected = selectedSequence.some(s => s.id === landmark.id);
              return (
                <button
                  key={landmark.id}
                  disabled={isAlreadySelected}
                  onClick={() => handleLandmarkSelect(landmark)}
                  className={`p-5 rounded-3xl border-2 text-left transition-all relative flex flex-col justify-between min-h-[160px] ${
                    isAlreadySelected
                      ? 'bg-emerald-50 border-emerald-300 opacity-60 cursor-not-allowed'
                      : isErrorShake
                      ? 'bg-white border-slate-200 hover:border-teal-500 hover:shadow-md animate-shake'
                      : 'bg-white border-slate-200 hover:border-teal-500 hover:shadow-lg hover:-translate-y-0.5'
                  }`}
                >
                  <div className="flex items-center justify-between">
                    <span className="text-4xl">{landmark.emoji}</span>
                    <span className="text-[10px] font-bold px-2 py-0.5 rounded-full bg-slate-100 text-slate-600">
                      {landmark.state}
                    </span>
                  </div>

                  <div>
                    <h4 className="font-extrabold text-base text-slate-900 mt-3">
                      {getLocalizedName(landmark)}
                    </h4>
                    <p className="text-xs text-slate-500 mt-1 line-clamp-2">
                      {getLocalizedClue(landmark)}
                    </p>
                  </div>

                  <div className="mt-3 pt-2 border-t border-slate-100 flex items-center justify-between text-[11px] text-teal-700 font-medium">
                    <span className="flex items-center gap-1">
                      <MapPin className="w-3 h-3 text-teal-500" />
                      <span>{landmark.direction}</span>
                    </span>
                    {isAlreadySelected && <span className="font-bold text-emerald-600">Visited ✓</span>}
                  </div>
                </button>
              );
            })}
          </div>
        </div>
      )}

      {/* STAGE 3: MISSION COMPLETION & CLINICAL SUMMARY */}
      {gameState === 'completed' && (
        <div className="bg-white rounded-3xl p-8 border border-slate-200 shadow-xl text-center max-w-xl mx-auto space-y-6 animate-scale-up">
          <div className="w-20 h-20 bg-gradient-to-tr from-teal-500 to-emerald-400 rounded-3xl flex items-center justify-center mx-auto text-white shadow-lg shadow-teal-500/30">
            <Award className="w-10 h-10" />
          </div>

          <div>
            <span className="text-xs font-bold uppercase tracking-wider text-teal-600 block mb-1">
              Topographical Wayfinding Certified
            </span>
            <h2 className="text-2xl font-black text-slate-900">
              Safe Journey Completed!
            </h2>
            <p className="text-xs text-slate-600 mt-1">
              You preserved the sacred Northeast heritage trail without losing your way. Excellent hippocampal recall!
            </p>
          </div>

          {/* Performance scorecard */}
          <div className="grid grid-cols-3 gap-3 bg-slate-50 p-4 rounded-2xl border border-slate-200 text-center">
            <div>
              <span className="text-[10px] uppercase font-bold text-slate-400 block">Wayfinding Accuracy</span>
              <span className="text-xl font-black text-emerald-600">
                {Math.max(50, Math.min(100, Math.round((targetLandmarks.length / (targetLandmarks.length + errorsCount)) * 100)))}%
              </span>
            </div>
            <div>
              <span className="text-[10px] uppercase font-bold text-slate-400 block">Trail Latency</span>
              <span className="text-xl font-black text-teal-800">{elapsedSeconds}s</span>
            </div>
            <div>
              <span className="text-[10px] uppercase font-bold text-slate-400 block">Deviations</span>
              <span className="text-xl font-black text-slate-700">{errorsCount}</span>
            </div>
          </div>

          <div className="p-3 bg-teal-50 border border-teal-200 rounded-2xl text-left text-xs flex items-center gap-3">
            <ShieldCheck className="w-5 h-5 text-teal-600 shrink-0" />
            <div className="text-teal-900">
              <strong>Clinical AI Diagnostics Updated:</strong> Session telemetry sent to central Random Forest classifier. Preserved allocentric memory markers logged.
            </div>
          </div>

          <div className="flex flex-col sm:flex-row gap-3 pt-2">
            <button
              onClick={setupGame}
              className="flex-1 py-3 px-4 bg-teal-700 hover:bg-teal-800 text-white font-bold rounded-2xl text-xs flex items-center justify-center gap-2 shadow-sm transition"
            >
              <RotateCcw className="w-4 h-4" />
              <span>Retrace Another Trail</span>
            </button>
            <button
              onClick={onViewCaregiver}
              className="py-3 px-4 bg-slate-100 hover:bg-slate-200 text-slate-700 font-bold rounded-2xl text-xs transition"
            >
              <span>View Clinical Telemetry</span>
            </button>
            <button
              onClick={onBack}
              className="py-3 px-4 bg-slate-100 hover:bg-slate-200 text-slate-700 font-bold rounded-2xl text-xs transition"
            >
              <span>Home</span>
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
