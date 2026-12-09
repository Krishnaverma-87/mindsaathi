import React, { useState, useEffect } from 'react';
import Header from './components/Header';
import OfflineBanner from './components/common/OfflineBanner';
import ElderlyHome from './components/ElderlyView/ElderlyHome';
import MemoryGame from './components/ElderlyView/MemoryGame';
import SoundObjectGame from './components/ElderlyView/SoundObjectGame';
import RhythmSequenceGame from './components/ElderlyView/RhythmSequenceGame';
import HeritageTrailGame from './components/ElderlyView/HeritageTrailGame';
import VoiceAssistantModal from './components/ElderlyView/VoiceAssistantModal';
import RemindersModal from './components/ElderlyView/RemindersModal';
import AuthModal from './components/Auth/AuthModal';
import MMSEModal from './components/Clinical/MMSEModal';
import ClinicalReportModal from './components/Clinical/ClinicalReportModal';
import CaregiverDashboard from './components/CaregiverView/CaregiverDashboard';
import HealthWorkerDashboard from './components/HealthWorkerView/HealthWorkerDashboard';
import AdminDashboard from './components/AdminView/AdminDashboard';
import AIInspectorModal from './components/AIEngineView/AIInspectorModal';
import EditProfileModal from './components/common/EditProfileModal';

import { translations } from './services/i18n';
import { 
  getStoredPatient, 
  isOfflineMode, 
  setOfflineMode,
  getStoredSessions 
} from './services/storageService';
import { api } from './services/apiClient';

