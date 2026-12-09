// Speech Recognition & Synthesis Service for MindSaathi

export const SAMPLE_VOICE_COMMANDS = [
  { text: "Remind me to take my medicine at 8:00 PM", category: "reminder", label: "💊 Add Medicine Reminder" },
  { text: "What is my next game today?", category: "game", label: "🧠 Next Activity" },
  { text: "How is my memory score today?", category: "score", label: "📊 Check Memory Score" },
  { text: "I just drank a glass of water", category: "hydration", label: "💧 Log Water Glass" },
  { text: "Call my daughter Ritu", category: "emergency", label: "📞 Call Caregiver" }
];

export function speakText(text, lang = 'en-IN') {
  if (!('speechSynthesis' in window)) {
    console.warn("Speech synthesis not supported in this browser.");
    return;
  }
  
  window.speechSynthesis.cancel(); // stop any active speech
  const utterance = new SpeechSynthesisUtterance(text);
  utterance.rate = 0.88; // gently paced for elderly comprehension
  utterance.pitch = 1.05; // warm, reassuring tone
  
  if (lang.startsWith('hi')) {
    utterance.lang = 'hi-IN';
  } else if (lang.startsWith('as')) {
    utterance.lang = 'as-IN';
  } else {
    utterance.lang = 'en-IN';
  }

  window.speechSynthesis.speak(utterance);
}

export function parseVoiceIntent(query) {
  const q = query.toLowerCase();

  if (q.includes("medicine") || q.includes("dawai") || q.includes("tablet") || q.includes("ঔষধ")) {
    return {
      type: "reminder_created",
      reply: "I have added your medicine reminder for 8:00 PM. Remember to drink a glass of lukewarm water with it.",
      actionData: { title: "Evening Medication", time: "08:00 PM", category: "medication" }
    };
  }

  if (q.includes("game") || q.includes("activity") || q.includes("khel") || q.includes("খেল")) {
    return {
      type: "navigate_game",
      reply: "Your recommended activity is the Cultural Memory Match featuring Kaziranga and Assam heritage symbols. Let's start!",
      actionData: { target: "game" }
    };
  }

  if (q.includes("score") || q.includes("memory") || q.includes("progress") || q.includes("স্কোৰ")) {
    return {
      type: "info_score",
      reply: "Your current cognitive wellness index is 84 out of 100. Your visual memory has improved by 6% this week. Great progress!",
      actionData: { score: 84 }
    };
  }

  if (q.includes("water") || q.includes("hydration") || q.includes("paani") || q.includes("পানী")) {
    return {
      type: "log_water",
      reply: "Wonderful! I have logged one glass of fresh water for you. Keep staying hydrated and refreshed!",
      actionData: { glasses: 1 }
    };
  }

  if (q.includes("call") || q.includes("daughter") || q.includes("caregiver") || q.includes("ritu") || q.includes("ফোন")) {
    return {
      type: "call_caregiver",
      reply: "Connecting to your daughter, Ritu Baruah. Sending a high-priority wellness alert to her phone now.",
      actionData: { contact: "Ritu Baruah" }
    };
  }

  return {
    type: "general",
    reply: `I heard: "${query}". I am here with you, Bhaben. Would you like to play your memory game or check your daily reminders?`,
    actionData: null
  };
}

export function createSpeechRecognizer(onResult, onError) {
  const SpeechRecognition = window.SpeechRecognition || window.webkitSpeechRecognition;
  if (!SpeechRecognition) return null;

  const recognizer = new SpeechRecognition();
  recognizer.continuous = false;
  recognizer.interimResults = false;
  recognizer.lang = 'en-IN';

  recognizer.onresult = (event) => {
    const transcript = event.results[0][0].transcript;
    onResult(transcript);
  };

  recognizer.onerror = (event) => {
    if (onError) onError(event.error);
  };

  return recognizer;
}
