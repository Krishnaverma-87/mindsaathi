import React, { useState, useEffect } from 'react';
import { 
  X, 
  User, 
  HeartHandshake, 
  Phone, 
  MapPin, 
  CheckCircle2, 
  Save, 
  ShieldCheck,
  Activity
} from 'lucide-react';
import { updateStoredPatient } from '../../services/storageService';
import { api } from '../../services/apiClient';

const RELATION_PRESETS = [
  "Son",
  "Daughter",
  "Spouse",
  "Daughter-in-law",
  "Son-in-law",
  "Grandson",
  "Granddaughter",
  "Brother",
  "Sister",
  "Family Relative",
  "Professional Nurse",
  "Guardian"
];

export default function EditProfileModal({ isOpen, onClose, patient, onProfileSaved, t }) {
  const [patientName, setPatientName] = useState(patient?.name || '');
  const [age, setAge] = useState(patient?.age || 72);
  const [state, setState] = useState(patient?.state || 'Assam');
  const [caregiverName, setCaregiverName] = useState(patient?.caregiverName || '');
  const [caregiverRelation, setCaregiverRelation] = useState(patient?.caregiverRelation || '');
  const [caregiverPhone, setCaregiverPhone] = useState(patient?.caregiverPhone || '');
  const [condition, setCondition] = useState(patient?.condition || 'Early Dementia Support');
  const [saving, setSaving] = useState(false);
  const [success, setSuccess] = useState(false);

  useEffect(() => {
    if (patient) {
      setPatientName(patient.name || '');
      setAge(patient.age || 72);
      setState(patient.state || 'Assam');
      setCaregiverName(patient.caregiverName || '');
      setCaregiverRelation(patient.caregiverRelation || '');
      setCaregiverPhone(patient.caregiverPhone || '');
      setCondition(patient.condition || 'Early Dementia Support');
    }
  }, [patient, isOpen]);

  if (!isOpen) return null;

  const handleSubmit = async (e) => {
    e.preventDefault();
    setSaving(true);

    const updates = {
      name: patientName.trim() || patient?.name || "Patient",
      age: Number(age) || patient?.age || 72,
      state: state || patient?.state || "Assam",
      location: `District, ${state || "Assam"}`,
      caregiverName: caregiverName.trim() || patient?.caregiverName || "Primary Caregiver",
      caregiverRelation: caregiverRelation.trim() || "Family Caregiver",
      caregiverPhone: caregiverPhone.trim() || patient?.caregiverPhone || "+91 98765 43210",
      condition: condition.trim() || patient?.condition || "Cognitive Assessment & Therapy"
    };

    const updated = updateStoredPatient(updates);

    if (patient?.id) {
      try {
        await api.updatePatient(patient.id, updates);
      } catch (err) {
        console.warn("Backend update failed, saved locally:", err);
      }
    }

    setSaving(false);
    setSuccess(true);
    setTimeout(() => {
      setSuccess(false);
      if (onProfileSaved) onProfileSaved(updated);
      onClose();
    }, 700);
  };

  return (
    <div className="fixed inset-0 z-50 bg-slate-900/60 backdrop-blur-sm flex items-center justify-center p-4 overflow-y-auto animate-fade-in">
      <div className="bg-white rounded-3xl shadow-2xl max-w-lg w-full overflow-hidden border border-slate-200 my-8 animate-in fade-in zoom-in-95 duration-200">
        
        {/* Header */}
        <div className="bg-gradient-to-r from-teal-800 to-emerald-900 p-6 text-white relative">
          <button 
            type="button"
            onClick={onClose}
            className="absolute top-5 right-5 p-2 rounded-full bg-white/10 hover:bg-white/20 text-white transition"
            aria-label="Close modal"
          >
            <X className="w-5 h-5" />
          </button>
          
          <div className="flex items-center gap-2 text-teal-200 text-xs font-semibold uppercase tracking-wider mb-1">
            <HeartHandshake className="w-4 h-4 text-emerald-300" />
            <span>Profile & Caregiver Customization</span>
          </div>
          <h2 className="text-xl sm:text-2xl font-bold">
            Edit Patient & Caregiver Details
          </h2>
          <p className="text-teal-100 text-xs mt-1">
            Update relationship status, contact details, or patient clinical parameters anytime.
          </p>
        </div>

        {/* Form Body */}
        <form onSubmit={handleSubmit} className="p-6 space-y-4 max-h-[75vh] overflow-y-auto">
          
          {success && (
            <div className="p-3 bg-emerald-50 border border-emerald-200 text-emerald-800 rounded-xl text-xs flex items-center gap-2 animate-fade-in">
              <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0" />
              <span>Profile and relationship details updated successfully!</span>
            </div>
          )}

          {/* SECTION 1: PATIENT DETAILS */}
          <div>
            <span className="text-[11px] font-extrabold uppercase tracking-wider text-slate-400 block mb-2">
              Elderly Patient Information
            </span>
            <div className="space-y-3 bg-slate-50 p-4 rounded-2xl border border-slate-200">
              <div>
                <label className="block text-xs font-semibold text-slate-700 mb-1">
                  Patient Full Name <span className="text-red-500">*</span>
                </label>
                <div className="relative">
                  <User className="w-4 h-4 text-slate-400 absolute left-3 top-3" />
                  <input
                    type="text"
                    required
                    value={patientName}
                    onChange={(e) => setPatientName(e.target.value)}
                    placeholder="e.g. Ramesh Sharma"
                    className="w-full pl-9 pr-3 py-2 bg-white border border-slate-300 rounded-xl text-sm focus:ring-2 focus:ring-teal-500 focus:outline-none"
                  />
                </div>
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block text-xs font-semibold text-slate-700 mb-1">Age</label>
                  <input
                    type="number"
                    min="50"
                    max="110"
                    value={age}
                    onChange={(e) => setAge(e.target.value)}
                    className="w-full px-3 py-2 bg-white border border-slate-300 rounded-xl text-sm focus:ring-2 focus:ring-teal-500 focus:outline-none"
                  />
                </div>
                <div>
                  <label className="block text-xs font-semibold text-slate-700 mb-1">State in NER</label>
                  <select
                    value={state}
                    onChange={(e) => setState(e.target.value)}
                    className="w-full px-3 py-2 bg-white border border-slate-300 rounded-xl text-sm focus:ring-2 focus:ring-teal-500 focus:outline-none"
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

              <div>
                <label className="block text-xs font-semibold text-slate-700 mb-1">Cognitive Condition / Stage</label>
                <input
                  type="text"
                  value={condition}
                  onChange={(e) => setCondition(e.target.value)}
                  placeholder="e.g. Early Dementia Support"
                  className="w-full px-3 py-2 bg-white border border-slate-300 rounded-xl text-sm focus:ring-2 focus:ring-teal-500 focus:outline-none"
                />
              </div>
            </div>
          </div>

          {/* SECTION 2: CAREGIVER & RELATIONSHIP DETAILS */}
          <div>
            <span className="text-[11px] font-extrabold uppercase tracking-wider text-slate-400 block mb-2">
              Caregiver & Relationship Customization
            </span>
            <div className="space-y-3 bg-teal-50/50 p-4 rounded-2xl border border-teal-200/80">
              <div>
                <label className="block text-xs font-semibold text-slate-700 mb-1">
                  Caregiver Full Name <span className="text-red-500">*</span>
                </label>
                <div className="relative">
                  <User className="w-4 h-4 text-teal-600 absolute left-3 top-3" />
                  <input
                    type="text"
                    required
                    value={caregiverName}
                    onChange={(e) => setCaregiverName(e.target.value)}
                    placeholder="e.g. Sita Sharma"
                    className="w-full pl-9 pr-3 py-2 bg-white border border-slate-300 rounded-xl text-sm focus:ring-2 focus:ring-teal-500 focus:outline-none"
                  />
                </div>
              </div>

              {/* Relationship Status Field & Quick Presets */}
              <div>
                <label className="block text-xs font-semibold text-slate-700 mb-1">
                  Relationship to Patient <span className="text-red-500">*</span>
                </label>
                
                {/* Preset Chips */}
                <div className="flex flex-wrap gap-1.5 mb-2">
                  {RELATION_PRESETS.map((preset) => (
                    <button
                      key={preset}
                      type="button"
                      onClick={() => setCaregiverRelation(preset)}
                      className={`text-[11px] px-2.5 py-1 rounded-lg border font-semibold transition ${
                        caregiverRelation.toLowerCase() === preset.toLowerCase()
                          ? 'bg-teal-700 text-white border-teal-700 shadow-sm'
                          : 'bg-white text-slate-600 border-slate-200 hover:border-teal-400 hover:bg-teal-50'
                      }`}
                    >
                      {preset}
                    </button>
                  ))}
                </div>

                {/* Custom input allows typing ANY relationship */}
                <input
                  type="text"
                  required
                  value={caregiverRelation}
                  onChange={(e) => setCaregiverRelation(e.target.value)}
                  placeholder="Type custom relationship (e.g. Son, Grandson, Spouse, Nephew, etc.)"
                  className="w-full px-3 py-2 bg-white border border-slate-300 rounded-xl text-sm focus:ring-2 focus:ring-teal-500 focus:outline-none"
                />
              </div>

              <div>
                <label className="block text-xs font-semibold text-slate-700 mb-1">
                  Caregiver Phone / Emergency Contact
                </label>
                <div className="relative">
                  <Phone className="w-4 h-4 text-slate-400 absolute left-3 top-3" />
                  <input
                    type="tel"
                    value={caregiverPhone}
                    onChange={(e) => setCaregiverPhone(e.target.value)}
                    placeholder="+91 98765 43210"
                    className="w-full pl-9 pr-3 py-2 bg-white border border-slate-300 rounded-xl text-sm focus:ring-2 focus:ring-teal-500 focus:outline-none"
                  />
                </div>
              </div>
            </div>
          </div>

          {/* Action Buttons */}
          <div className="pt-3 flex items-center justify-end gap-2 border-t border-slate-100">
            <button
              type="button"
              onClick={onClose}
              className="px-4 py-2.5 rounded-xl border border-slate-300 text-slate-700 font-semibold text-xs hover:bg-slate-50 transition"
            >
              Cancel
            </button>
            <button
              type="submit"
              disabled={saving}
              className="px-5 py-2.5 rounded-xl bg-teal-700 hover:bg-teal-800 text-white font-bold text-xs flex items-center gap-1.5 shadow-md transition disabled:opacity-50"
            >
              <Save className="w-4 h-4" />
              <span>{saving ? 'Saving Updates...' : 'Save Profile Changes'}</span>
            </button>
          </div>
        </form>

      </div>
    </div>
  );
}
