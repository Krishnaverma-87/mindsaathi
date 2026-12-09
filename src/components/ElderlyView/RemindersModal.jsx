import React, { useState } from 'react';
import { 
  X, 
  CheckCircle2, 
  Circle, 
  Volume2, 
  Pill, 
  Droplet, 
  Calendar, 
  Clock, 
  Sparkles,
  Plus,
  Trash2
} from 'lucide-react';
import { 
  getStoredReminders, 
  toggleReminderCompletion,
  addNewReminder,
  deleteReminder
} from '../../services/storageService';
import { speakText } from '../../services/speechService';

export default function RemindersModal({ onClose, audioAssist, language, t, onDataUpdated }) {
  const [reminders, setReminders] = useState(getStoredReminders());
  const [showAddForm, setShowAddForm] = useState(false);
  const [title, setTitle] = useState('');
  const [time, setTime] = useState('08:00 AM');
  const [category, setCategory] = useState('medication');
  const [dosage, setDosage] = useState('');

  const handleToggle = (id) => {
    const updated = toggleReminderCompletion(id);
    setReminders(updated);
    if (onDataUpdated) onDataUpdated();

    const item = updated.find(r => r.id === id);
    if (item && audioAssist) {
      const msg = item.completed 
        ? `Marked ${item.title} as completed. Good job!` 
        : `Marked ${item.title} as pending.`;
      speakText(msg, language);
    }
  };

  const handleAddSubmit = (e) => {
    e.preventDefault();
    if (!title.trim()) return;

    const updated = addNewReminder({
      title: title.trim(),
      time: time || '08:00 AM',
      category: category || 'medication',
      dosage: dosage.trim() || 'Take as instructed',
      audioText: `Reminder for ${title.trim()} scheduled at ${time}.`
    });

    setReminders(updated);
    setTitle('');
    setDosage('');
    setShowAddForm(false);
    if (onDataUpdated) onDataUpdated();

    if (audioAssist) {
      speakText(`Added new reminder for ${title.trim()} at ${time}.`, language);
    }
  };

  const handleDelete = (id, e) => {
    e.stopPropagation();
    const updated = deleteReminder(id);
    setReminders(updated);
    if (onDataUpdated) onDataUpdated();
    if (audioAssist) {
      speakText("Reminder deleted.", language);
    }
  };

  const handleSpeakItem = (item, e) => {
    e.stopPropagation();
    speakText(item.audioText || item.title, language);
  };

  const getCategoryIcon = (cat) => {
    if (cat === 'medication') return <Pill className="w-5 h-5 text-rose-500" />;
    if (cat === 'hydration') return <Droplet className="w-5 h-5 text-blue-500" />;
    return <Calendar className="w-5 h-5 text-amber-500" />;
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-4 bg-slate-900/60 backdrop-blur-sm animate-fade-in">
      <div className="bg-white rounded-3xl max-w-lg w-full p-4 sm:p-6 md:p-8 shadow-2xl border-2 sm:border-4 border-teal-500/20 max-h-[92vh] flex flex-col relative overflow-hidden">
        {/* Header */}
        <div className="flex items-center justify-between pb-3 sm:pb-4 border-b border-slate-200">
          <div>
            <h2 className="text-xl sm:text-2xl font-extrabold text-slate-800">
              {t.remindersTitle || "Daily Reminders & Wellness"}
            </h2>
            <p className="text-[11px] sm:text-xs text-slate-500 mt-0.5">
              {reminders.filter(r => r.completed).length} of {reminders.length} tasks completed today
            </p>
          </div>
          <div className="flex items-center gap-1.5 sm:gap-2">
            <button
              onClick={() => setShowAddForm(!showAddForm)}
              className="px-2.5 sm:px-3 py-1.5 rounded-xl bg-teal-50 hover:bg-teal-100 text-teal-700 font-bold text-xs flex items-center gap-1 transition"
            >
              <Plus className="w-3.5 h-3.5" />
              <span>{showAddForm ? "Cancel" : "Add"}</span>
            </button>
            <button
              onClick={onClose}
              className="p-1.5 sm:p-2 rounded-full bg-slate-100 hover:bg-slate-200 text-slate-600 transition-all"
            >
              <X className="w-5 h-5" />
            </button>
          </div>
        </div>

        {/* Add Reminder Form */}
        {showAddForm && (
          <form onSubmit={handleAddSubmit} className="py-3 px-4 my-2 bg-teal-50/70 border border-teal-200 rounded-2xl space-y-3 animate-fade-in">
            <h3 className="font-extrabold text-slate-800 text-xs sm:text-sm flex items-center gap-1.5">
              <Plus className="w-4 h-4 text-teal-600" /> Create New Patient Reminder
            </h3>
            <div>
              <label className="block text-[11px] font-bold text-slate-600 mb-1">Reminder Name</label>
              <input
                type="text"
                required
                placeholder="e.g. Morning Blood Pressure Tablet"
                value={title}
                onChange={(e) => setTitle(e.target.value)}
                className="w-full px-3 py-2 bg-white rounded-xl border border-slate-300 text-xs sm:text-sm focus:outline-none focus:ring-2 focus:ring-teal-500"
              />
            </div>
            <div className="grid grid-cols-2 gap-2">
              <div>
                <label className="block text-[11px] font-bold text-slate-600 mb-1">Time</label>
                <input
                  type="text"
                  placeholder="e.g. 08:00 AM"
                  value={time}
                  onChange={(e) => setTime(e.target.value)}
                  className="w-full px-3 py-2 bg-white rounded-xl border border-slate-300 text-xs sm:text-sm focus:outline-none focus:ring-2 focus:ring-teal-500"
                />
              </div>
              <div>
                <label className="block text-[11px] font-bold text-slate-600 mb-1">Category</label>
                <select
                  value={category}
                  onChange={(e) => setCategory(e.target.value)}
                  className="w-full px-3 py-2 bg-white rounded-xl border border-slate-300 text-xs sm:text-sm focus:outline-none focus:ring-2 focus:ring-teal-500"
                >
                  <option value="medication">💊 Medicine</option>
                  <option value="hydration">💧 Hydration</option>
                  <option value="routine">🚶 Routine</option>
                </select>
              </div>
            </div>
            <div>
              <label className="block text-[11px] font-bold text-slate-600 mb-1">Instructions / Dosage (Optional)</label>
              <input
                type="text"
                placeholder="e.g. 1 tablet with warm water after breakfast"
                value={dosage}
                onChange={(e) => setDosage(e.target.value)}
                className="w-full px-3 py-2 bg-white rounded-xl border border-slate-300 text-xs sm:text-sm focus:outline-none focus:ring-2 focus:ring-teal-500"
              />
            </div>
            <button
              type="submit"
              className="w-full py-2.5 bg-teal-700 hover:bg-teal-800 text-white font-extrabold rounded-xl text-xs sm:text-sm flex items-center justify-center gap-1.5 shadow-sm transition"
            >
              <CheckCircle2 className="w-4 h-4" /> Save Reminder
            </button>
          </form>
        )}

        {/* Reminders List */}
        <div className="overflow-y-auto py-3 space-y-2.5 sm:space-y-3 flex-1 pr-1">
          {reminders.length === 0 ? (
            <div className="text-center py-10 px-4 bg-slate-50 rounded-2xl border-2 border-dashed border-slate-200">
              <Calendar className="w-10 h-10 text-teal-600/60 mx-auto mb-2" />
              <h3 className="font-extrabold text-slate-700 text-sm sm:text-base">No Reminders Scheduled Yet</h3>
              <p className="text-xs text-slate-500 max-w-xs mx-auto mt-1 mb-4 leading-relaxed">
                Keep track of daily medications, drinking water, and morning walks.
              </p>
              <button
                type="button"
                onClick={() => setShowAddForm(true)}
                className="px-4 py-2 bg-teal-700 hover:bg-teal-800 text-white font-bold rounded-xl text-xs inline-flex items-center gap-1.5 shadow-sm transition"
              >
                <Plus className="w-4 h-4" />
                <span>Create First Reminder</span>
              </button>
            </div>
          ) : (
            reminders.map((item) => (
              <div
                key={item.id}
                onClick={() => handleToggle(item.id)}
                className={`p-3.5 sm:p-4 rounded-2xl border-2 transition-all cursor-pointer flex items-center justify-between gap-3 ${
                  item.completed
                    ? 'bg-slate-50 border-slate-200 opacity-75'
                    : 'bg-white border-teal-200 hover:border-teal-400 shadow-sm hover:shadow-md'
                }`}
              >
                <div className="flex items-start gap-2.5 sm:gap-3 flex-1 min-w-0">
                  <div className="p-2 rounded-xl bg-slate-100 shrink-0 mt-0.5">
                    {getCategoryIcon(item.category)}
                  </div>
                  <div className="min-w-0 flex-1">
                    <div className="flex items-center gap-2 flex-wrap">
                      <span className={`font-bold text-sm sm:text-base truncate ${
                        item.completed ? 'line-through text-slate-500' : 'text-slate-800'
                      }`}>
                        {item.title}
                      </span>
                      <span className="text-[10px] sm:text-[11px] font-bold text-slate-500 bg-slate-100 px-2 py-0.5 rounded-full flex items-center gap-1 shrink-0">
                        <Clock className="w-3 h-3 text-slate-400" />
                        {item.time}
                      </span>
                    </div>
                    {item.dosage && (
                      <p className="text-xs text-slate-600 mt-0.5 truncate">
                        {item.dosage}
                      </p>
                    )}
                  </div>
                </div>

                <div className="flex items-center gap-1.5 sm:gap-2 shrink-0">
                  <button
                    type="button"
                    onClick={(e) => handleSpeakItem(item, e)}
                    className="p-2 rounded-xl bg-slate-100 hover:bg-teal-50 text-slate-600 hover:text-teal-600 transition"
                    title="Read Aloud"
                  >
                    <Volume2 className="w-4 h-4" />
                  </button>
                  <button
                    type="button"
                    onClick={(e) => handleDelete(item.id, e)}
                    className="p-2 rounded-xl bg-slate-100 hover:bg-rose-50 text-slate-400 hover:text-rose-600 transition"
                    title="Delete Reminder"
                  >
                    <Trash2 className="w-4 h-4" />
                  </button>
                  <div className="text-teal-600 pl-0.5">
                    {item.completed ? (
                      <CheckCircle2 className="w-6 h-6 sm:w-7 sm:h-7 text-emerald-600 fill-emerald-100" />
                    ) : (
                      <Circle className="w-6 h-6 sm:w-7 sm:h-7 text-slate-300 hover:text-teal-500" />
                    )}
                  </div>
                </div>
              </div>
            ))
          )}
        </div>

        {/* Footer */}
        <div className="pt-3 sm:pt-4 border-t border-slate-200 flex items-center justify-between text-xs text-slate-500">
          <span>Tap item to toggle completion</span>
          <button
            onClick={onClose}
            className="px-4 py-2 bg-teal-700 hover:bg-teal-800 text-white font-bold rounded-xl text-xs"
          >
            Done
          </button>
        </div>
      </div>
    </div>
  );
}