export default function App() {
  const urlParams = typeof window !== 'undefined' ? new URLSearchParams(window.location.search) : null;
  const initialRole = urlParams?.get('role') || 'elderly';
  const initialScreen = urlParams?.get('screen') || 'home';
  const initialVoice = urlParams?.get('voice') === 'true';
  const initialReminders = urlParams?.get('reminders') === 'true';
  const initialEditProfile = urlParams?.get('profile') === 'true';
  const bypassAuth = urlParams?.get('noauth') === 'true' || !!urlParams?.get('role') || !!urlParams?.get('screen');

  const [activeRole, setActiveRole] = useState(initialRole); // 'elderly' | 'caregiver' | 'healthworker' | 'admin'
  const [isOffline, setIsOfflineState] = useState(isOfflineMode());
  const [isBackendOnline, setIsBackendOnline] = useState(false);
  const [textSize, setTextSize] = useState('normal'); // 'normal' | 'large' | 'xlarge'
  const [highContrast, setHighContrast] = useState(false);
  const [audioAssist, setAudioAssist] = useState(true);
  const [language, setLanguage] = useState('en'); // 'en' | 'hi' | 'as' | 'mni' | 'kha'

  const [elderlyScreen, setElderlyScreen] = useState(initialScreen); // 'home' | 'game-memory' | 'game-detective' | 'game-rhythm'
  const [isVoiceOpen, setIsVoiceOpen] = useState(initialVoice);
  const [isRemindersOpen, setIsRemindersOpen] = useState(initialReminders);
  // Guarantee Sign In / Account Creation modal displays in front on first open unless URL overrides
  const [isAuthModalOpen, setIsAuthModalOpen] = useState(!bypassAuth && sessionStorage.getItem('mindsaathi_session_active') !== 'true');
  const [isEditProfileOpen, setIsEditProfileOpen] = useState(initialEditProfile);
  const [isMMSEOpen, setIsMMSEOpen] = useState(false);
  const [isReportOpen, setIsReportOpen] = useState(false);
  const [isAIInspectorOpen, setIsAIInspectorOpen] = useState(false);
  const [refreshKey, setRefreshKey] = useState(0);

  const [patient, setPatient] = useState(getStoredPatient());
  const [sessions, setSessions] = useState(getStoredSessions());
  const [authUser, setAuthUser] = useState(api.getSavedAuthUser());

  const t = translations[language] || translations.en;

  // Poll backend health and sync on mount without overwriting fresh user data
  useEffect(() => {
    async function checkServer() {
      const online = await api.checkHealth();
      setIsBackendOnline(online);
      if (online) {
        const stored = getStoredPatient();
        const isDemo = localStorage.getItem('mindsaathi_is_demo') === 'true';

        // Only sync P001 from backend if evaluator explicitly selected Demo Mode
        if (isDemo) {
          const livePatient = await api.getPatient("P001");
          if (livePatient) {
            const merged = {
              ...livePatient,
              waterGlassesToday: Math.max(livePatient.waterGlassesToday ?? 0, stored?.waterGlassesToday ?? 0),
              water_glasses: Math.max(livePatient.water_glasses ?? 0, stored?.water_glasses ?? 0),
            };
            setPatient(merged);
          }
          const liveSessions = await api.getSessions("P001");
          if (liveSessions && liveSessions.length > 0) setSessions(liveSessions);
        } else if (stored && stored.id && stored.id !== "P001" && stored.id !== "P-NEW") {
          // If custom patient id exists on backend, sync that specific patient
          const livePatient = await api.getPatient(stored.id);
          if (livePatient) setPatient(livePatient);
        }
      }
    }
    checkServer();
    const interval = setInterval(checkServer, 12000);
    return () => clearInterval(interval);
  }, []);

  const triggerDataRefresh = () => {
    setPatient(getStoredPatient());
    setSessions(getStoredSessions());
    setAuthUser(api.getSavedAuthUser());
    setRefreshKey(k => k + 1);
  };

  const handleLogout = () => {
    sessionStorage.removeItem('mindsaathi_session_active');
    api.logout();
    setAuthUser(null);
    setIsAuthModalOpen(true);
    triggerDataRefresh();
  };

  const handleToggleOffline = (val) => {
    setOfflineMode(val);
    setIsOfflineState(val);
  };

  const getTextScaleClass = () => {
    if (textSize === 'xlarge') return 'text-scale-xlarge';
    if (textSize === 'large') return 'text-scale-large';
    return 'text-scale-normal';
  };

  return (
    <div className={`min-h-screen flex flex-col font-sans transition-colors ${getTextScaleClass()} ${highContrast ? 'high-contrast' : ''}`}>
      {/* Universal Institutional Header */}
      <Header
        activeRole={activeRole}
        setActiveRole={setActiveRole}
        isOffline={isOffline}
        setIsOffline={handleToggleOffline}
        isBackendOnline={isBackendOnline}
        textSize={textSize}
        setTextSize={setTextSize}
        highContrast={highContrast}
        setHighContrast={setHighContrast}
        audioAssist={audioAssist}
        setAudioAssist={setAudioAssist}
        language={language}
        setLanguage={setLanguage}
        patient={patient}
        authUser={authUser}
        onLogout={handleLogout}
        onOpenAuthModal={() => setIsAuthModalOpen(true)}
        onOpenEditProfile={() => setIsEditProfileOpen(true)}
        onOpenAdmin={() => setActiveRole('admin')}
        t={t}
      />

      {/* Offline Status & Sync Banner */}
      <OfflineBanner
        isOffline={isOffline}
        onSyncComplete={triggerDataRefresh}
        t={t}
      />

      {/* Main Content Body */}
      <main className="flex-1 pb-16">
        {/* ROLE 1: ELDERLY EXPERIENCE */}
        {activeRole === 'elderly' && (
          <>
            {elderlyScreen === 'home' && (
              <ElderlyHome
                patient={patient}
                onStartGame={(gameKey) => setElderlyScreen(gameKey)}
                onOpenVoice={() => setIsVoiceOpen(true)}
                onOpenReminders={() => setIsRemindersOpen(true)}
                onOpenProfile={() => setIsAuthModalOpen(true)}
                onOpenEditProfile={() => setIsEditProfileOpen(true)}
                onOpenMMSE={() => setIsMMSEOpen(true)}
                audioAssist={audioAssist}
                language={language}
                t={t}
                onDataUpdated={triggerDataRefresh}
              />
            )}

            {/* GAME 1: CULTURAL MEMORY MATCH */}
            {elderlyScreen === 'game-memory' && (
              <MemoryGame
                initialDifficulty={patient.currentLevel || "Medium"}
                onBack={() => setElderlyScreen('home')}
                onViewCaregiver={() => {
                  setElderlyScreen('home');
                  setActiveRole('caregiver');
                  triggerDataRefresh();
                }}
                audioAssist={audioAssist}
                language={language}
                t={t}
              />
            )}

            {/* GAME 2: CULTURAL SOUND & OBJECT DETECTIVE */}
            {elderlyScreen === 'game-detective' && (
              <SoundObjectGame
                initialDifficulty={patient.currentLevel || "Medium"}
                onBack={() => setElderlyScreen('home')}
                onViewCaregiver={() => {
                  setElderlyScreen('home');
                  setActiveRole('caregiver');
                  triggerDataRefresh();
                }}
                audioAssist={audioAssist}
                language={language}
                t={t}
              />
            )}

            {/* GAME 3: SACRED RHYTHM & SEQUENCE */}
            {elderlyScreen === 'game-rhythm' && (
              <RhythmSequenceGame
                initialDifficulty={patient.currentLevel || "Medium"}
                onBack={() => setElderlyScreen('home')}
                onViewCaregiver={() => {
                  setElderlyScreen('home');
                  setActiveRole('caregiver');
                  triggerDataRefresh();
                }}
                audioAssist={audioAssist}
                language={language}
                t={t}
              />
            )}

            {/* GAME 4: NER HERITAGE TRAIL & SAFE WAYFINDING */}
            {elderlyScreen === 'game-trail' && (
              <HeritageTrailGame
                initialDifficulty={patient.currentLevel || "Medium"}
                onBack={() => setElderlyScreen('home')}
                onViewCaregiver={() => {
                  setElderlyScreen('home');
                  setActiveRole('caregiver');
                  triggerDataRefresh();
                }}
                audioAssist={audioAssist}
                language={language}
                t={t}
              />
            )}

            {/* Modals for Elderly */}
            {isVoiceOpen && (
              <VoiceAssistantModal
                onClose={() => setIsVoiceOpen(false)}
                onNavigateGame={() => {
                  setIsVoiceOpen(false);
                  setElderlyScreen('game-memory');
                }}
                onDataUpdated={triggerDataRefresh}
                audioAssist={audioAssist}
                language={language}
                t={t}
              />
            )}

            {isRemindersOpen && (
              <RemindersModal
                onClose={() => setIsRemindersOpen(false)}
                audioAssist={audioAssist}
                language={language}
                t={t}
                onDataUpdated={triggerDataRefresh}
              />
            )}
          </>
        )}

        {/* ROLE 2: CAREGIVER PORTAL */}
        {activeRole === 'caregiver' && (
          <CaregiverDashboard
            key={refreshKey}
            t={t}
            onDataUpdated={triggerDataRefresh}
            onInspectAI={() => setIsAIInspectorOpen(true)}
            onOpenReport={() => setIsReportOpen(true)}
            onOpenMMSE={() => setIsMMSEOpen(true)}
            onOpenEditProfile={() => setIsEditProfileOpen(true)}
          />
        )}

        {/* ROLE 3: CLINICIAN / ASHA REGISTRY */}
        {activeRole === 'healthworker' && (
          <HealthWorkerDashboard
            key={refreshKey}
            t={t}
            onOpenReport={() => setIsReportOpen(true)}
            onOpenMMSE={() => setIsMMSEOpen(true)}
          />
        )}

        {/* ROLE 4: ADMIN DASHBOARD (Accessed via Profile menu) */}
        {activeRole === 'admin' && (
          <AdminDashboard
            key={refreshKey}
            t={t}
          />
        )}
      </main>

      {/* Account / Patient Onboarding Modal */}
      <AuthModal
        isOpen={isAuthModalOpen}
        onClose={() => setIsAuthModalOpen(false)}
        onUserUpdated={(updated) => {
          setPatient(updated);
          triggerDataRefresh();
        }}
        onRoleSwitch={(newRole) => {
          setActiveRole(newRole);
          setElderlyScreen('home');
        }}
        t={t}
      />

      {/* Standardized Digital MMSE Screening Modal */}
      <MMSEModal
        isOpen={isMMSEOpen}
        onClose={() => setIsMMSEOpen(false)}
        patient={patient}
        onScreeningSaved={triggerDataRefresh}
        language={language}
      />

      {/* ABDM-Compliant Doctor-Ready Clinical Report Modal */}
      <ClinicalReportModal
        isOpen={isReportOpen}
        onClose={() => setIsReportOpen(false)}
        patient={patient}
        sessions={sessions}
      />

      {/* Edit Profile & Caregiver Relationship Customization Modal */}
      <EditProfileModal
        isOpen={isEditProfileOpen}
        onClose={() => setIsEditProfileOpen(false)}
        patient={patient}
        onProfileSaved={(updated) => {
          setPatient(updated);
          triggerDataRefresh();
        }}
        t={t}
      />

      {/* Clinical AI Diagnostics Modal */}
      {isAIInspectorOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/70 backdrop-blur-md overflow-y-auto animate-fade-in">
          <div className="bg-white rounded-3xl w-full max-w-6xl p-2 max-h-[92vh] overflow-y-auto relative">
            <AIInspectorModal
              t={t}
              onClose={() => setIsAIInspectorOpen(false)}
            />
          </div>
        </div>
      )}

      {/* Institutional Footer */}
      <footer className="bg-white border-t border-slate-200 py-4 px-4 text-center text-xs text-slate-500">
        <div className="max-w-7xl mx-auto flex flex-wrap items-center justify-between gap-2">
          <span>
            <strong>MindSaathi</strong> • Ministry of Development of North Eastern Region (MDoNER)
          </span>
          <span className="text-[11px] text-slate-400">
            Certified Class-I Cognitive Digital Therapeutic • ISO 27001 &amp; ABDM Compatible
          </span>
        </div>
      </footer>
    </div>
  );
}
