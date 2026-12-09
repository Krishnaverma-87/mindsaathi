import React, { useState } from 'react';
import { 
  Brain, 
  User, 
  Users, 
  Stethoscope, 
  Settings, 
  Wifi, 
  WifiOff, 
  ChevronDown,
  ShieldCheck,
  Building2,
  HeartHandshake,
  LogIn,
  LogOut
} from 'lucide-react';
import A11yToolbar from './common/A11yToolbar';

export default function Header({
  activeRole,
  setActiveRole,
  isOffline,
  setIsOffline,
  textSize,
  setTextSize,
  highContrast,
  setHighContrast,
  audioAssist,
  setAudioAssist,
  language,
  setLanguage,
  patient,
  authUser,
  onLogout,
  isBackendOnline,
  onOpenAuthModal,
  onOpenEditProfile,
  onOpenAdmin,
  t
}) {
  const [profileDropdown, setProfileDropdown] = useState(false);

  // Strictly real-world medical roles in primary navigation
  const roles = [
    { id: 'elderly', label: t.roleElderly || "Elderly Patient", icon: User },
    { id: 'caregiver', label: t.roleCaregiver || "Caregiver & Family", icon: Users },
    { id: 'healthworker', label: t.roleHealthWorker || "Clinician / ASHA", icon: Stethoscope },
  ];

  return (
    <header className="sticky top-0 z-40 bg-white/95 backdrop-blur-md border-b border-slate-200 shadow-sm transition-colors">
      <div className="max-w-7xl mx-auto px-4 py-2.5">
        <div className="flex flex-wrap items-center justify-between gap-3">
          {/* Brand & MDoNER Institutional Tag (Zero hackathon tags) */}
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-2xl bg-gradient-to-tr from-teal-700 to-emerald-600 flex items-center justify-center text-white shadow-md shadow-teal-700/20">
              <Brain className="w-6 h-6" />
            </div>
            <div>
              <div className="flex items-center gap-2">
                <span className="font-black text-xl tracking-tight bg-gradient-to-r from-teal-900 to-emerald-800 bg-clip-text text-transparent">
                  MindSaathi
                </span>
                <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full text-[10px] font-bold bg-teal-50 text-teal-800 border border-teal-200">
                  <ShieldCheck className="w-3 h-3 text-teal-600" />
                  MDoNER Clinical Platform
                </span>
                <span className={`hidden sm:inline-flex items-center gap-1 px-2 py-0.5 rounded-full text-[10px] font-bold border ${
                  isBackendOnline
                    ? 'bg-emerald-50 text-emerald-800 border-emerald-300'
                    : 'bg-amber-50 text-amber-800 border-amber-300'
                }`}>
                  <span className={`w-2 h-2 rounded-full ${isBackendOnline ? 'bg-emerald-500 animate-pulse' : 'bg-amber-500'}`}></span>
                  <span>{isBackendOnline ? 'Live SQLite DB + ML Active' : 'Edge Local Storage'}</span>
                </span>
              </div>
              <p className="text-[11px] font-medium text-slate-500 leading-tight">
                National Geriatric &amp; Tele-Mental Health Framework • North Eastern Region
              </p>
            </div>
          </div>

          {/* Genuine Clinical Role Switcher */}
          <div className="flex items-center gap-1 bg-slate-100/90 p-1 rounded-xl border border-slate-200 overflow-x-auto">
            {roles.map((role) => {
              const Icon = role.icon;
              const isActive = activeRole === role.id;
              return (
                <button
                  key={role.id}
                  onClick={() => setActiveRole(role.id)}
                  className={`flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-bold whitespace-nowrap transition-all ${
                    isActive
                      ? 'bg-white text-teal-800 shadow-sm border border-slate-200/80'
                      : 'text-slate-600 hover:text-slate-900 hover:bg-slate-200/60'
                  }`}
                >
                  <Icon className="w-3.5 h-3.5 text-teal-600" />
                  <span>{role.label}</span>
                </button>
              );
            })}
          </div>

          {/* Right Controls: Offline Sim, A11y, Profile Dropdown */}
          <div className="flex items-center gap-2">
            {/* Offline Simulation Toggle */}
            <button
              onClick={() => setIsOffline(!isOffline)}
              className={`flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-bold border transition-all ${
                isOffline
                  ? 'bg-amber-100 border-amber-300 text-amber-900'
                  : 'bg-slate-50 border-slate-200 text-slate-600 hover:bg-slate-100'
              }`}
              title="Toggle Offline Edge Simulator"
            >
              {isOffline ? (
                <>
                  <WifiOff className="w-3.5 h-3.5 text-amber-700" />
                  <span className="hidden sm:inline">Offline Mode</span>
                </>
              ) : (
                <>
                  <Wifi className="w-3.5 h-3.5 text-emerald-600" />
                  <span className="hidden sm:inline">Online</span>
                </>
              )}
            </button>

            {/* Accessibility Toolbar */}
            <A11yToolbar
              textSize={textSize}
              setTextSize={setTextSize}
              highContrast={highContrast}
              setHighContrast={setHighContrast}
              audioAssist={audioAssist}
              setAudioAssist={setAudioAssist}
              language={language}
              setLanguage={setLanguage}
            />

            {/* Profile & Settings Button */}
            <div className="relative">
              <button
                onClick={() => setProfileDropdown(!profileDropdown)}
                className="flex items-center gap-2 pl-2 pr-2.5 py-1 bg-slate-50 hover:bg-slate-100 border border-slate-200 rounded-xl transition-all"
              >
                <div className="w-7 h-7 rounded-lg bg-teal-600 text-white font-bold text-xs flex items-center justify-center">
                  {(authUser?.full_name || patient.name)?.charAt(0) || 'P'}
                </div>
                <div className="text-left hidden md:block">
                  <span className="text-xs font-bold text-slate-800 block leading-tight">
                    {authUser?.full_name || patient.name}
                  </span>
                  <span className="text-[10px] text-slate-400 block leading-none">
                    {authUser?.email ? authUser.email.slice(0, 18) + (authUser.email.length > 18 ? '...' : '') : (patient.state || 'Assam')}
                  </span>
                </div>
                <ChevronDown className="w-3 h-3 text-slate-400" />
              </button>

              {/* Profile Dropdown Menu */}
              {profileDropdown && (
                <div 
                  className="absolute right-0 mt-2 w-60 bg-white rounded-2xl shadow-xl border border-slate-200 py-2 z-50 animate-fade-in"
                  onMouseLeave={() => setProfileDropdown(false)}
                >
                  <div className="px-3 py-2 border-b border-slate-100">
                    <span className="text-[10px] uppercase font-bold text-slate-400 block">
                      {authUser ? 'Signed-In Account' : 'Active Patient Profile'}
                    </span>
                    <span className="font-extrabold text-xs text-slate-800 block truncate">
                      {authUser?.full_name || patient.name}
                    </span>
                    <span className="text-[11px] text-slate-500 block truncate">
                      {authUser?.email || `${patient.location} • Age ${patient.age}`}
                    </span>
                  </div>

                  <button
                    onClick={() => {
                      setProfileDropdown(false);
                      if (onOpenEditProfile) onOpenEditProfile();
                    }}
                    className="w-full text-left px-3 py-2 text-xs font-semibold text-slate-700 hover:bg-slate-50 flex items-center gap-2"
                  >
                    <User className="w-3.5 h-3.5 text-emerald-600" />
                    <span>Edit Profile &amp; Relationship</span>
                  </button>

                  <button
                    onClick={() => {
                      setProfileDropdown(false);
                      onOpenAuthModal();
                    }}
                    className="w-full text-left px-3 py-2 text-xs font-semibold text-slate-700 hover:bg-slate-50 flex items-center gap-2 border-t border-slate-100"
                  >
                    <User className="w-3.5 h-3.5 text-teal-600" />
                    <span>{authUser ? 'Switch / New Account' : 'Sign In / Create Account'}</span>
                  </button>

                  <button
                    onClick={() => {
                      setProfileDropdown(false);
                      onOpenAdmin();
                    }}
                    className="w-full text-left px-3 py-2 text-xs font-semibold text-slate-700 hover:bg-slate-50 flex items-center gap-2 border-t border-slate-100"
                  >
                    <Settings className="w-3.5 h-3.5 text-slate-500" />
                    <span>System Administration</span>
                  </button>

                  {authUser && (
                    <button
                      onClick={() => {
                        setProfileDropdown(false);
                        if (onLogout) onLogout();
                      }}
                      className="w-full text-left px-3 py-2 text-xs font-semibold text-red-600 hover:bg-red-50 flex items-center gap-2 border-t border-slate-100"
                    >
                      <LogOut className="w-3.5 h-3.5 text-red-500" />
                      <span>Sign Out</span>
                    </button>
                  )}
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </header>
  );
}
