import React, { useState } from 'react';
import { Cloud, CloudUpload, CloudDownload, Copy, Check, KeyRound, Sparkles, LogOut } from 'lucide-react';
import { useStudyStore } from '../../store/useStudyStore';
import {
  createCloudSyncProfile,
  loadCloudSyncMeta,
  pushCloudSyncBackup,
  restoreCloudSyncBackup,
  saveCloudSyncMeta,
  type CloudSyncMeta,
} from '../../services/cloudSyncApi';

interface CloudSyncCardProps {
  restoreMode: 'merge' | 'replace';
}

export const CloudSyncCard: React.FC<CloudSyncCardProps> = ({ restoreMode }) => {
  const { exportStudyBackup, importStudyBackup, isSelahPlus, openSelahPlusModal } = useStudyStore();

  const [meta, setMeta] = useState<CloudSyncMeta | null>(() => loadCloudSyncMeta());
  const [newPin, setNewPin] = useState('');
  const [restoreCode, setRestoreCode] = useState('');
  const [restorePin, setRestorePin] = useState('');
  const [showRestoreForm, setShowRestoreForm] = useState(false);
  const [busy, setBusy] = useState(false);
  const [copied, setCopied] = useState(false);
  const [status, setStatus] = useState<{ ok: boolean; message: string } | null>(null);

  const handleCreate = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!isSelahPlus) {
      openSelahPlusModal('general');
      return;
    }
    const cleanPin = newPin.trim();
    if (cleanPin.length < 4) {
      setStatus({ ok: false, message: 'Choose a Recovery PIN of at least 4 characters.' });
      return;
    }
    setBusy(true);
    setStatus(null);
    try {
      const backup = exportStudyBackup();
      const res = await createCloudSyncProfile(cleanPin, backup);
      setMeta({ syncCode: res.syncCode, pin: cleanPin, lastSyncedAt: res.updatedAt });
      setNewPin('');
      setStatus({
        ok: true,
        message: `Cloud Sync ready! Save your code ${res.syncCode} + PIN to restore on iOS, Android, or Web.`,
      });
    } catch (err) {
      setStatus({
        ok: false,
        message: err instanceof Error ? err.message : 'Could not enable Cloud Sync.',
      });
    } finally {
      setBusy(false);
    }
  };

  const handlePush = async () => {
    if (!meta) return;
    if (!isSelahPlus) {
      openSelahPlusModal('general');
      return;
    }
    setBusy(true);
    setStatus(null);
    try {
      const backup = exportStudyBackup();
      const res = await pushCloudSyncBackup(meta.syncCode, meta.pin, backup);
      setMeta({ ...meta, lastSyncedAt: res.updatedAt });
      setStatus({
        ok: true,
        message: `Synced ${backup.highlights?.length ?? 0} highlights, ${backup.notes.length} notes, ${backup.journalEntries.length} journals, & ${backup.progress.quizScores?.length ?? 0} quizzes to cloud.`,
      });
    } catch (err) {
      setStatus({
        ok: false,
        message: err instanceof Error ? err.message : 'Could not push backup to cloud.',
      });
    } finally {
      setBusy(false);
    }
  };

  const handlePullLinked = async () => {
    if (!meta) return;
    setBusy(true);
    setStatus(null);
    try {
      const res = await restoreCloudSyncBackup(meta.syncCode, meta.pin);
      const outcome = importStudyBackup(res.payload, restoreMode);
      setMeta({ ...meta, lastSyncedAt: res.updatedAt });
      setStatus({ ok: outcome.ok, message: outcome.summary });
    } catch (err) {
      setStatus({
        ok: false,
        message: err instanceof Error ? err.message : 'Could not pull backup from cloud.',
      });
    } finally {
      setBusy(false);
    }
  };

  const handleRestoreFromCode = async (e: React.FormEvent) => {
    e.preventDefault();
    const cleanCode = restoreCode.trim().toUpperCase();
    const cleanPin = restorePin.trim();
    if (!cleanCode || !cleanPin) {
      setStatus({ ok: false, message: 'Enter both your Sync Code and Recovery PIN.' });
      return;
    }
    setBusy(true);
    setStatus(null);
    try {
      const res = await restoreCloudSyncBackup(cleanCode, cleanPin);
      const outcome = importStudyBackup(res.payload, restoreMode);
      if (outcome.ok) {
        setMeta({ syncCode: cleanCode, pin: cleanPin, lastSyncedAt: res.updatedAt });
        setShowRestoreForm(false);
        setRestoreCode('');
        setRestorePin('');
      }
      setStatus({ ok: outcome.ok, message: outcome.summary });
    } catch (err) {
      setStatus({
        ok: false,
        message: err instanceof Error ? err.message : 'Could not restore from Cloud Sync.',
      });
    } finally {
      setBusy(false);
    }
  };

  const handleCopyCode = async () => {
    if (!meta?.syncCode || typeof navigator === 'undefined' || !navigator.clipboard) return;
    await navigator.clipboard.writeText(meta.syncCode);
    setCopied(true);
    setTimeout(() => setCopied(false), 1800);
  };

  const handleUnlink = () => {
    saveCloudSyncMeta(null);
    setMeta(null);
    setStatus({ ok: true, message: 'Unlinked Cloud Sync from this browser/device.' });
  };

  return (
    <section className="mb-5 bg-[#FAF7F2] rounded-3xl p-4 sm:p-5 border border-[#DDD3C1] shadow-xs space-y-3">
      <div className="flex flex-wrap items-start justify-between gap-2">
        <div>
          <div className="inline-flex items-center gap-1.5 text-[0.6875rem] font-bold uppercase tracking-wider text-[#8B3A2B]">
            <Cloud className="w-3.5 h-3.5" />
            <span>Cloud Sync &amp; Cross-Device Restore</span>
          </div>
          <p className="text-xs text-[#666158] mt-0.5 leading-relaxed">
            Sync highlights, journals, notes, quiz mastery, and Selah+ unlocks across Web, iOS, and Android.
          </p>
        </div>
        {!isSelahPlus && (
          <button
            type="button"
            onClick={() => openSelahPlusModal('general')}
            className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full bg-[#F3E9D2] border border-[#D6CCBA] text-[0.65rem] font-bold text-[#8B3A2B] hover:bg-[#EAE0C8] cursor-pointer"
          >
            <Sparkles className="w-3 h-3" />
            <span>Selah+</span>
          </button>
        )}
      </div>

      {meta ? (
        <div className="space-y-3">
          <div className="rounded-2xl bg-[#F3EFE6] border border-[#E5DFD5] p-3 flex flex-wrap items-center justify-between gap-2">
            <div>
              <div className="text-[0.625rem] font-bold uppercase tracking-wider text-[#7A746A]">
                Your Sync Code
              </div>
              <div className="font-mono text-sm font-bold text-[#24221E] tracking-wide">
                {meta.syncCode}
              </div>
              {meta.lastSyncedAt && (
                <div className="text-[0.65rem] text-[#6F6B64] mt-0.5">
                  Last synced: {new Date(meta.lastSyncedAt).toLocaleString()}
                </div>
              )}
            </div>
            <div className="flex items-center gap-1.5">
              <button
                type="button"
                onClick={handleCopyCode}
                className="inline-flex items-center gap-1 px-2.5 py-1.5 rounded-xl bg-white border border-[#DED7CB] text-xs font-semibold text-[#24221E] hover:border-[#8B3A2B] cursor-pointer"
              >
                {copied ? <Check className="w-3.5 h-3.5 text-[#285842]" /> : <Copy className="w-3.5 h-3.5" />}
                <span>{copied ? 'Copied' : 'Copy'}</span>
              </button>
              <button
                type="button"
                onClick={handleUnlink}
                title="Unlink this device"
                className="p-1.5 rounded-xl bg-white border border-[#DED7CB] text-[#7A746A] hover:text-[#8B3A2B] cursor-pointer"
              >
                <LogOut className="w-3.5 h-3.5" />
              </button>
            </div>
          </div>

          <div className="grid sm:grid-cols-2 gap-2">
            <button
              type="button"
              disabled={busy}
              onClick={handlePush}
              className="inline-flex items-center justify-center gap-1.5 px-3 py-2.5 rounded-xl bg-[#8B3A2B] hover:bg-[#722E21] disabled:opacity-60 text-white text-xs font-semibold transition-colors cursor-pointer"
            >
              <CloudUpload className="w-3.5 h-3.5" />
              <span>{busy ? 'Syncing…' : 'Sync to Cloud Now'}</span>
            </button>

            <button
              type="button"
              disabled={busy}
              onClick={handlePullLinked}
              className="inline-flex items-center justify-center gap-1.5 px-3 py-2.5 rounded-xl bg-[#F3EFE6] hover:bg-[#EAE3D5] border border-[#DED7CB] disabled:opacity-60 text-[#24221E] text-xs font-semibold transition-colors cursor-pointer"
            >
              <CloudDownload className="w-3.5 h-3.5 text-[#285842]" />
              <span>Pull ({restoreMode === 'merge' ? 'Merge' : 'Replace'})</span>
            </button>
          </div>
        </div>
      ) : (
        <div className="space-y-3">
          {!showRestoreForm ? (
            <form onSubmit={handleCreate} className="space-y-2">
              <div className="flex flex-col sm:flex-row gap-2">
                <div className="relative flex-1">
                  <KeyRound className="w-3.5 h-3.5 text-[#8A8378] absolute left-3 top-1/2 -translate-y-1/2" />
                  <input
                    type="password"
                    value={newPin}
                    onChange={(e) => setNewPin(e.target.value)}
                    placeholder="Choose a 4+ char Recovery PIN"
                    className="w-full pl-8 pr-3 py-2 rounded-xl bg-white border border-[#DED7CB] text-xs text-[#24221E] focus:outline-none focus:border-[#8B3A2B]"
                  />
                </div>
                <button
                  type="submit"
                  disabled={busy}
                  className="inline-flex items-center justify-center gap-1.5 px-4 py-2 rounded-xl bg-[#8B3A2B] hover:bg-[#722E21] disabled:opacity-60 text-white text-xs font-semibold cursor-pointer shrink-0"
                >
                  <CloudUpload className="w-3.5 h-3.5" />
                  <span>{busy ? 'Creating…' : isSelahPlus ? 'Create Sync Code' : 'Unlock Cloud Sync'}</span>
                </button>
              </div>
              <button
                type="button"
                onClick={() => setShowRestoreForm(true)}
                className="text-[0.6875rem] font-semibold text-[#8B3A2B] hover:underline cursor-pointer"
              >
                Already have a Sync Code from another device? Restore here
              </button>
            </form>
          ) : (
            <form onSubmit={handleRestoreFromCode} className="space-y-2">
              <div className="grid sm:grid-cols-2 gap-2">
                <input
                  type="text"
                  value={restoreCode}
                  onChange={(e) => setRestoreCode(e.target.value.toUpperCase())}
                  placeholder="SELAH-XXXX-XXXX"
                  className="px-3 py-2 rounded-xl bg-white border border-[#DED7CB] text-xs font-mono text-[#24221E] focus:outline-none focus:border-[#8B3A2B]"
                />
                <input
                  type="password"
                  value={restorePin}
                  onChange={(e) => setRestorePin(e.target.value)}
                  placeholder="Recovery PIN"
                  className="px-3 py-2 rounded-xl bg-white border border-[#DED7CB] text-xs text-[#24221E] focus:outline-none focus:border-[#8B3A2B]"
                />
              </div>
              <div className="flex flex-wrap items-center gap-2">
                <button
                  type="submit"
                  disabled={busy}
                  className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl bg-[#285842] hover:bg-[#1F4533] disabled:opacity-60 text-white text-xs font-semibold cursor-pointer"
                >
                  <CloudDownload className="w-3.5 h-3.5" />
                  <span>{busy ? 'Restoring…' : `Restore (${restoreMode === 'merge' ? 'Merge' : 'Replace'})`}</span>
                </button>
                <button
                  type="button"
                  onClick={() => setShowRestoreForm(false)}
                  className="text-xs font-semibold text-[#666158] hover:text-[#24221E] cursor-pointer px-2 py-1"
                >
                  Cancel
                </button>
              </div>
            </form>
          )}
        </div>
      )}

      {status && (
        <div
          className={`text-xs px-3 py-2 rounded-xl border ${
            status.ok
              ? 'bg-[#EBF2ED] border-[#C6DBC9] text-[#285842]'
              : 'bg-[#FAECE5] border-[#ECCDC0] text-[#8B3A2B]'
          }`}
        >
          {status.message}
        </div>
      )}
    </section>
  );
};
