// Storage Service - Offline-First Local Cache & Cloud Sync for MindSaathi
import { INITIAL_PATIENT, INITIAL_SESSIONS, INITIAL_REMINDERS, INITIAL_ALERTS } from './mockData';

const KEYS = {
  PATIENT: "mindsaathi_patient_data",
  SESSIONS: "mindsaathi_sessions_history",
  REMINDERS: "mindsaathi_reminders_list",
  ALERTS: "mindsaathi_alerts_feed",
  OFFLINE_MODE: "mindsaathi_offline_mode",
  OFFLINE_QUEUE: "mindsaathi_offline_sync_queue",
};

export function getStoredPatient() {
  const data = localStorage.getItem(KEYS.PATIENT);
  if (!data) {
    if (localStorage.getItem('mindsaathi_is_demo') === 'true') {
      localStorage.setItem(KEYS.PATIENT, JSON.stringify(INITIAL_PATIENT));
      return INITIAL_PATIENT;
    }
    const blankPatient = {
      id: "P-NEW",
      name: "New Patient",
      age: 70,
      state: "Assam",
      location: "Guwahati, Assam",
      condition: "Cognitive Baseline Assessment",
      caregiverName: "Primary Caregiver",
      caregiverPhone: "+91 98765 43210",
      cognitiveIndex: 0,
      cognitive_index: 0,
      adherenceRate: 0,
      adherence_rate: 0,
      waterGlassesToday: 0,
      water_glasses: 0,
      waterGoal: 8,
      currentLevel: "Evaluating",
      dailyMood: "Calm & Alert",
      isFreshAccount: true,
      isDemo: false
    };
    return blankPatient;
  }
  try {
    return JSON.parse(data);
  } catch {
    return INITIAL_PATIENT;
  }
}

export function updateStoredPatient(updates) {
  const current = getStoredPatient();
  const updated = { ...current, ...updates };
  localStorage.setItem(KEYS.PATIENT, JSON.stringify(updated));
  return updated;
}

export function getStoredSessions() {
  const data = localStorage.getItem(KEYS.SESSIONS);
  if (data !== null) {
    try {
      return JSON.parse(data);
    } catch {
      return [];
    }
  }
  if (localStorage.getItem('mindsaathi_is_demo') === 'true') {
    localStorage.setItem(KEYS.SESSIONS, JSON.stringify(INITIAL_SESSIONS));
    return INITIAL_SESSIONS;
  }
  return [];
}

export function saveNewSession(sessionRecord) {
  const sessions = getStoredSessions();
  const isOffline = isOfflineMode();
  
  const recordWithMeta = {
    ...sessionRecord,
    id: `SES-${Date.now().toString().slice(-4)}`,
    date: "Just Now (Live)",
    timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
    offline: isOffline,
  };

  const updatedSessions = [recordWithMeta, ...sessions];
  localStorage.setItem(KEYS.SESSIONS, JSON.stringify(updatedSessions));

  // If offline, add to pending sync queue
  if (isOffline) {
    const queue = getPendingQueue();
    queue.push(recordWithMeta);
    localStorage.setItem(KEYS.OFFLINE_QUEUE, JSON.stringify(queue));
  } else {
    // Generate caregiver alert immediately
    addAlert({
      id: `ALT-${Date.now().toString().slice(-4)}`,
      type: "positive",
      timestamp: "Just Now",
      title: `Completed ${sessionRecord.activity}`,
      message: `Score: ${sessionRecord.cognitiveScore}% (Accuracy: ${sessionRecord.accuracy}%, Latency: ${sessionRecord.responseTime}s). Recommended: ${sessionRecord.level}.`,
      source: "AI Adaptive Engine"
    });
  }

  // Update patient's current difficulty and cognitive index
  updateStoredPatient({
    currentLevel: sessionRecord.level,
    cognitiveIndex: sessionRecord.cognitiveScore
  });

  return recordWithMeta;
}

export function getStoredReminders() {
  const data = localStorage.getItem(KEYS.REMINDERS);
  if (data !== null) {
    try {
      return JSON.parse(data);
    } catch {
      return [];
    }
  }
  if (localStorage.getItem('mindsaathi_is_demo') === 'true') {
    localStorage.setItem(KEYS.REMINDERS, JSON.stringify(INITIAL_REMINDERS));
    return INITIAL_REMINDERS;
  }
  return [];
}

export function toggleReminderCompletion(id) {
  const reminders = getStoredReminders();
  const updated = reminders.map(r => r.id === id ? { ...r, completed: !r.completed } : r);
  localStorage.setItem(KEYS.REMINDERS, JSON.stringify(updated));
  return updated;
}

