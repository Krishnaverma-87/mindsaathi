import React, { useState, useEffect } from 'react';
import { 
  Mic, 
  MicOff, 
  Volume2, 
  X, 
  Sparkles, 
  CheckCircle2, 
  MessageSquare,
  HelpCircle,
  PhoneCall,
  Bell
} from 'lucide-react';
import { 
  SAMPLE_VOICE_COMMANDS, 
  speakText, 
  parseVoiceIntent, 
  createSpeechRecognizer 
} from '../../services/speechService';
import { 
  addNewReminder, 
  updateStoredPatient, 
  getStoredPatient, 
  addAlert 
} from '../../services/storageService';
import { api } from '../../services/apiClient';

export default function VoiceAssistantModal({ 
  onClose, 
  onNavigateGame, 
  onDataUpdated, 
  audioAssist, 
  language, 
  t 
}) {
  const [isListening, setIsListening] = useState(false);
  const [transcript, setTranscript] = useState('');
  const [responseMsg, setResponseMsg] = useState('');
  const [actionDone, setActionDone] = useState(null);
  const [recognizer, setRecognizer] = useState(null);

  useEffect(() => {
    // Setup Web Speech API if supported
    const rec = createSpeechRecognizer(
      (text) => {
        setIsListening(false);
        setTranscript(text);
        processVoiceInput(text);
      },
      (err) => {
        setIsListening(false);
        console.warn("Speech recognition error:", err);
      }
    );
    setRecognizer(rec);

    // Initial greeting
    const welcome = "Hello Bhaben! I am your MindSaathi voice companion. How can I help you today?";
    setResponseMsg(welcome);
    if (audioAssist) {
      speakText(welcome, language);
    }
  }, []);

  const toggleListening = () => {
    if (isListening) {
      if (recognizer) recognizer.stop();
      setIsListening(false);
    } else {
      setTranscript('');
      setResponseMsg('Listening to your voice... Speak now.');
      if (recognizer) {
        try {
          recognizer.start();
          setIsListening(true);
        } catch (e) {
          console.error(e);
          simulateListening();
        }
      } else {
        simulateListening();
      }
    }
  };

  const simulateListening = () => {
    setIsListening(true);
    setTimeout(() => {
      setIsListening(false);
      const randomCmd = SAMPLE_VOICE_COMMANDS[0].text;
      setTranscript(randomCmd);
      processVoiceInput(randomCmd);
    }, 2500);
  };

  const processVoiceInput = (text) => {
    const intent = parseVoiceIntent(text);
    setResponseMsg(intent.reply);
    setActionDone(intent.type);

    if (audioAssist) {
      speakText(intent.reply, language);
    }

    // Execute actions
    if (intent.type === "reminder_created") {
      addNewReminder({
        title: "Evening Medication (Added via Voice)",
        time: "08:00 PM",
        category: "medication",
        dosage: "1 tablet with lukewarm water",
        audioText: "Take your evening medication scheduled by your voice command."
      });
      if (onDataUpdated) onDataUpdated();
    } else if (intent.type === "log_water") {
      const patient = getStoredPatient();
      const current = patient.waterGlassesToday ?? patient.water_glasses ?? 0;
      const goal = patient.waterGoal ?? patient.water_goal ?? 8;
      const newGlasses = Math.min(goal, current + 1);
      updateStoredPatient({ waterGlassesToday: newGlasses, water_glasses: newGlasses });
      if (patient.id) {
        api.updatePatient(patient.id, { water_glasses: newGlasses }).catch(() => {});
      }
      if (onDataUpdated) onDataUpdated();
    } else if (intent.type === "call_caregiver") {
      addAlert({
        id: `ALT-VOICE-${Date.now().toString().slice(-4)}`,
        type: "warning",
        timestamp: "Just Now",
        title: "Patient Requested Call via Voice",
        message: "Bhaben used voice command: 'Call my daughter Ritu'. Prompt call advised.",
        source: "Voice Companion"
      });
      if (onDataUpdated) onDataUpdated();
    } else if (intent.type === "navigate_game") {
      setTimeout(() => {
        onClose();
        if (onNavigateGame) onNavigateGame();
      }, 1500);
    }
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/60 backdrop-blur-sm animate-fade-in">
      <div className="bg-white rounded-3xl max-w-lg w-full p-6 md:p-8 shadow-2xl border-4 border-teal-500/20 relative">
        {/* Close Button */}
        <button
          onClick={onClose}
          className="absolute top-4 right-4 p-2 rounded-full bg-slate-100 hover:bg-slate-200 text-slate-600 transition-all"
        >
          <X className="w-5 h-5" />
        </button>

        {/* Title */}
        <div className="text-center mb-6">
          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-teal-50 border border-teal-200 text-teal-800 text-xs font-bold mb-2">
            <Sparkles className="w-3.5 h-3.5 text-teal-600" />
            <span>Multilingual Voice AI</span>
          </div>
          <h2 className="text-2xl font-extrabold text-slate-800">
            {t.voiceAssistantBtn || "Talk to Saathi"}
          </h2>
          <p className="text-xs text-slate-500 mt-1">
            Speak naturally in English, Hindi, or Assamese
          </p>
        </div>

        {/* Main Animated Mic Interaction */}
        <div className="flex flex-col items-center justify-center my-6">
          <div className="relative">
            {isListening && (
              <div className="absolute inset-0 rounded-full bg-teal-400 animate-ping opacity-30"></div>
            )}
            <button
              onClick={toggleListening}
              className={`w-28 h-28 rounded-full flex flex-col items-center justify-center text-white shadow-xl transition-all duration-300 ${
                isListening
                  ? 'bg-gradient-to-tr from-rose-500 to-red-600 scale-105 shadow-rose-500/40'
                  : 'bg-gradient-to-tr from-teal-600 to-emerald-500 hover:scale-105 shadow-teal-600/30'
              }`}
            >
              {isListening ? (
                <>
                  <MicOff className="w-10 h-10 animate-pulse" />
                  <span className="text-[10px] font-bold uppercase mt-1">Stop</span>
                </>
              ) : (
                <>
                  <Mic className="w-10 h-10" />
                  <span className="text-[10px] font-bold uppercase mt-1">Tap to Speak</span>
                </>
              )}
            </button>
          </div>

          <span className="text-xs font-bold text-slate-500 mt-3">
            {isListening ? "Listening... (or choose prompt below)" : "Tap the microphone to speak"}
          </span>
        </div>

        {/* Live Conversation Display */}
        <div className="bg-slate-50 rounded-2xl p-4 border border-slate-200 mb-6 space-y-3">
          {transcript && (
            <div className="flex items-start gap-2 text-xs">
              <span className="bg-slate-200 text-slate-700 font-bold px-2 py-0.5 rounded-md">
                You:
              </span>
              <p className="text-slate-800 font-medium italic pt-0.5">
                "{transcript}"
              </p>
            </div>
          )}

          <div className="flex items-start gap-2 text-xs">
            <span className="bg-teal-600 text-white font-bold px-2 py-0.5 rounded-md shrink-0">
              Saathi:
            </span>
            <p className="text-slate-800 font-semibold leading-relaxed pt-0.5">
              {responseMsg}
            </p>
          </div>

          {actionDone && (
            <div className="flex items-center gap-1.5 text-[11px] font-bold text-emerald-700 bg-emerald-50 p-2 rounded-lg border border-emerald-200">
              <CheckCircle2 className="w-3.5 h-3.5" />
              <span>
                {actionDone === 'reminder_created' && "Medicine reminder scheduled for 8:00 PM!"}
                {actionDone === 'log_water' && "Water intake recorded in daily wellness!"}
                {actionDone === 'call_caregiver' && "High-priority notification dispatched to Ritu Baruah!"}
                {actionDone === 'info_score' && "Cognitive performance index retrieved!"}
                {actionDone === 'navigate_game' && "Opening your Cultural Memory Match..."}
              </span>
            </div>
          )}
        </div>

        {/* Quick Demo Voice Prompts (Essential for SIH presentations) */}
        <div>
          <span className="text-xs font-bold text-slate-500 block mb-2">
            💡 Quick Demo Queries (Click to test without speaking):
          </span>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
            {SAMPLE_VOICE_COMMANDS.map((cmd, i) => (
              <button
                key={i}
                onClick={() => {
                  setTranscript(cmd.text);
                  processVoiceInput(cmd.text);
                }}
                className="text-left text-xs bg-white hover:bg-teal-50 border border-slate-200 hover:border-teal-300 p-2.5 rounded-xl font-medium text-slate-700 transition-all flex items-center justify-between"
              >
                <span>{cmd.label}</span>
                <Sparkles className="w-3 h-3 text-teal-500 shrink-0 ml-1" />
              </button>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
