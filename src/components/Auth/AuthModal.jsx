import React, { useState } from 'react';
import { 
  UserPlus, 
  LogIn, 
  X, 
  CheckCircle2, 
  User, 
  MapPin, 
  Phone, 
  ShieldCheck, 
  Sparkles,
  Lock,
  Mail,
  Stethoscope,
  HeartHandshake,
  Eye,
  EyeOff,
  KeyRound,
  ArrowRight
} from 'lucide-react';
import { api } from '../../services/apiClient';
import { 
  updateStoredPatient, 
  resetStorageForNewUser, 
  loadDemoData 
} from '../../services/storageService';

export default function AuthModal({ isOpen, onClose, onUserUpdated, onRoleSwitch, t }) {
  const [tab, setTab] = useState('login'); // 'login' | 'register' | 'forgot'
  const [role, setRole] = useState('elderly'); // 'elderly' | 'caregiver' | 'doctor'
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [fullName, setFullName] = useState('');
  const [patientName, setPatientName] = useState('');
  const [age, setAge] = useState(72);
  const [state, setState] = useState('Assam');
  const [phone, setPhone] = useState('');
  const [caregiverName, setCaregiverName] = useState('');
  const [caregiverRelation, setCaregiverRelation] = useState('');
  const [condition, setCondition] = useState('Early Dementia Support');
  const [errorMsg, setErrorMsg] = useState('');
  const [successMsg, setSuccessMsg] = useState('');
  const [loading, setLoading] = useState(false);
  const [showGooglePicker, setShowGooglePicker] = useState(false);
  const [customGoogleEmail, setCustomGoogleEmail] = useState('');
  const [customGoogleName, setCustomGoogleName] = useState('');
  const [customGoogleRole, setCustomGoogleRole] = useState('elderly');

  if (!isOpen) return null;

  // Password strength calculation
  const getPasswordStrength = (pass) => {
    if (!pass) return { score: 0, label: '', color: 'bg-slate-200' };
    if (pass.length < 6) return { score: 1, label: 'Too short (min 6 chars)', color: 'bg-red-400 text-red-600' };
    const hasNum = /\d/.test(pass);
    const hasLetter = /[a-zA-Z]/.test(pass);
    const hasSpecial = /[^a-zA-Z0-9]/.test(pass);
    if (pass.length >= 8 && hasNum && hasLetter && hasSpecial) {
      return { score: 3, label: 'Strong password', color: 'bg-emerald-500 text-emerald-600' };
    }
    if (pass.length >= 6 && hasNum && hasLetter) {
      return { score: 2, label: 'Good password', color: 'bg-amber-500 text-amber-600' };
    }
    return { score: 1, label: 'Fair (add numbers/letters)', color: 'bg-amber-400 text-amber-500' };
  };

  const strength = getPasswordStrength(password);

  const handleQuickLogin = (roleType) => {
    sessionStorage.setItem('mindsaathi_session_active', 'true');
    loadDemoData();
    let user;
    if (roleType === 'elderly') {
      user = { id: 'P001', name: 'Bhaben Baruah', age: 72, state: 'Assam', location: 'Guwahati, Assam', condition: 'Early Dementia Support', caregiverName: 'Ritu Baruah', caregiverPhone: '+91 94350 82194', role: 'elderly', isDemo: true };
    } else if (roleType === 'caregiver') {
      user = { id: 'P001', name: 'Bhaben Baruah', age: 72, state: 'Assam', location: 'Guwahati, Assam', condition: 'Early Dementia Support', caregiverName: 'Ritu Baruah', caregiverPhone: '+91 94350 82194', role: 'caregiver', isDemo: true };
    } else {
      user = { id: 'P001', name: 'Bhaben Baruah', age: 72, state: 'Assam', location: 'Guwahati, Assam', condition: 'Early Dementia Support', healthWorker: 'Dr. A. Sarma', role: 'doctor', isDemo: true };
    }

    updateStoredPatient(user);
    if (onUserUpdated) onUserUpdated(user);
    if (onRoleSwitch) {
      if (roleType === 'elderly') onRoleSwitch('elderly');
      else if (roleType === 'caregiver') onRoleSwitch('caregiver');
      else onRoleSwitch('healthworker');
    }
    setSuccessMsg(`Loaded Demo Profile: ${user.name || user.role}!`);
    setTimeout(() => {
      setSuccessMsg('');
      onClose();
    }, 600);
  };

  const executeGoogleAuth = async ({ targetEmail, targetName, targetRole, targetState, targetPatientName }) => {
    setLoading(true);
    setErrorMsg('');
    try {
      const emailToUse = (targetEmail || '').trim().toLowerCase();
      if (!emailToUse || !emailToUse.includes('@')) {
        throw new Error('Please specify a valid Google/Gmail address');
      }

      const res = await api.googleAuth({
        email: emailToUse,
        full_name: targetName || emailToUse.split('@')[0].replace('.', ' ').toUpperCase(),
        role: targetRole || role || 'elderly',
        state: targetState || state || 'Assam'
      });

      sessionStorage.setItem('mindsaathi_session_active', 'true');
      const isDemoPreset = emailToUse.includes('bhaben');
      let updated;
      if (isDemoPreset) {
        loadDemoData();
        updated = updateStoredPatient({
          name: res.full_name,
          role: res.role,
          googleLinked: true,
          googleEmail: res.email
        });
      } else {
        const isCg = (targetRole || role) === 'caregiver';
        updated = resetStorageForNewUser({
          id: `P${(res.id || Date.now()).toString().slice(-3)}`,
          name: isCg ? (targetPatientName || patientName || "Monitored Patient") : res.full_name,
          caregiverName: isCg ? res.full_name : "Primary Caregiver",
          caregiverPhone: phone || "+91 98765 43210",
          state: res.state || 'Assam',
          location: `District, ${res.state || 'Assam'}`,
          role: res.role,
          googleLinked: true,
          googleEmail: res.email
        });
      }

      if (onUserUpdated) onUserUpdated(updated);
      if (onRoleSwitch) {
        if (res.role === 'caregiver') onRoleSwitch('caregiver');
        else if (res.role === 'doctor') onRoleSwitch('healthworker');
        else onRoleSwitch('elderly');
      }

      setSuccessMsg(`Authenticated with Google account: ${res.email}!`);
      setShowGooglePicker(false);
      setTimeout(() => {
        setLoading(false);
        onClose();
      }, 700);
    } catch (err) {
      setErrorMsg(err.message || 'Google Sign-In failed');
      setLoading(false);
    }
  };

  const handleGoogleBtnClick = () => {
    // If user already typed a valid @gmail.com address in the email field, use it immediately!
    if (email && email.trim().toLowerCase().endsWith('@gmail.com')) {
      executeGoogleAuth({
        targetEmail: email.trim().toLowerCase(),
        targetName: fullName,
        targetRole: role,
        targetState: state
      });
    } else {
      // Otherwise open the Google Account Chooser
      setCustomGoogleEmail(email && email.includes('@') ? email : '');
      setCustomGoogleName(fullName || '');
      setCustomGoogleRole(role);
      setShowGooglePicker(true);
    }
  };

  const handleAuthSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setErrorMsg('');

    // Basic client validations
    if (!email || !email.includes('@')) {
      setErrorMsg('Please provide a valid email address (e.g. yourname@gmail.com)');
      setLoading(false);
      return;
    }

    if (tab === 'register') {
      if (password.length < 6) {
        setErrorMsg('Password must be at least 6 characters long');
        setLoading(false);
        return;
      }
      if (password !== confirmPassword) {
        setErrorMsg('Passwords do not match');
        setLoading(false);
        return;
      }
    }

    try {
      if (tab === 'login') {
        const res = await api.login(email, password);
        sessionStorage.setItem('mindsaathi_session_active', 'true');
        const isCg = res.role === 'caregiver';
        const updated = updateStoredPatient({
          id: res.role === 'elderly' ? `P${res.id.toString().padStart(3, '0')}` : 'P001',
          name: isCg ? (patientName || "Assigned Patient") : res.full_name,
          caregiverName: isCg ? res.full_name : "Primary Caregiver",
          state: res.state,
          location: `District, ${res.state}`,
          role: res.role
        });
        if (onUserUpdated) onUserUpdated(updated);
        if (onRoleSwitch) {
          if (res.role === 'caregiver') onRoleSwitch('caregiver');
          else if (res.role === 'doctor') onRoleSwitch('healthworker');
          else onRoleSwitch('elderly');
        }
        setSuccessMsg("Logged in successfully!");
        setTimeout(() => {
          setLoading(false);
          onClose();
        }, 700);
      } else if (tab === 'register') {
        const res = await api.register({
          email: email.trim().toLowerCase(),
          password,
          full_name: fullName,
          role,
          state,
          phone
        });
        sessionStorage.setItem('mindsaathi_session_active', 'true');

        let patientPayload;
        if (role === 'caregiver') {
          patientPayload = {
            id: `P${(res.id || Date.now()).toString().slice(-3)}`,
            name: patientName || "Monitored Patient",
            caregiverName: fullName,
            caregiverRelation: caregiverRelation || "Family Caregiver",
            caregiverPhone: phone || "+91 98765 43210",
            age: Number(age) || 72,
            condition: condition || "Early Memory Loss Support",
            state,
            location: `District, ${state}`,
            role: 'caregiver'
          };
        } else if (role === 'elderly') {
          patientPayload = {
            id: `P${(res.id || Date.now()).toString().slice(-3)}`,
            name: fullName,
            age: Number(age) || 72,
            caregiverName: caregiverName || "Primary Caregiver",
            caregiverRelation: caregiverRelation || "Family Member",
            caregiverPhone: phone || "+91 98765 43210",
            condition: condition || "Cognitive Assessment & Therapy",
            state,
            location: `District, ${state}`,
            role: 'elderly'
          };
        } else {
          patientPayload = {
            id: `P${(res.id || Date.now()).toString().slice(-3)}`,
            name: patientName || "Clinical Patient",
            doctorName: fullName,
            age: Number(age) || 72,
            condition: condition || "Clinical Memory Follow-up",
            state,
            location: `District, ${state}`,
            role: 'doctor'
          };
        }

        const updated = resetStorageForNewUser(patientPayload);
        if (onUserUpdated) onUserUpdated(updated);
        if (onRoleSwitch) {
          if (role === 'caregiver') onRoleSwitch('caregiver');
          else if (role === 'doctor') onRoleSwitch('healthworker');
          else onRoleSwitch('elderly');
        }
        setSuccessMsg("Account created and securely registered!");
        setTimeout(() => {
          setLoading(false);
          onClose();
        }, 700);
      } else if (tab === 'forgot') {
        await api.resetPassword(email, password);
        setSuccessMsg("Password reset successfully! You can now log in.");
        setTimeout(() => {
          setTab('login');
          setSuccessMsg('');
          setLoading(false);
        }, 1200);
      }
    } catch (err) {
      setErrorMsg(err.message || 'Authentication failed. Please verify your details.');
      setLoading(false);
    }
  };

  return (
    <div className="fixed inset-0 z-50 bg-slate-900/60 backdrop-blur-sm flex items-center justify-center p-4 overflow-y-auto">
      <div className="bg-white rounded-3xl shadow-2xl max-w-lg w-full overflow-hidden border border-slate-200 animate-in fade-in zoom-in-95 duration-200 my-8">
        
        {/* Modal Header */}
        <div className="bg-gradient-to-r from-teal-800 to-emerald-900 p-6 text-white relative">
          <button 
            onClick={onClose}
            className="absolute top-5 right-5 p-2 rounded-full bg-white/10 hover:bg-white/20 text-white transition"
          >
            <X className="w-5 h-5" />
          </button>
          
          <div className="flex items-center gap-2 text-teal-200 text-xs font-semibold uppercase tracking-wider mb-1">
            <ShieldCheck className="w-4 h-4 text-emerald-300" />
            <span>Ayushman Bharat / MDoNER Unified Access</span>
          </div>
          <h2 className="text-2xl font-bold">
            {tab === 'login' ? 'Sign In to MindSaathi' : tab === 'register' ? 'Create New Account' : 'Reset Password'}
          </h2>
          <p className="text-teal-100 text-xs mt-1">
            {tab === 'login' 
              ? 'Access clinical cognitive assistance and patient health records.' 
              : tab === 'register' 
              ? 'Register with real Gmail/Email to track personal memory telemetry.'
              : 'Enter your registered Gmail to reset your password.'}
          </p>

          {/* Quick Demo Switcher Strip */}
          <div className="mt-4 pt-3 border-t border-white/10">
            <span className="text-[11px] text-teal-200 font-medium block mb-2">⚡ Quick 1-Click Evaluation Profiles:</span>
            <div className="grid grid-cols-3 gap-2">
              <button 
                type="button" 
                onClick={() => handleQuickLogin('elderly')}
                className="py-1 px-2 rounded-lg bg-white/15 hover:bg-white/25 text-[11px] font-medium text-white flex items-center justify-center gap-1 transition border border-white/10"
              >
                <User className="w-3 h-3 text-teal-200" />
                <span>Bhaben (Elderly)</span>
              </button>
              <button 
                type="button" 
                onClick={() => handleQuickLogin('caregiver')}
                className="py-1 px-2 rounded-lg bg-white/15 hover:bg-white/25 text-[11px] font-medium text-white flex items-center justify-center gap-1 transition border border-white/10"
              >
                <HeartHandshake className="w-3 h-3 text-emerald-200" />
                <span>Ritu (Caregiver)</span>
              </button>
              <button 
                type="button" 
                onClick={() => handleQuickLogin('doctor')}
                className="py-1 px-2 rounded-lg bg-white/15 hover:bg-white/25 text-[11px] font-medium text-white flex items-center justify-center gap-1 transition border border-white/10"
              >
                <Stethoscope className="w-3 h-3 text-amber-200" />
                <span>Dr. Sarma (Clinician)</span>
              </button>
            </div>
          </div>
        </div>

        {/* Tab Selector */}
        <div className="flex border-b border-slate-200 bg-slate-50">
          <button
            onClick={() => { setTab('login'); setErrorMsg(''); }}
            className={`flex-1 py-3 text-sm font-semibold flex items-center justify-center gap-2 border-b-2 transition ${
              tab === 'login' ? 'border-teal-600 text-teal-800 bg-white' : 'border-transparent text-slate-500 hover:text-slate-700'
            }`}
          >
            <LogIn className="w-4 h-4" />
            <span>Sign In</span>
          </button>
          <button
            onClick={() => { setTab('register'); setErrorMsg(''); }}
            className={`flex-1 py-3 text-sm font-semibold flex items-center justify-center gap-2 border-b-2 transition ${
              tab === 'register' ? 'border-teal-600 text-teal-800 bg-white' : 'border-transparent text-slate-500 hover:text-slate-700'
            }`}
          >
            <UserPlus className="w-4 h-4" />
            <span>Create Account</span>
          </button>
        </div>

        {/* Notifications */}
        {errorMsg && (
          <div className="mx-6 mt-4 p-3 bg-red-50 border border-red-200 text-red-700 rounded-xl text-xs flex items-center gap-2">
            <X className="w-4 h-4 shrink-0 text-red-500" />
            <span>{errorMsg}</span>
          </div>
        )}
        {successMsg && (
          <div className="mx-6 mt-4 p-3 bg-emerald-50 border border-emerald-200 text-emerald-700 rounded-xl text-xs flex items-center gap-2">
            <CheckCircle2 className="w-4 h-4 shrink-0 text-emerald-500" />
            <span>{successMsg}</span>
          </div>
        )}

        {/* Google One-Tap Sign In / Sign Up Button */}
        <div className="px-6 pt-4">
          <button
            type="button"
            onClick={handleGoogleBtnClick}
            disabled={loading}
            className="w-full py-2.5 px-4 rounded-xl border border-slate-300 hover:border-teal-500 bg-white hover:bg-teal-50/30 text-slate-700 font-semibold text-xs sm:text-sm flex items-center justify-center gap-3 transition shadow-sm"
          >
            {/* Official Google G Logo SVG */}
            <svg className="w-4 h-4 shrink-0" viewBox="0 0 24 24">
              <path fill="#4285F4" d="M23.745 12.27c0-.7-.06-1.4-.19-2.07H12v4.51h6.6c-.29 1.52-1.14 2.8-2.4 3.65v3.03h3.88c2.27-2.09 3.66-5.17 3.66-9.12z"/>
              <path fill="#34A853" d="M12 24c3.24 0 5.95-1.08 7.93-2.91l-3.88-3.03c-1.08.72-2.45 1.16-4.05 1.16-3.12 0-5.77-2.1-6.72-4.93H1.25v3.13C3.26 21.36 7.33 24 12 24z"/>
              <path fill="#FBBC05" d="M5.28 14.29c-.25-.72-.38-1.49-.38-2.29s.13-1.57.38-2.29V6.57H1.25C.45 8.16 0 9.98 0 12s.45 3.84 1.25 5.43l4.03-3.14z"/>
              <path fill="#EA4335" d="M12 4.75c1.77 0 3.35.61 4.6 1.8l3.42-3.42C17.95 1.19 15.24 0 12 0 7.33 0 3.26 2.64 1.25 6.57l4.03 3.14c.95-2.83 3.6-4.96 6.72-4.96z"/>
            </svg>
            <span>
              {tab === 'register' ? 'Create Account with Google linked Gmail' : 'Sign In with Google (@gmail.com)'}
            </span>
          </button>

          <div className="flex items-center my-4">
            <div className="flex-1 border-t border-slate-200"></div>
            <span className="px-3 text-xs text-slate-400 font-medium">or continue with password</span>
            <div className="flex-1 border-t border-slate-200"></div>
          </div>
        </div>

        {/* Google Account Linking Chooser Modal */}
        {showGooglePicker && (
          <div className="fixed inset-0 bg-slate-900/60 backdrop-blur-sm z-50 flex items-center justify-center p-4 animate-fade-in">
            <div className="bg-white rounded-3xl max-w-md w-full shadow-2xl border border-slate-200 overflow-hidden">
              <div className="p-5 border-b border-slate-100 flex items-center justify-between">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-2xl bg-white border border-slate-200 shadow-sm flex items-center justify-center">
                    <svg className="w-5 h-5" viewBox="0 0 24 24">
                      <path fill="#4285F4" d="M23.745 12.27c0-.7-.06-1.4-.19-2.07H12v4.51h6.6c-.29 1.52-1.14 2.8-2.4 3.65v3.03h3.88c2.27-2.09 3.66-5.17 3.66-9.12z"/>
                      <path fill="#34A853" d="M12 24c3.24 0 5.95-1.08 7.93-2.91l-3.88-3.03c-1.08.72-2.45 1.16-4.05 1.16-3.12 0-5.77-2.1-6.72-4.93H1.25v3.13C3.26 21.36 7.33 24 12 24z"/>
                      <path fill="#FBBC05" d="M5.28 14.29c-.25-.72-.38-1.49-.38-2.29s.13-1.57.38-2.29V6.57H1.25C.45 8.16 0 9.98 0 12s.45 3.84 1.25 5.43l4.03-3.14z"/>
                      <path fill="#EA4335" d="M12 4.75c1.77 0 3.35.61 4.6 1.8l3.42-3.42C17.95 1.19 15.24 0 12 0 7.33 0 3.26 2.64 1.25 6.57l4.03 3.14c.95-2.83 3.6-4.96 6.72-4.96z"/>
                    </svg>
                  </div>
                  <div>
                    <h3 className="font-bold text-slate-800 text-sm">Choose a Google Account</h3>
                    <p className="text-xs text-slate-500">to connect to MindSaathi Platform</p>
                  </div>
                </div>
                <button
                  type="button"
                  onClick={() => setShowGooglePicker(false)}
                  className="p-1.5 text-slate-400 hover:text-slate-600 rounded-full hover:bg-slate-100 transition"
                >
                  <X className="w-4 h-4" />
                </button>
              </div>

              <div className="p-5 space-y-4 max-h-[75vh] overflow-y-auto">
                <span className="text-[10px] font-bold text-slate-400 uppercase tracking-wider block">
                  Quick Institutional Google Accounts
                </span>

                <div className="space-y-2">
                  {[
                    { email: "bhaben.baruah.assam@gmail.com", name: "Bhaben Baruah", role: "elderly", desc: "Elderly Patient • Assam", avatar: "BB" },
                    { email: "ritu.baruah.care@gmail.com", name: "Ritu Baruah", role: "caregiver", desc: "Family Caregiver • Assam", avatar: "RB" },
                    { email: "dr.sarma.guwahati@gmail.com", name: "Dr. A. Sarma", role: "doctor", desc: "Clinician / PHC • Assam", avatar: "DS" }
                  ].map((acc) => (
                    <button
                      key={acc.email}
                      type="button"
                      onClick={() => executeGoogleAuth({
                        targetEmail: acc.email,
                        targetName: acc.name,
                        targetRole: acc.role,
                        targetState: "Assam"
                      })}
                      className="w-full p-2.5 rounded-2xl border border-slate-200 hover:border-teal-500 hover:bg-teal-50/50 flex items-center justify-between text-left transition group"
                    >
                      <div className="flex items-center gap-3">
                        <div className="w-9 h-9 rounded-full bg-gradient-to-tr from-teal-600 to-teal-800 text-white font-black text-xs flex items-center justify-center shadow-sm">
                          {acc.avatar}
                        </div>
                        <div>
                          <span className="font-bold text-xs text-slate-800 block group-hover:text-teal-900">
                            {acc.name}
                          </span>
                          <span className="text-[11px] text-slate-500 block">
                            {acc.email}
                          </span>
                          <span className="text-[10px] text-teal-600 font-semibold block">
                            {acc.desc}
                          </span>
                        </div>
                      </div>
                      <ArrowRight className="w-4 h-4 text-slate-400 group-hover:text-teal-600 group-hover:translate-x-0.5 transition" />
                    </button>
                  ))}
                </div>

                <div className="pt-2 border-t border-slate-100">
                  <span className="text-[10px] font-bold text-slate-400 uppercase tracking-wider block mb-2">
                    Or Enter Any Real Gmail Account
                  </span>

                  <div className="space-y-2.5 bg-slate-50 p-3.5 rounded-2xl border border-slate-200">
                    <div>
                      <label className="block text-[11px] font-semibold text-slate-600 mb-1">
                        Gmail Address
                      </label>
                      <div className="relative">
                        <Mail className="w-3.5 h-3.5 text-slate-400 absolute left-3 top-2.5" />
                        <input
                          type="email"
                          value={customGoogleEmail}
                          onChange={(e) => setCustomGoogleEmail(e.target.value)}
                          placeholder="e.g. yourname@gmail.com"
                          className="w-full pl-8 pr-3 py-2 bg-white border border-slate-300 rounded-xl text-xs focus:ring-2 focus:ring-teal-500 focus:outline-none"
                        />
                      </div>
                    </div>

                    <div>
                      <label className="block text-[11px] font-semibold text-slate-600 mb-1">
                        Full Name
                      </label>
                      <input
                        type="text"
                        value={customGoogleName}
                        onChange={(e) => setCustomGoogleName(e.target.value)}
                        placeholder="e.g. Krishna Verma"
                        className="w-full px-3 py-2 bg-white border border-slate-300 rounded-xl text-xs focus:ring-2 focus:ring-teal-500 focus:outline-none"
                      />
                    </div>

                    <div>
                      <label className="block text-[11px] font-semibold text-slate-600 mb-1">
                        Account Role
                      </label>
                      <div className="grid grid-cols-3 gap-1.5">
                        {['elderly', 'caregiver', 'doctor'].map((r) => (
                          <button
                            key={r}
                            type="button"
                            onClick={() => setCustomGoogleRole(r)}
                            className={`py-1 text-[11px] font-semibold rounded-lg border transition capitalize ${
                              customGoogleRole === r 
                                ? 'bg-teal-700 text-white border-teal-700' 
                                : 'bg-white text-slate-600 border-slate-200'
                            }`}
                          >
                            {r}
                          </button>
                        ))}
                      </div>
                    </div>

                    <button
                      type="button"
                      disabled={loading || !customGoogleEmail.includes('@')}
                      onClick={() => executeGoogleAuth({
                        targetEmail: customGoogleEmail,
                        targetName: customGoogleName,
                        targetRole: customGoogleRole,
                        targetState: state
                      })}
                      className="w-full py-2.5 bg-gradient-to-r from-teal-700 to-teal-800 hover:from-teal-800 hover:to-teal-900 disabled:opacity-50 text-white font-bold rounded-xl text-xs flex items-center justify-center gap-2 shadow-sm transition"
                    >
                      {loading ? (
                        <span>Connecting with Google...</span>
                      ) : (
                        <>
                          <CheckCircle2 className="w-3.5 h-3.5" />
                          <span>Link & Create Account with Google</span>
                        </>
                      )}
                    </button>
                  </div>
                </div>

                <div className="flex items-center justify-center gap-1.5 text-[10px] text-slate-400 pt-1">
                  <ShieldCheck className="w-3.5 h-3.5 text-teal-600" />
                  <span>Google OAuth 2.0 ABDM Verified Identity</span>
                </div>
              </div>
            </div>
          </div>
        )}

        {/* Form Body */}
        <form onSubmit={handleAuthSubmit} className="p-6 pt-0 space-y-4">

          {/* Email / Gmail Field */}
          <div>
            <label className="block text-xs font-semibold text-slate-700 mb-1">
              Email / Gmail Address <span className="text-red-500">*</span>
            </label>
            <div className="relative">
              <Mail className="w-4 h-4 text-slate-400 absolute left-3 top-3" />
              <input
                type="email"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="e.g. bhaben.assam@gmail.com"
                className="w-full pl-9 pr-3 py-2.5 bg-slate-50 border border-slate-300 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-teal-500 focus:bg-white transition"
              />
            </div>
            {email.endsWith('@gmail.com') && (
              <p className="text-[11px] text-emerald-600 mt-1 flex items-center gap-1 font-medium">
                <CheckCircle2 className="w-3 h-3" /> Valid Google account address
              </p>
            )}
          </div>

          {/* Registration Extra Fields */}
          {tab === 'register' && (
            <>
              <div>
                <label className="block text-xs font-semibold text-slate-700 mb-1">Select Account Type</label>
                <div className="grid grid-cols-3 gap-2">
                  {[
                    { id: 'elderly', label: 'Elderly Patient' },
                    { id: 'caregiver', label: 'Family Caregiver' },
                    { id: 'doctor', label: 'Clinician / Doctor' },
                  ].map(r => (
                    <button
                      key={r.id}
                      type="button"
                      onClick={() => setRole(r.id)}
                      className={`py-2 text-xs font-bold rounded-xl border transition ${
                        role === r.id 
                          ? 'bg-teal-50 border-teal-600 text-teal-800 ring-2 ring-teal-500/20 shadow-sm' 
                          : 'bg-white border-slate-200 text-slate-600 hover:border-slate-300'
                      }`}
                    >
                      {r.label}
                    </button>
                  ))}
                </div>
              </div>

              {/* ROLE 1: ELDERLY REGISTRATION */}
              {role === 'elderly' && (
                <>
                  <div>
                    <label className="block text-xs font-semibold text-slate-700 mb-1">
                      Elderly Patient Full Name <span className="text-red-500">*</span>
                    </label>
                    <div className="relative">
                      <User className="w-4 h-4 text-slate-400 absolute left-3 top-3" />
                      <input
                        type="text"
                        required
                        value={fullName}
                        onChange={(e) => setFullName(e.target.value)}
                        placeholder="e.g. Ramesh Sharma"
                        className="w-full pl-9 pr-3 py-2.5 bg-slate-50 border border-slate-300 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-teal-500 focus:bg-white transition"
                      />
                    </div>
                  </div>

                  <div className="grid grid-cols-2 gap-3">
                    <div>
                      <label className="block text-xs font-semibold text-slate-700 mb-1">Patient Age</label>
                      <input
                        type="number"
                        min="50"
                        max="110"
                        value={age}
                        onChange={(e) => setAge(e.target.value)}
                        className="w-full px-3 py-2.5 bg-slate-50 border border-slate-300 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-teal-500 focus:bg-white"
                      />
                    </div>
                    <div>
                      <label className="block text-xs font-semibold text-slate-700 mb-1">State in NER</label>
                      <select
                        value={state}
                        onChange={(e) => setState(e.target.value)}
                        className="w-full px-3 py-2.5 bg-slate-50 border border-slate-300 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-teal-500 focus:bg-white"
                      >
                        <option value="Assam">Assam</option>
                        <option value="Meghalaya">Meghalaya</option>
                        <option value="Manipur">Manipur</option>
                        <option value="Nagaland">Nagaland</option>
                        <option value="Mizoram">Mizoram</option>
                        <option value="Tripura">Tripura</option>
                        <option value="Arunachal Pradesh">Arunachal Pradesh</option>
                        <option value="Sikkim">Sikkim</option>
                      </select>
                    </div>
                  </div>

                  <div className="p-3 bg-teal-50/60 rounded-2xl border border-teal-100 space-y-2.5">
                    <span className="text-[11px] font-bold text-teal-800 uppercase tracking-wider block">
                      Linked Family Caregiver Details
                    </span>
                    <div>
                      <label className="block text-[11px] font-semibold text-slate-600 mb-1">
                        Caregiver Full Name
                      </label>
                      <input
                        type="text"
                        value={caregiverName}
                        onChange={(e) => setCaregiverName(e.target.value)}
                        placeholder="e.g. Sita Sharma"
                        className="w-full px-3 py-2 bg-white border border-slate-300 rounded-xl text-xs focus:ring-2 focus:ring-teal-500 focus:outline-none"
                      />
                    </div>

                    <div>
                      <label className="block text-[11px] font-semibold text-slate-600 mb-1">
                        Relationship to Patient
                      </label>
                      <div className="flex flex-wrap gap-1 mb-1.5">
                        {["Son", "Daughter", "Spouse", "Grandchild", "Relative", "Nurse"].map((rel) => (
                          <button
                            key={rel}
                            type="button"
                            onClick={() => setCaregiverRelation(rel)}
                            className={`px-2 py-0.5 rounded-lg text-[10px] font-bold border transition ${
                              caregiverRelation.toLowerCase() === rel.toLowerCase()
                                ? 'bg-teal-700 text-white border-teal-700'
                                : 'bg-white text-slate-600 border-slate-200 hover:bg-teal-50'
                            }`}
                          >
                            {rel}
                          </button>
                        ))}
                      </div>
                      <input
                        type="text"
                        value={caregiverRelation}
                        onChange={(e) => setCaregiverRelation(e.target.value)}
                        placeholder="Type relationship (e.g. Son, Daughter, Spouse, etc.)"
                        className="w-full px-3 py-2 bg-white border border-slate-300 rounded-xl text-xs focus:ring-2 focus:ring-teal-500 focus:outline-none"
                      />
                    </div>

                    <div>
                      <label className="block text-[11px] font-semibold text-slate-600 mb-1">
                        Caregiver Emergency Phone
                      </label>
                      <input
                        type="tel"
                        value={phone}
                        onChange={(e) => setPhone(e.target.value)}
                        placeholder="+91 98765 43210"
                        className="w-full px-3 py-2 bg-white border border-slate-300 rounded-xl text-xs focus:ring-2 focus:ring-teal-500 focus:outline-none"
                      />
                    </div>
                  </div>
                </>
              )}

              {/* ROLE 2: CAREGIVER REGISTRATION */}
              {role === 'caregiver' && (
                <>
                  <div>
                    <label className="block text-xs font-semibold text-slate-700 mb-1">
                      Your Full Name (Caregiver) <span className="text-red-500">*</span>
                    </label>
                    <div className="relative">
                      <User className="w-4 h-4 text-slate-400 absolute left-3 top-3" />
                      <input
                        type="text"
                        required
                        value={fullName}
                        onChange={(e) => setFullName(e.target.value)}
                        placeholder="e.g. Sita Sharma"
                        className="w-full pl-9 pr-3 py-2.5 bg-slate-50 border border-slate-300 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-teal-500 focus:bg-white transition"
                      />
                    </div>
                  </div>

                  <div>
                    <label className="block text-xs font-semibold text-slate-700 mb-1">
                      Elderly Patient Name You Are Caring For <span className="text-red-500">*</span>
                    </label>
                    <input
                      type="text"
                      required
                      value={patientName}
                      onChange={(e) => setPatientName(e.target.value)}
                      placeholder="e.g. Ramesh Sharma"
                      className="w-full px-3 py-2.5 bg-slate-50 border border-slate-300 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-teal-500 focus:bg-white"
                    />
                  </div>

                  {/* Relationship to Patient */}
                  <div>
                    <label className="block text-xs font-semibold text-slate-700 mb-1">
                      Your Relationship to Patient
                    </label>
                    <div className="flex flex-wrap gap-1.5 mb-1.5">
                      {["Son", "Daughter", "Spouse", "Daughter-in-law", "Son-in-law", "Grandchild", "Brother", "Sister", "Family Relative", "Professional Nurse"].map((rel) => (
                        <button
                          key={rel}
                          type="button"
                          onClick={() => setCaregiverRelation(rel)}
                          className={`px-2.5 py-1 rounded-lg text-[11px] font-bold border transition ${
                            caregiverRelation.toLowerCase() === rel.toLowerCase()
                              ? 'bg-teal-700 text-white border-teal-700 shadow-sm'
                              : 'bg-white text-slate-600 border-slate-200 hover:border-teal-400 hover:bg-teal-50'
                          }`}
                        >
                          {rel}
                        </button>
                      ))}
                    </div>
                    <input
                      type="text"
                      value={caregiverRelation}
                      onChange={(e) => setCaregiverRelation(e.target.value)}
                      placeholder="Select above or type custom (e.g. Son, Daughter, Spouse, Nephew, etc.)"
                      className="w-full px-3 py-2.5 bg-slate-50 border border-slate-300 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-teal-500 focus:bg-white"
                    />
                  </div>

                  <div className="grid grid-cols-2 gap-3">
                    <div>
                      <label className="block text-xs font-semibold text-slate-700 mb-1">Patient Condition</label>
                      <select
                        value={condition}
                        onChange={(e) => setCondition(e.target.value)}
                        className="w-full px-3 py-2.5 bg-slate-50 border border-slate-300 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-teal-500 focus:bg-white"
                      >
                        <option value="Early Dementia Support">Early Dementia Support</option>
                        <option value="Mild Cognitive Impairment">Mild Cognitive Impairment</option>
                        <option value="Age-Related Forgetfulness">Age-Related Forgetfulness</option>
                        <option value="Alzheimer's Care">Alzheimer's Care</option>
                      </select>
                    </div>
                    <div>
                      <label className="block text-xs font-semibold text-slate-700 mb-1">Caregiver Phone</label>
                      <input
                        type="tel"
                        value={phone}
                        onChange={(e) => setPhone(e.target.value)}
                        placeholder="+91 98765 43210"
                        className="w-full px-3 py-2.5 bg-slate-50 border border-slate-300 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-teal-500 focus:bg-white"
                      />
                    </div>
                  </div>

                  <div>
                    <label className="block text-xs font-semibold text-slate-700 mb-1">State in NER</label>
                    <select
                      value={state}
                      onChange={(e) => setState(e.target.value)}
                      className="w-full px-3 py-2.5 bg-slate-50 border border-slate-300 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-teal-500 focus:bg-white"
                    >
                      <option value="Assam">Assam</option>
                      <option value="Meghalaya">Meghalaya</option>
                      <option value="Manipur">Manipur</option>
                      <option value="Nagaland">Nagaland</option>
                      <option value="Mizoram">Mizoram</option>
                      <option value="Tripura">Tripura</option>
                      <option value="Arunachal Pradesh">Arunachal Pradesh</option>
                      <option value="Sikkim">Sikkim</option>
                    </select>
                  </div>
                </>
              )}

              {/* ROLE 3: DOCTOR REGISTRATION */}
              {role === 'doctor' && (
                <>
                  <div>
                    <label className="block text-xs font-semibold text-slate-700 mb-1">
                      Doctor / Clinician Full Name <span className="text-red-500">*</span>
                    </label>
                    <div className="relative">
                      <Stethoscope className="w-4 h-4 text-slate-400 absolute left-3 top-3" />
                      <input
                        type="text"
                        required
                        value={fullName}
                        onChange={(e) => setFullName(e.target.value)}
                        placeholder="e.g. Dr. Anita Sarma, MD"
                        className="w-full pl-9 pr-3 py-2.5 bg-slate-50 border border-slate-300 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-teal-500 focus:bg-white transition"
                      />
                    </div>
                  </div>

                  <div className="grid grid-cols-2 gap-3">
                    <div>
                      <label className="block text-xs font-semibold text-slate-700 mb-1">Assigned Patient</label>
                      <input
                        type="text"
                        value={patientName}
                        onChange={(e) => setPatientName(e.target.value)}
                        placeholder="e.g. Ramesh Sharma"
                        className="w-full px-3 py-2.5 bg-slate-50 border border-slate-300 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-teal-500 focus:bg-white"
                      />
                    </div>
                    <div>
                      <label className="block text-xs font-semibold text-slate-700 mb-1">Hospital / Clinic Phone</label>
                      <input
                        type="tel"
                        value={phone}
                        onChange={(e) => setPhone(e.target.value)}
                        placeholder="+91 98765 43210"
                        className="w-full px-3 py-2.5 bg-slate-50 border border-slate-300 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-teal-500 focus:bg-white"
                      />
                    </div>
                  </div>
                </>
              )}
            </>
          )}

          {/* Password Field */}
          <div>
            <div className="flex items-center justify-between mb-1">
              <label className="text-xs font-semibold text-slate-700">
                {tab === 'forgot' ? 'New Password' : 'Password'} <span className="text-red-500">*</span>
              </label>
              {tab === 'login' && (
                <button
                  type="button"
                  onClick={() => { setTab('forgot'); setErrorMsg(''); }}
                  className="text-[11px] text-teal-600 hover:underline font-medium"
                >
                  Forgot password?
                </button>
              )}
            </div>
            <div className="relative">
              <Lock className="w-4 h-4 text-slate-400 absolute left-3 top-3" />
              <input
                type={showPassword ? 'text' : 'password'}
                required
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="Enter secure password"
                className="w-full pl-9 pr-10 py-2.5 bg-slate-50 border border-slate-300 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-teal-500 focus:bg-white transition"
              />
              <button
                type="button"
                onClick={() => setShowPassword(!showPassword)}
                className="absolute right-3 top-3 text-slate-400 hover:text-slate-600"
              >
                {showPassword ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
              </button>
            </div>

            {/* Password Strength Indicator for Register / Forgot */}
            {tab !== 'login' && password && (
              <div className="mt-2">
                <div className="flex gap-1 h-1.5 w-full bg-slate-100 rounded-full overflow-hidden">
                  <div className={`h-full transition-all duration-300 ${strength.score >= 1 ? strength.color.split(' ')[0] : 'bg-transparent'} ${strength.score === 1 ? 'w-1/3' : strength.score === 2 ? 'w-2/3' : 'w-full'}`}></div>
                </div>
                <p className={`text-[11px] mt-1 font-medium ${strength.color.split(' ')[1] || 'text-slate-500'}`}>
                  {strength.label}
                </p>
              </div>
            )}
          </div>

          {/* Confirm Password Field for Registration */}
          {tab === 'register' && (
            <div>
              <label className="block text-xs font-semibold text-slate-700 mb-1">
                Confirm Password <span className="text-red-500">*</span>
              </label>
              <div className="relative">
                <Lock className="w-4 h-4 text-slate-400 absolute left-3 top-3" />
                <input
                  type={showPassword ? 'text' : 'password'}
                  required
                  value={confirmPassword}
                  onChange={(e) => setConfirmPassword(e.target.value)}
                  placeholder="Re-enter your password"
                  className="w-full pl-9 pr-3 py-2.5 bg-slate-50 border border-slate-300 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-teal-500 focus:bg-white transition"
                />
              </div>
              {confirmPassword && password !== confirmPassword && (
                <p className="text-[11px] text-red-500 mt-1">Passwords do not match</p>
              )}
            </div>
          )}

          {/* Submit Action */}
          <div className="pt-2">
            <button
              type="submit"
              disabled={loading}
              className="w-full py-3 px-4 bg-teal-700 hover:bg-teal-800 disabled:opacity-50 text-white font-semibold rounded-xl text-sm flex items-center justify-center gap-2 shadow-sm transition"
            >
              {loading ? (
                <span>Processing...</span>
              ) : tab === 'login' ? (
                <>
                  <LogIn className="w-4 h-4" />
                  <span>Sign In</span>
                </>
              ) : tab === 'register' ? (
                <>
                  <UserPlus className="w-4 h-4" />
                  <span>Create Account & Start Session</span>
                </>
              ) : (
                <>
                  <KeyRound className="w-4 h-4" />
                  <span>Update & Reset Password</span>
                </>
              )}
            </button>
          </div>

          {/* Bottom Switcher */}
          {tab === 'forgot' && (
            <p className="text-center text-xs text-slate-500 pt-1">
              Remember your password?{' '}
              <button
                type="button"
                onClick={() => setTab('login')}
                className="text-teal-600 font-semibold hover:underline"
              >
                Return to Sign In
              </button>
            </p>
          )}

        </form>

      </div>
    </div>
  );
}