export function addNewReminder(reminderData) {
  const reminders = getStoredReminders();
  const newReminder = {
    id: `REM-${Date.now().toString().slice(-4)}`,
    ...reminderData,
    completed: false
  };
  const updated = [...reminders, newReminder];
  localStorage.setItem(KEYS.REMINDERS, JSON.stringify(updated));
  return updated;
}

export function deleteReminder(id) {
  const reminders = getStoredReminders();
  const updated = reminders.filter(r => r.id !== id);
  localStorage.setItem(KEYS.REMINDERS, JSON.stringify(updated));
  return updated;
}

export function resetStorageForNewUser(userData) {
  const isCaregiver = userData.role === 'caregiver';
  const isDoctor = userData.role === 'doctor';

  const freshPatient = {
    ...userData,
    name: isCaregiver ? (userData.patientName || "Assigned Patient") : (userData.name || userData.fullName || "Patient"),
    caregiverName: isCaregiver ? (userData.caregiverName || userData.fullName || userData.name) : (userData.caregiverName || "Primary Caregiver"),
    caregiverPhone: userData.caregiverPhone || userData.phone || "+91 98765 43210",
    condition: userData.condition || (isCaregiver ? "Early Memory Loss Support" : "Cognitive Assessment & Therapy"),
    cognitiveIndex: 0,
    cognitive_index: 0,
    adherenceRate: 0,
    adherence_rate: 0,
    waterGlassesToday: 0,
    water_glasses: 0,
    waterGoal: 8,
    currentLevel: "Evaluating",
    dailyMood: "Calm & Alert",
    isFreshAccount: true,
    isDemo: false
  };
  localStorage.setItem(KEYS.PATIENT, JSON.stringify(freshPatient));
  localStorage.setItem(KEYS.REMINDERS, JSON.stringify([]));
  localStorage.setItem(KEYS.SESSIONS, JSON.stringify([]));
  localStorage.setItem(KEYS.ALERTS, JSON.stringify([]));
  localStorage.removeItem('mindsaathi_is_demo');
  return freshPatient;
}

export function loadDemoData() {
  localStorage.setItem(KEYS.PATIENT, JSON.stringify(INITIAL_PATIENT));
  localStorage.setItem(KEYS.REMINDERS, JSON.stringify(INITIAL_REMINDERS));
  localStorage.setItem(KEYS.SESSIONS, JSON.stringify(INITIAL_SESSIONS));
  localStorage.setItem(KEYS.ALERTS, JSON.stringify(INITIAL_ALERTS));
  localStorage.setItem('mindsaathi_is_demo', 'true');
  return INITIAL_PATIENT;
}

export function getStoredAlerts() {
  const data = localStorage.getItem(KEYS.ALERTS);
  if (data !== null) {
    try {
      return JSON.parse(data);
    } catch {
      return [];
    }
  }
  if (localStorage.getItem('mindsaathi_is_demo') === 'true') {
    localStorage.setItem(KEYS.ALERTS, JSON.stringify(INITIAL_ALERTS));
    return INITIAL_ALERTS;
  }
  return [];
}

export function addAlert(alert) {
  const alerts = getStoredAlerts();
  const updated = [alert, ...alerts];
  localStorage.setItem(KEYS.ALERTS, JSON.stringify(updated));
  return updated;
}

export function isOfflineMode() {
  const val = localStorage.getItem(KEYS.OFFLINE_MODE);
  return val === "true";
}

export function setOfflineMode(enabled) {
  localStorage.setItem(KEYS.OFFLINE_MODE, enabled ? "true" : "false");
  return enabled;
}

export function getPendingQueue() {
  const data = localStorage.getItem(KEYS.OFFLINE_QUEUE);
  if (!data) return [];
  try {
    return JSON.parse(data);
  } catch {
    return [];
  }
}

export function clearPendingQueue() {
  localStorage.setItem(KEYS.OFFLINE_QUEUE, JSON.stringify([]));
}

export async function simulateCloudSync() {
  const queue = getPendingQueue();
  if (queue.length === 0) return { count: 0, message: "No offline records pending." };

  // Mark pending sessions as online in local history
  const sessions = getStoredSessions().map(s => ({ ...s, offline: false }));
  localStorage.setItem(KEYS.SESSIONS, JSON.stringify(sessions));

  // Post alerts for synced sessions
  addAlert({
    id: `ALT-${Date.now().toString().slice(-4)}`,
    type: "info",
    timestamp: "Just Now",
    title: "Offline Batch Synced",
    message: `${queue.length} cognitive session(s) recorded in remote NER zone synced to central Caregiver cloud.`,
    source: "Sync Daemon"
  });

  clearPendingQueue();
  return { count: queue.length, message: `Successfully synchronized ${queue.length} offline session packet(s)!` };
}
