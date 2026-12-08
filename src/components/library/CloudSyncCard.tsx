import React, { useState } from 'react';
import {
  Cloud,
  CloudUpload,
  CloudDownload,
  Copy,
  Check,
  KeyRound,
  Sparkles,
  LogOut,
  ShieldCheck,
  Trash2,
} from 'lucide-react';
import { useStudyStore } from '../../store/useStudyStore';
import {
  MIN_RECOVERY_PIN_LENGTH,
  createCloudSyncProfile,
  deleteCloudSyncProfile,
  loadCloudSyncMeta,
  loadSessionSyncPin,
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
  const [sessionPin, setSessionPin] = useState<string>(() => loadSessionSyncPin());
  const [newPin, setNewPin] = useState('');
  const [restoreCode, setRestoreCode] = useState('');
  const [restorePin, setRestorePin] = useState('');
  const [showRestoreForm, setShowRestoreForm] = useState(false);
  const [confirmDelete, setConfirmDelete] = useState(false);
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
    if (cleanPin.length < MIN_RECOVERY_PIN_LENGTH || /^(.)\1+$/.test(cleanPin)) {
      setStatus({
        ok: false,
        message: `Choose a Recovery Passphrase of at least ${MIN_RECOVERY_PIN_LENGTH} characters (not all repeating).`,
      });
      return;
    }
    setBusy(true);
    setStatus(null);
    try {
      const backup = exportStudyBackup();
      const res = await createCloudSyncProfile(cleanPin, backup);
      setMeta({ syncCode: res.syncCode, lastSyncedAt: res.updatedAt });
      setSessionPin(cleanPin);
      setNewPin('');
      setStatus({
        ok: true,
        message: `End-to-end encrypted Cloud Sync ready! Save ${res.syncCode} + your passphrase—Bituin cannot recover a lost passphrase.`,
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
    const pin = sessionPin.trim();
    if (!pin) {
      setStatus({ ok: false, message: 'Enter your Recovery Passphrase for this session first.' });
      return;
    }
    setBusy(true);
    setStatus(null);
    try {
      const backup = exportStudyBackup();
      const res = await pushCloudSyncBackup(meta.syncCode, pin, backup);
      setMeta({ ...meta, lastSyncedAt: res.updatedAt });
      setStatus({
        ok: true,
        message: `Encrypted & synced ${backup.highlights?.length ?? 0} highlights, ${backup.notes.length} notes, ${backup.journalEntries.length} journals, & ${backup.progress.quizScores?.length ?? 0} quizzes.`,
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
    const pin = sessionPin.trim();
    if (!pin) {
      setStatus({ ok: false, message: 'Enter your Recovery Passphrase for this session first.' });
      return;
    }
    setBusy(true);
    setStatus(null);
    try {
      const res = await restoreCloudSyncBackup(meta.syncCode, pin);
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

  const handleDeleteCloud = async () => {
    if (!meta) return;
    const pin = sessionPin.trim();
    if (!pin) {
      setStatus({
        ok: false,
        message: 'Enter your Recovery Passphrase to verify permanent cloud deletion.',
      });
      return;
    }
    setBusy(true);
    setStatus(null);
    try {
      await deleteCloudSyncProfile(meta.syncCode, pin);
      setMeta(null);
      setSessionPin('');
      setConfirmDelete(false);
      setStatus({
        ok: true,
        message: 'Permanently deleted your encrypted backup from Cloud Sync.',
      });
    } catch (err) {
      setStatus({
        ok: false,
        message: err instanceof Error ? err.message : 'Could not delete Cloud Sync backup.',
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
      setStatus({ ok: false, message: 'Enter both your Sync Code and Recovery Passphrase.' });
      return;
    }
    setBusy(true);
    setStatus(null);
    try {
      const res = await restoreCloudSyncBackup(cleanCode, cleanPin);
      const outcome = importStudyBackup(res.payload, restoreMode);
      if (outcome.ok) {
        setMeta({ syncCode: cleanCode, lastSyncedAt: res.updatedAt });
        setSessionPin(cleanPin);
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
    setSessionPin('');
    setConfirmDelete(false);
    setStatus({ ok: true, message: 'Unlinked Cloud Sync from this device (cloud copy kept).' });
  };

  return (
    <section className="mb-5 bg-[#FAF7F2] rounded-3xl p-4 sm:p-5 border border-[#DDD3C1] shadow-xs space-y-3">
      <div className="flex flex-wrap items-start justify-between gap-2">
        <div>
          <div className="inline-flex items-center gap-1.5 text-[0.6875rem] font-bold uppercase tracking-wider text-[#8B3A2B]">
            <Cloud className="w-3.5 h-3.5" />
            <span>Encrypted Cloud Sync</span>
          </div>
          <p className="text-xs text-[#666158] mt-0.5 leading-relaxed">
            End-to-end encrypted (AES-256-GCM) on your device before upload—journals and prayers stay private.
          </p>
        </div>
        {!isSelahPlus && (
          <button
            type="button"
            onClick={() => openSelahPlusModal('general')}
            className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full bg-[#F3E9D2] border border-[#D6CCBA] text-[0.65rem] font-bold text-[#8B3A2B] hover:bg-[#EAE0C8] cursor-pointer"
          >
            <Sparkles className="w-3 h-3" />
            <span>Bituin+</span>
          </button>
        )}
      </div>

      {meta ? (
        <div className="space-y-3">
          <div className="rounded-2xl bg-[#F3EFE6] border border-[#E5DFD5] p-3 flex flex-wrap items-center justify-between gap-2">
            <div>
              <div className="inline-flex items-center gap-1 text-[0.625rem] font-bold uppercase tracking-wider text-[#285842]">
                <ShieldCheck className="w-3 h-3" />
                <span>Your Sync Code</span>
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

          <div className="relative">
            <KeyRound className="w-3.5 h-3.5 text-[#8A8378] absolute left-3 top-1/2 -translate-y-1/2" />
            <input
              type="password"
              value={sessionPin}
              onChange={(e) => setSessionPin(e.target.value)}
              placeholder="Recovery Passphrase (held in session only)"
              className="w-full pl-8 pr-3 py-2 rounded-xl bg-white border border-[#DED7CB] text-xs text-[#24221E] focus:outline-none focus:border-[#8B3A2B]"
            />
          </div>

          <div className="grid sm:grid-cols-2 gap-2">
            <button
              type="button"
              disabled={busy}
              onClick={handlePush}
              className="inline-flex items-center justify-center gap-1.5 px-3 py-2.5 rounded-xl bg-[#8B3A2B] hover:bg-[#722E21] disabled:opacity-60 text-white text-xs font-semibold transition-colors cursor-pointer"
            >
              <CloudUpload className="w-3.5 h-3.5" />
              <span>{busy ? 'Syncing…' : 'Encrypt & Sync Now'}</span>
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

          <div className="pt-1 border-t border-[#EAE2D3] flex flex-wrap items-center justify-between gap-2">
            {!confirmDelete ? (
              <button
                type="button"
                onClick={() => setConfirmDelete(true)}
                className="inline-flex items-center gap-1 text-[0.6875rem] font-semibold text-[#8B3A2B] hover:underline cursor-pointer"
              >
                <Trash2 className="w-3 h-3" />
                <span>Delete Cloud Backup Permanently</span>
              </button>
            ) : (
              <div className="flex flex-wrap items-center gap-2 text-[0.6875rem]">
                <span className="font-semibold text-[#8B3A2B]">Erase cloud backup forever?</span>
                <button
                  type="button"
                  disabled={busy}
                  onClick={handleDeleteCloud}
                  className="px-2.5 py-1 rounded-lg bg-[#8B3A2B] text-white font-semibold cursor-pointer"
                >
                  Confirm Delete
                </button>
                <button
                  type="button"
                  onClick={() => setConfirmDelete(false)}
                  className="px-2 py-1 text-[#666158] font-semibold cursor-pointer"
                >
                  Cancel
                </button>
              </div>
            )}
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
                    minLength={MIN_RECOVERY_PIN_LENGTH}
                    value={newPin}
                    onChange={(e) => setNewPin(e.target.value)}
                    placeholder={`Create ${MIN_RECOVERY_PIN_LENGTH}+ char Recovery Passphrase`}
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
              <p className="text-[0.65rem] text-[#7A746A]">
                Save your Sync Code and Recovery Passphrase securely—backups are encrypted on-device and cannot be recovered if your passphrase is lost.
              </p>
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
                  placeholder="Recovery Passphrase"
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
