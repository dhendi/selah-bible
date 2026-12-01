import React, { useState } from 'react';
import { X, Shield, BarChart3, Check, Ban, RefreshCw } from 'lucide-react';
import type { AdminAnalyticsRow } from '../../types/sponsorship';
import {
  createAdminEvent,
  createAdminScripture,
  createAdminStudy,
  fetchAdminAnalytics,
  fetchAdminOverview,
  reviewApplication,
  rotatePartnerReportToken,
  updateAdminEventStatus,
  updateAdminPartner,
  updateAdminStudyStatus,
  updateAdminTier,
  type AdminOverviewData,
} from '../../services/sponsorshipApi';

interface AdminConsoleModalProps {
  open: boolean;
  onClose: () => void;
  onDataUpdated: () => void;
}

const SESSION_KEY = 'selah_partner_admin_token_v1';

export const AdminConsoleModal: React.FC<AdminConsoleModalProps> = ({
  open,
  onClose,
  onDataUpdated,
}) => {
  const [token, setToken] = useState<string>(() => {
    try {
      return sessionStorage.getItem(SESSION_KEY) || '';
    } catch {
      return '';
    }
  });
  const [tokenInput, setTokenInput] = useState('');
  const [overview, setOverview] = useState<AdminOverviewData | null>(null);
  const [analytics, setAnalytics] = useState<AdminAnalyticsRow[]>([]);
  const [analyticsDays, setAnalyticsDays] = useState(30);
  const [tab, setTab] = useState<'apps' | 'partners' | 'content' | 'tiers' | 'analytics'>('apps');
  const [loading, setLoading] = useState(false);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);

  // Quick Scripture of the Week form state
  const [sotwRef, setSotwRef] = useState('');
  const [sotwChap, setSotwChap] = useState('');
  const [sotwVerseNum, setSotwVerseNum] = useState('1');
  const [sotwText, setSotwText] = useState('');
  const [sotwReflection, setSotwReflection] = useState('');
  const [sotwSponsorId, setSotwSponsorId] = useState('');

  // Quick Event creation form state
  const [evtSponsorId, setEvtSponsorId] = useState('');
  const [evtTitle, setEvtTitle] = useState('');
  const [evtType, setEvtType] = useState('service');
  const [evtStartsAt, setEvtStartsAt] = useState('');
  const [evtLocation, setEvtLocation] = useState('');
  const [evtDesc, setEvtDesc] = useState('');
  const [evtRegUrl, setEvtRegUrl] = useState('');

  // Quick Study creation form state
  const [stSponsorId, setStSponsorId] = useState('');
  const [stTitle, setStTitle] = useState('');
  const [stDesc, setStDesc] = useState('');
  const [stLessonTitle, setStLessonTitle] = useState('');
  const [stLessonRef, setStLessonRef] = useState('');
  const [stLessonChap, setStLessonChap] = useState('');
  const [stLessonSummary, setStLessonSummary] = useState('');

  const [reportNotice, setReportNotice] = useState<string | null>(null);

  if (!open) return null;

  const loadAdmin = async (activeToken: string, days = analyticsDays) => {
    setLoading(true);
    setErrorMsg(null);
    try {
      const [ov, an] = await Promise.all([
        fetchAdminOverview(activeToken),
        fetchAdminAnalytics(activeToken, days),
      ]);
      setOverview(ov);
      setAnalytics(an.rows);
      setToken(activeToken);
      try {
        sessionStorage.setItem(SESSION_KEY, activeToken);
      } catch {
        // Ignore session storage errors
      }
    } catch (err) {
      setErrorMsg(err instanceof Error ? err.message : 'Authentication failed');
      setOverview(null);
    } finally {
      setLoading(false);
    }
  };

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!tokenInput.trim()) return;
    await loadAdmin(tokenInput.trim());
  };

  const handleLogout = () => {
    try {
      sessionStorage.removeItem(SESSION_KEY);
    } catch {
      // ignore
    }
    setToken('');
    setOverview(null);
  };

  const runAction = async (fn: () => Promise<unknown>) => {
    setLoading(true);
    setErrorMsg(null);
    try {
      await fn();
      await loadAdmin(token);
      onDataUpdated();
    } catch (err) {
      setErrorMsg(err instanceof Error ? err.message : 'Action failed');
    } finally {
      setLoading(false);
    }
  };

  const handleCreateScripture = async (e: React.FormEvent) => {
    e.preventDefault();
    await runAction(() =>
      createAdminScripture(token, {
        reference: sotwRef,
        chapterId: sotwChap.toUpperCase(),
        verseStart: Number(sotwVerseNum) || 1,
        verseEnd: Number(sotwVerseNum) || 1,
        verseText: sotwText,
        reflection: sotwReflection,
        sponsorId: sotwSponsorId || undefined,
      })
    );
    setSotwRef('');
    setSotwChap('');
    setSotwText('');
    setSotwReflection('');
  };

  const handleCreateEvent = async (e: React.FormEvent) => {
    e.preventDefault();
    const sponsorId = evtSponsorId || String(overview?.partners[0]?.id || '');
    if (!sponsorId) return;
    await runAction(() =>
      createAdminEvent(token, {
        sponsorId,
        title: evtTitle,
        description: evtDesc,
        eventType: evtType,
        startsAt: new Date(evtStartsAt).toISOString(),
        locationText: evtLocation || undefined,
        registrationUrl: evtRegUrl || undefined,
      })
    );
    setEvtTitle('');
    setEvtDesc('');
    setEvtLocation('');
    setEvtRegUrl('');
  };

  const handleCreateStudy = async (e: React.FormEvent) => {
    e.preventDefault();
    const sponsorId = stSponsorId || String(overview?.partners[0]?.id || '');
    if (!sponsorId) return;
    const chap = stLessonChap.toUpperCase() || 'PSA-23';
    await runAction(() =>
      createAdminStudy(token, {
        sponsorId,
        title: stTitle,
        description: stDesc,
        scriptureRefs: [chap],
        lessons: [
          {
            title: stLessonTitle || 'Lesson 1',
            chapterId: chap,
            reference: stLessonRef || 'Psalm 23',
            summary: stLessonSummary || stDesc,
          },
        ],
      })
    );
    setStTitle('');
    setStDesc('');
    setStLessonTitle('');
    setStLessonRef('');
    setStLessonChap('');
    setStLessonSummary('');
  };

  const handleCopyReportLink = async (partnerId: string, partnerName: string) => {
    setErrorMsg(null);
    setReportNotice(null);
    try {
      const { reportToken } = await rotatePartnerReportToken(token, partnerId);
      const url = `${window.location.origin}${window.location.pathname}?partnerReport=${reportToken}`;
      try {
        await navigator.clipboard.writeText(url);
        setReportNotice(`Copied report link for ${partnerName} (token: ${reportToken})`);
      } catch {
        setReportNotice(`Report token for ${partnerName}: ${reportToken}`);
      }
      await loadAdmin(token);
    } catch (err) {
      setErrorMsg(err instanceof Error ? err.message : 'Unable to generate report link');
    }
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-end sm:items-center justify-center bg-[#24221E]/50 backdrop-blur-xs p-0 sm:p-4"
      role="dialog"
      aria-modal="true"
      aria-label="Partner Administration Console"
      onClick={onClose}
    >
      <div
        className="w-full sm:max-w-2xl max-h-[90dvh] overflow-y-auto bg-[#FBF8F1] text-[#24221E] rounded-t-3xl sm:rounded-2xl border border-[#DDD3C1] shadow-2xl p-5 sm:p-6 pb-24 sm:pb-6"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-center justify-between gap-3 mb-4">
          <div className="flex items-center gap-2">
            <Shield className="w-4 h-4 text-[#8B3A2B]" />
            <h2 className="text-lg font-serif font-bold">Partner Administration</h2>
          </div>
          <div className="flex items-center gap-2">
            {overview && (
              <button
                onClick={() => loadAdmin(token)}
                className="p-1.5 rounded-full border border-[#DDD3C1] bg-[#FAF7F2] text-[#666158] hover:text-[#24221E] cursor-pointer"
                title="Refresh admin data"
              >
                <RefreshCw className={`w-3.5 h-3.5 ${loading ? 'animate-spin' : ''}`} />
              </button>
            )}
            <button
              onClick={onClose}
              className="p-1.5 rounded-full border border-[#DDD3C1] bg-[#FAF7F2] text-[#666158] hover:text-[#24221E] cursor-pointer"
              aria-label="Close admin console"
            >
              <X className="w-4 h-4" />
            </button>
          </div>
        </div>

        {!overview ? (
          <form onSubmit={handleLogin} className="space-y-3 text-xs">
            <p className="text-[#666158]">
              Enter your Cloudflare Worker <code className="font-mono">ADMIN_API_TOKEN</code>{' '}
              to review applications, manage tiers, approve content, and view aggregate reports.
            </p>
            <input
              type="password"
              value={tokenInput || token}
              onChange={(e) => setTokenInput(e.target.value)}
              placeholder="Paste ADMIN_API_TOKEN"
              className="w-full px-3 py-2 rounded-lg bg-[#FAF7F2] border border-[#DDD3C1] font-mono"
            />
            {errorMsg && (
              <div className="p-2.5 rounded-lg bg-[#FDECEC] border border-[#E6B8B8] text-[#8B2B2B]">
                {errorMsg}
              </div>
            )}
            <button
              type="submit"
              disabled={loading}
              className="px-4 py-2 rounded-xl bg-[#24221E] text-[#FBF8F1] font-semibold cursor-pointer"
            >
              {loading ? 'Verifying…' : 'Sign In as Admin'}
            </button>
          </form>
        ) : (
          <div className="space-y-4 text-xs">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <div className="flex flex-wrap gap-1">
                {(
                  [
                    ['apps', `Apps (${overview.applications.length})`],
                    ['partners', `Partners (${overview.partners.length})`],
                    ['content', 'Content'],
                    ['tiers', 'Tiers'],
                    ['analytics', 'Analytics & Audit'],
                  ] as const
                ).map(([id, label]) => (
                  <button
                    key={id}
                    onClick={() => setTab(id)}
                    className={`px-2.5 py-1.5 rounded-lg font-semibold cursor-pointer ${
                      tab === id
                        ? 'bg-[#8B3A2B] text-white'
                        : 'bg-[#F3EFE6] text-[#5C5852] hover:text-[#24221E]'
                    }`}
                  >
                    {label}
                  </button>
                ))}
              </div>
              <button
                onClick={handleLogout}
                className="text-[0.7rem] text-[#8B3A2B] hover:underline cursor-pointer"
              >
                Sign out
              </button>
            </div>

            {errorMsg && (
              <div className="p-2.5 rounded-lg bg-[#FDECEC] border border-[#E6B8B8] text-[#8B2B2B]">
                {errorMsg}
              </div>
            )}

            {/* Applications Tab */}
            {tab === 'apps' && (
              <div className="space-y-2">
                {overview.applications.length === 0 ? (
                  <p className="text-[#666158] py-4 text-center">No applications yet.</p>
                ) : (
                  overview.applications.map((app) => (
                    <div
                      key={String(app.id)}
                      className="p-3 rounded-xl bg-[#FAF7F2] border border-[#DDD3C1] space-y-1.5"
                    >
                      <div className="flex items-center justify-between gap-2">
                        <span className="font-serif font-bold text-sm">
                          {String(app.organization_name)}
                        </span>
                        <span className="px-2 py-0.5 rounded-full bg-[#F3EFE6] uppercase text-[0.625rem] font-semibold">
                          {String(app.status)}
                        </span>
                      </div>
                      <p className="text-[#484642]">{String(app.short_description)}</p>
                      <p className="text-[0.68rem] text-[#666158]">
                        {String(app.category)} · {String(app.contact_name)} ({String(app.contact_email)})
                      </p>
                      {app.status === 'pending' && (
                        <div className="flex flex-wrap gap-1.5 pt-1">
                          <button
                            onClick={() =>
                              runAction(() => reviewApplication(token, String(app.id), 'approve', false))
                            }
                            className="inline-flex items-center gap-1 px-2.5 py-1 rounded-lg bg-[#285842] text-white font-semibold cursor-pointer"
                          >
                            <Check className="w-3 h-3" /> Approve (Free)
                          </button>
                          <button
                            onClick={() =>
                              runAction(() => reviewApplication(token, String(app.id), 'approve', true))
                            }
                            className="inline-flex items-center gap-1 px-2.5 py-1 rounded-lg bg-[#8B3A2B] text-white font-semibold cursor-pointer"
                          >
                            <Check className="w-3 h-3" /> Approve (Paid)
                          </button>
                          <button
                            onClick={() =>
                              runAction(() => reviewApplication(token, String(app.id), 'reject', false))
                            }
                            className="inline-flex items-center gap-1 px-2.5 py-1 rounded-lg bg-[#F3EFE6] border border-[#DDD3C1] text-[#666158] font-semibold cursor-pointer"
                          >
                            <Ban className="w-3 h-3" /> Reject
                          </button>
                        </div>
                      )}
                    </div>
                  ))
                )}
              </div>
            )}

            {/* Partners Management Tab */}
            {tab === 'partners' && (
              <div className="space-y-2">
                {reportNotice && (
                  <div className="p-2.5 rounded-lg bg-[#EBF2ED] border border-[#7A9A82]/50 text-[#285842] break-all">
                    {reportNotice}
                  </div>
                )}
                {overview.partners.map((p) => (
                  <div
                    key={String(p.id)}
                    className="p-3 rounded-xl bg-[#FAF7F2] border border-[#DDD3C1] space-y-2"
                  >
                    <div className="flex items-center justify-between gap-2">
                      <div>
                        <div className="font-serif font-bold text-sm">{String(p.name)}</div>
                        <div className="text-[0.68rem] text-[#666158]">
                          {String(p.tier_name || p.tier_id)} · Status: <strong>{String(p.status)}</strong> · Payment: {String(p.manual_payment_status)}
                        </div>
                      </div>
                      <div className="flex flex-wrap gap-1.5">
                        <button
                          onClick={() =>
                            runAction(() =>
                              updateAdminPartner(token, String(p.id), {
                                status: p.status === 'approved' ? 'suspended' : 'approved',
                              })
                            )
                          }
                          className="px-2.5 py-1 rounded-lg bg-[#F3EFE6] border border-[#DDD3C1] font-semibold cursor-pointer"
                        >
                          {p.status === 'approved' ? 'Suspend' : 'Approve'}
                        </button>
                        <button
                          onClick={() =>
                            runAction(() =>
                              updateAdminPartner(token, String(p.id), {
                                isSpotlight: !p.is_spotlight,
                              })
                            )
                          }
                          className={`px-2.5 py-1 rounded-lg border font-semibold cursor-pointer ${
                            p.is_spotlight
                              ? 'bg-[#EBF2ED] border-[#7A9A82] text-[#285842]'
                              : 'bg-[#F3EFE6] border-[#DDD3C1]'
                          }`}
                        >
                          {p.is_spotlight ? 'Spotlight On' : 'Set Spotlight'}
                        </button>
                        <button
                          onClick={() =>
                            runAction(() =>
                              updateAdminPartner(token, String(p.id), {
                                manualPaymentStatus:
                                  p.manual_payment_status === 'paid' ? 'pending' : 'paid',
                              })
                            )
                          }
                          className="px-2.5 py-1 rounded-lg bg-[#F3EFE6] border border-[#DDD3C1] font-semibold cursor-pointer"
                        >
                          {p.manual_payment_status === 'paid' ? 'Mark Unpaid' : 'Mark Paid'}
                        </button>
                        <button
                          onClick={() => handleCopyReportLink(String(p.id), String(p.name))}
                          className="px-2.5 py-1 rounded-lg bg-[#EBF2ED] border border-[#7A9A82]/50 text-[#285842] font-semibold cursor-pointer"
                        >
                          Copy Report Link
                        </button>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            )}

            {/* Content Approval & Scripture of the Week Tab */}
            {tab === 'content' && (
              <div className="space-y-4">
                <form
                  onSubmit={handleCreateScripture}
                  className="p-3.5 rounded-xl bg-[#FAF7F2] border border-[#DDD3C1] space-y-2"
                >
                  <div className="font-serif font-bold text-sm">
                    Publish Scripture of the Week
                  </div>
                  <div className="grid grid-cols-3 gap-2">
                    <input
                      required
                      value={sotwRef}
                      onChange={(e) => setSotwRef(e.target.value)}
                      placeholder="Psalm 23:1"
                      className="px-2.5 py-1.5 rounded-lg bg-white border border-[#DDD3C1]"
                    />
                    <input
                      required
                      value={sotwChap}
                      onChange={(e) => setSotwChap(e.target.value)}
                      placeholder="PSA-23"
                      className="px-2.5 py-1.5 rounded-lg bg-white border border-[#DDD3C1]"
                    />
                    <input
                      required
                      type="number"
                      value={sotwVerseNum}
                      onChange={(e) => setSotwVerseNum(e.target.value)}
                      placeholder="1"
                      className="px-2.5 py-1.5 rounded-lg bg-white border border-[#DDD3C1]"
                    />
                  </div>
                  <input
                    required
                    value={sotwText}
                    onChange={(e) => setSotwText(e.target.value)}
                    placeholder="Verse text"
                    className="w-full px-2.5 py-1.5 rounded-lg bg-white border border-[#DDD3C1]"
                  />
                  <textarea
                    required
                    rows={2}
                    value={sotwReflection}
                    onChange={(e) => setSotwReflection(e.target.value)}
                    placeholder="Short editorial reflection"
                    className="w-full px-2.5 py-1.5 rounded-lg bg-white border border-[#DDD3C1]"
                  />
                  <select
                    value={sotwSponsorId}
                    onChange={(e) => setSotwSponsorId(e.target.value)}
                    className="w-full px-2.5 py-1.5 rounded-lg bg-white border border-[#DDD3C1]"
                  >
                    <option value="">No Sponsor Attribution</option>
                    {overview.partners.map((p) => (
                      <option key={String(p.id)} value={String(p.id)}>
                        Supported by {String(p.name)}
                      </option>
                    ))}
                  </select>
                  <button
                    type="submit"
                    className="px-3.5 py-1.5 rounded-lg bg-[#8B3A2B] text-white font-semibold cursor-pointer"
                  >
                    Approve & Publish Scripture
                  </button>
                </form>

                {/* Create Event Form */}
                <form
                  onSubmit={handleCreateEvent}
                  className="p-3.5 rounded-xl bg-[#FAF7F2] border border-[#DDD3C1] space-y-2"
                >
                  <div className="font-serif font-bold text-sm">Create & Publish Event</div>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                    <select
                      value={evtSponsorId || String(overview.partners[0]?.id || '')}
                      onChange={(e) => setEvtSponsorId(e.target.value)}
                      className="px-2.5 py-1.5 rounded-lg bg-white border border-[#DDD3C1]"
                    >
                      {overview.partners.map((p) => (
                        <option key={String(p.id)} value={String(p.id)}>
                          {String(p.name)}
                        </option>
                      ))}
                    </select>
                    <select
                      value={evtType}
                      onChange={(e) => setEvtType(e.target.value)}
                      className="px-2.5 py-1.5 rounded-lg bg-white border border-[#DDD3C1]"
                    >
                      <option value="service">Church Service</option>
                      <option value="bible_study">Bible Study</option>
                      <option value="conference">Conference</option>
                      <option value="retreat">Retreat</option>
                      <option value="youth">Youth Activity</option>
                      <option value="outreach">Outreach</option>
                      <option value="community">Community Event</option>
                    </select>
                  </div>
                  <input
                    required
                    value={evtTitle}
                    onChange={(e) => setEvtTitle(e.target.value)}
                    placeholder="Event title"
                    className="w-full px-2.5 py-1.5 rounded-lg bg-white border border-[#DDD3C1]"
                  />
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                    <input
                      required
                      type="datetime-local"
                      value={evtStartsAt}
                      onChange={(e) => setEvtStartsAt(e.target.value)}
                      className="px-2.5 py-1.5 rounded-lg bg-white border border-[#DDD3C1]"
                    />
                    <input
                      value={evtLocation}
                      onChange={(e) => setEvtLocation(e.target.value)}
                      placeholder="Location or Online"
                      className="px-2.5 py-1.5 rounded-lg bg-white border border-[#DDD3C1]"
                    />
                  </div>
                  <input
                    type="url"
                    value={evtRegUrl}
                    onChange={(e) => setEvtRegUrl(e.target.value)}
                    placeholder="Optional registration URL (https://...)"
                    className="w-full px-2.5 py-1.5 rounded-lg bg-white border border-[#DDD3C1]"
                  />
                  <textarea
                    required
                    rows={2}
                    value={evtDesc}
                    onChange={(e) => setEvtDesc(e.target.value)}
                    placeholder="Event description"
                    className="w-full px-2.5 py-1.5 rounded-lg bg-white border border-[#DDD3C1]"
                  />
                  <button
                    type="submit"
                    className="px-3.5 py-1.5 rounded-lg bg-[#285842] text-white font-semibold cursor-pointer"
                  >
                    Publish Event
                  </button>
                </form>

                {/* Create Sponsored Study Form */}
                <form
                  onSubmit={handleCreateStudy}
                  className="p-3.5 rounded-xl bg-[#FAF7F2] border border-[#DDD3C1] space-y-2"
                >
                  <div className="font-serif font-bold text-sm">
                    Create Sponsored Study Collection
                  </div>
                  <select
                    value={stSponsorId || String(overview.partners[0]?.id || '')}
                    onChange={(e) => setStSponsorId(e.target.value)}
                    className="w-full px-2.5 py-1.5 rounded-lg bg-white border border-[#DDD3C1]"
                  >
                    {overview.partners.map((p) => (
                      <option key={String(p.id)} value={String(p.id)}>
                        {String(p.name)}
                      </option>
                    ))}
                  </select>
                  <input
                    required
                    value={stTitle}
                    onChange={(e) => setStTitle(e.target.value)}
                    placeholder="Study collection title"
                    className="w-full px-2.5 py-1.5 rounded-lg bg-white border border-[#DDD3C1]"
                  />
                  <textarea
                    required
                    rows={2}
                    value={stDesc}
                    onChange={(e) => setStDesc(e.target.value)}
                    placeholder="Study collection overview"
                    className="w-full px-2.5 py-1.5 rounded-lg bg-white border border-[#DDD3C1]"
                  />
                  <div className="grid grid-cols-1 sm:grid-cols-3 gap-2">
                    <input
                      value={stLessonTitle}
                      onChange={(e) => setStLessonTitle(e.target.value)}
                      placeholder="Lesson 1 title"
                      className="px-2.5 py-1.5 rounded-lg bg-white border border-[#DDD3C1]"
                    />
                    <input
                      value={stLessonRef}
                      onChange={(e) => setStLessonRef(e.target.value)}
                      placeholder="Psalm 23:1-6"
                      className="px-2.5 py-1.5 rounded-lg bg-white border border-[#DDD3C1]"
                    />
                    <input
                      value={stLessonChap}
                      onChange={(e) => setStLessonChap(e.target.value)}
                      placeholder="PSA-23"
                      className="px-2.5 py-1.5 rounded-lg bg-white border border-[#DDD3C1]"
                    />
                  </div>
                  <input
                    value={stLessonSummary}
                    onChange={(e) => setStLessonSummary(e.target.value)}
                    placeholder="Lesson 1 summary"
                    className="w-full px-2.5 py-1.5 rounded-lg bg-white border border-[#DDD3C1]"
                  />
                  <button
                    type="submit"
                    className="px-3.5 py-1.5 rounded-lg bg-[#24221E] text-white font-semibold cursor-pointer"
                  >
                    Publish Sponsored Study
                  </button>
                </form>

                <div className="space-y-2">
                  <div className="font-semibold text-[#666158] uppercase tracking-wider">
                    Events ({overview.events.length})
                  </div>
                  {overview.events.map((ev) => (
                    <div
                      key={String(ev.id)}
                      className="p-3 rounded-xl bg-[#FAF7F2] border border-[#DDD3C1] flex items-center justify-between gap-2"
                    >
                      <div>
                        <div className="font-semibold">{String(ev.title)}</div>
                        <div className="text-[0.68rem] text-[#666158]">
                          {String(ev.sponsor_name || '')} · Status: {String(ev.status)}
                        </div>
                      </div>
                      <div className="flex gap-1.5">
                        <button
                          onClick={() =>
                            runAction(() => updateAdminEventStatus(token, String(ev.id), 'approved'))
                          }
                          className="px-2.5 py-1 rounded-lg bg-[#285842] text-white font-semibold cursor-pointer"
                        >
                          Approve
                        </button>
                        <button
                          onClick={() =>
                            runAction(() => updateAdminEventStatus(token, String(ev.id), 'rejected'))
                          }
                          className="px-2.5 py-1 rounded-lg bg-[#F3EFE6] border border-[#DDD3C1] font-semibold cursor-pointer"
                        >
                          Reject
                        </button>
                      </div>
                    </div>
                  ))}
                </div>

                <div className="space-y-2">
                  <div className="font-semibold text-[#666158] uppercase tracking-wider">
                    Sponsored Studies ({overview.studies.length})
                  </div>
                  {overview.studies.map((st) => (
                    <div
                      key={String(st.id)}
                      className="p-3 rounded-xl bg-[#FAF7F2] border border-[#DDD3C1] flex items-center justify-between gap-2"
                    >
                      <div>
                        <div className="font-semibold">{String(st.title)}</div>
                        <div className="text-[0.68rem] text-[#666158]">
                          {String(st.sponsor_name || '')} · Status: {String(st.status)}
                        </div>
                      </div>
                      <div className="flex gap-1.5">
                        <button
                          onClick={() =>
                            runAction(() => updateAdminStudyStatus(token, String(st.id), 'approved'))
                          }
                          className="px-2.5 py-1 rounded-lg bg-[#285842] text-white font-semibold cursor-pointer"
                        >
                          Approve
                        </button>
                        <button
                          onClick={() =>
                            runAction(() => updateAdminStudyStatus(token, String(st.id), 'archived'))
                          }
                          className="px-2.5 py-1 rounded-lg bg-[#F3EFE6] border border-[#DDD3C1] font-semibold cursor-pointer"
                        >
                          Archive
                        </button>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {/* Configurable Tiers Tab */}
            {tab === 'tiers' && (
              <div className="space-y-2">
                {overview.tiers.map((t) => (
                  <div
                    key={String(t.id)}
                    className="p-3 rounded-xl bg-[#FAF7F2] border border-[#DDD3C1] flex items-center justify-between gap-2"
                  >
                    <div>
                      <div className="font-serif font-bold text-sm">{String(t.name)}</div>
                      <div className="text-[#666158]">
                        Price: <strong>{String(t.price_display)}</strong> ·{' '}
                        {t.is_active ? 'Active' : 'Inactive'}
                      </div>
                    </div>
                    <div className="flex gap-1.5">
                      <button
                        onClick={() => {
                          const nextPrice = window.prompt(
                            `Update display price for ${String(t.name)}:`,
                            String(t.price_display)
                          );
                          if (nextPrice && nextPrice.trim()) {
                            runAction(() =>
                              updateAdminTier(token, String(t.id), { priceDisplay: nextPrice.trim() })
                            );
                          }
                        }}
                        className="px-2.5 py-1 rounded-lg bg-[#F3EFE6] border border-[#DDD3C1] font-semibold cursor-pointer"
                      >
                        Edit Price
                      </button>
                      <button
                        onClick={() =>
                          runAction(() =>
                            updateAdminTier(token, String(t.id), { isActive: !t.is_active })
                          )
                        }
                        className="px-2.5 py-1 rounded-lg bg-[#F3EFE6] border border-[#DDD3C1] font-semibold cursor-pointer"
                      >
                        {t.is_active ? 'Disable' : 'Enable'}
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            )}

            {/* Aggregate Analytics & Audit Tab */}
            {tab === 'analytics' && (
              <div className="space-y-4">
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-1.5 font-semibold">
                    <BarChart3 className="w-4 h-4 text-[#8B3A2B]" />
                    <span>Aggregate Engagement (Zero User Tracking)</span>
                  </div>
                  <select
                    value={analyticsDays}
                    onChange={(e) => {
                      const d = Number(e.target.value);
                      setAnalyticsDays(d);
                      loadAdmin(token, d);
                    }}
                    className="px-2.5 py-1 rounded-lg bg-[#FAF7F2] border border-[#DDD3C1]"
                  >
                    <option value={7}>Last 7 days</option>
                    <option value={30}>Last 30 days</option>
                    <option value={90}>Last 90 days</option>
                  </select>
                </div>

                {analytics.length === 0 ? (
                  <p className="text-[#666158] p-3 rounded-xl bg-[#FAF7F2] border border-[#DDD3C1]">
                    No engagement metrics recorded in this date range yet.
                  </p>
                ) : (
                  <div className="space-y-1.5">
                    {analytics.map((r, idx) => (
                      <div
                        key={idx}
                        className="p-2.5 rounded-lg bg-[#FAF7F2] border border-[#DDD3C1] flex items-center justify-between"
                      >
                        <span>
                          <strong>{r.sponsor_name}</strong> ·{' '}
                          <span className="text-[#666158]">{r.metric_type}</span>
                        </span>
                        <span className="font-mono font-bold text-[#285842]">{r.total}</span>
                      </div>
                    ))}
                  </div>
                )}

                <div className="space-y-1.5">
                  <div className="font-semibold text-[#666158] uppercase tracking-wider">
                    Recent Admin Audit Trail
                  </div>
                  {overview.auditLogs.slice(0, 12).map((log) => (
                    <div
                      key={String(log.id)}
                      className="p-2 rounded-lg bg-[#F3EFE6]/70 border border-[#E5DFD5] flex items-center justify-between gap-2 text-[0.68rem]"
                    >
                      <span>
                        <strong>{String(log.action)}</strong> ({String(log.target_type)}:{' '}
                        <code className="font-mono">{String(log.target_id)}</code>)
                      </span>
                      <span className="text-[#666158]">{String(log.created_at)}</span>
                    </div>
                  ))}
                </div>
              </div>
            )}
          </div>
        )}
      </div>
    </div>
  );
};
