import React, { useState } from 'react';
import { WifiOff, RefreshCw, CheckCircle2, ShieldAlert } from 'lucide-react';
import { getPendingQueue, simulateCloudSync } from '../../services/storageService';

export default function OfflineBanner({ isOffline, onSyncComplete, t }) {
  const [syncing, setSyncing] = useState(false);
  const [syncFeedback, setSyncFeedback] = useState(null);
  const pendingItems = getPendingQueue();

  const handleSync = async () => {
    setSyncing(true);
    // Simulate network handshake and transmission
    setTimeout(async () => {
      const res = await simulateCloudSync();
      setSyncing(false);
      setSyncFeedback(res.message);
      if (onSyncComplete) onSyncComplete();
      setTimeout(() => setSyncFeedback(null), 4000);
    }, 1200);
  };

  if (!isOffline && pendingItems.length === 0 && !syncFeedback) {
    return null;
  }

  return (
    <div className="w-full bg-amber-500/15 border-b border-amber-500/30 px-4 py-2 transition-all">
      <div className="max-w-6xl mx-auto flex flex-wrap items-center justify-between gap-3 text-sm">
        <div className="flex items-center gap-2.5">
          {isOffline ? (
            <div className="flex items-center gap-1.5 px-2 py-0.5 rounded-md bg-amber-500 text-slate-900 font-bold text-xs uppercase tracking-wide">
              <WifiOff className="w-3.5 h-3.5" />
              Offline Mode
            </div>
          ) : (
            <div className="flex items-center gap-1.5 px-2 py-0.5 rounded-md bg-emerald-600 text-white font-bold text-xs uppercase tracking-wide">
              <CheckCircle2 className="w-3.5 h-3.5" />
              Online
            </div>
          )}

          <span className="text-slate-800 font-medium text-xs sm:text-sm">
            {isOffline 
              ? (t.offlineNotice || "Core games & reminders active locally. Data stored in local SQLite/IndexedDB.")
              : (pendingItems.length > 0 ? `${pendingItems.length} session(s) queued from remote NER offline use.` : "All records synchronized.")
            }
          </span>
        </div>

        <div className="flex items-center gap-2 ml-auto">
          {pendingItems.length > 0 && (
            <span className="bg-amber-100 text-amber-900 border border-amber-300 px-2 py-0.5 rounded-full text-xs font-bold">
              {pendingItems.length} queued
            </span>
          )}

          {!isOffline && pendingItems.length > 0 && (
            <button
              onClick={handleSync}
              disabled={syncing}
              className="flex items-center gap-1.5 bg-teal-600 hover:bg-teal-700 text-white text-xs font-semibold px-3 py-1 rounded-md shadow-sm transition-all disabled:opacity-50"
            >
              <RefreshCw className={`w-3.5 h-3.5 ${syncing ? 'animate-spin' : ''}`} />
              <span>{syncing ? 'Syncing...' : (t.syncNow || 'Sync to Caregiver Cloud')}</span>
            </button>
          )}

          {syncFeedback && (
            <span className="text-emerald-700 text-xs font-bold flex items-center gap-1 animate-fade-in">
              <CheckCircle2 className="w-3.5 h-3.5" />
              {syncFeedback}
            </span>
          )}
        </div>
      </div>
    </div>
  );
}
