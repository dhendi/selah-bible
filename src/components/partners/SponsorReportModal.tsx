import React, { useEffect, useState } from 'react';
import { BarChart3, X, ShieldCheck } from 'lucide-react';
import {
  fetchSponsorReport,
  type SponsorReportResponse,
} from '../../services/sponsorshipApi';

interface SponsorReportModalProps {
  open: boolean;
  initialToken?: string;
  onClose: () => void;
}

const METRIC_LABELS: Record<string, string> = {
  profile_view: 'Sponsor Profile Views',
  resource_impression: 'Study Resource Impressions',
  resource_open: 'Sponsored Study Opens',
  event_view: 'Event Detail Views',
  website_click: 'External Website Clicks',
};

export const SponsorReportModal: React.FC<SponsorReportModalProps> = ({
  open,
  initialToken = '',
  onClose,
}) => {
  const [tokenInput, setTokenInput] = useState(initialToken);
  const [days, setDays] = useState(30);
  const [report, setReport] = useState<SponsorReportResponse | null>(null);
  const [loading, setLoading] = useState(false);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);

  const loadReport = async (tok: string, rangeDays: number) => {
    if (!tok.trim()) return;
    setLoading(true);
    setErrorMsg(null);
    try {
      const data = await fetchSponsorReport(tok.trim(), rangeDays);
      setReport(data);
    } catch (err) {
      setReport(null);
      setErrorMsg(err instanceof Error ? err.message : 'Unable to load report');
    } finally {
      setLoading(false);
    }
  };

  const [prevInitKey, setPrevInitKey] = useState<string | null>(null);
  const initKey = open && initialToken ? initialToken : null;
  if (initKey !== prevInitKey) {
    setPrevInitKey(initKey);
    if (initKey) {
      setTokenInput(initKey);
    }
  }

  useEffect(() => {
    if (!open || !initialToken.trim()) return;
    let active = true;
    const timer = setTimeout(async () => {
      if (!active) return;
      setLoading(true);
      setErrorMsg(null);
      try {
        const data = await fetchSponsorReport(initialToken.trim(), days);
        if (active) setReport(data);
      } catch (err) {
        if (active) {
          setReport(null);
          setErrorMsg(err instanceof Error ? err.message : 'Unable to load report');
        }
      } finally {
        if (active) setLoading(false);
      }
    }, 0);
    return () => {
      active = false;
      clearTimeout(timer);
    };
  }, [open, initialToken, days]);

  if (!open) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-end sm:items-center justify-center bg-[#24221E]/50 backdrop-blur-xs p-0 sm:p-4"
      role="dialog"
      aria-modal="true"
      aria-label="Sponsor Analytics Report"
      onClick={onClose}
    >
      <div
        className="w-full sm:max-w-lg max-h-[90dvh] overflow-y-auto bg-[#FBF8F1] text-[#24221E] rounded-t-3xl sm:rounded-2xl border border-[#DDD3C1] shadow-2xl p-5 sm:p-6 pb-24 sm:pb-6"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-center justify-between gap-3 mb-4">
          <div className="flex items-center gap-2">
            <BarChart3 className="w-4 h-4 text-[#285842]" />
            <h2 className="text-lg font-serif font-bold">Sponsor Impact Report</h2>
          </div>
          <button
            onClick={onClose}
            className="p-1.5 rounded-full border border-[#DDD3C1] bg-[#FAF7F2] text-[#666158] hover:text-[#24221E] cursor-pointer"
            aria-label="Close sponsor report"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        <form
          onSubmit={(e) => {
            e.preventDefault();
            loadReport(tokenInput, days);
          }}
          className="flex gap-2 mb-4 text-xs"
        >
          <input
            value={tokenInput}
            onChange={(e) => setTokenInput(e.target.value)}
            placeholder="Paste your Sponsor Report Token"
            className="flex-1 px-3 py-2 rounded-lg bg-[#FAF7F2] border border-[#DDD3C1] font-mono"
          />
          <button
            type="submit"
            disabled={loading}
            className="px-3.5 py-2 rounded-lg bg-[#24221E] text-[#FBF8F1] font-semibold cursor-pointer"
          >
            {loading ? 'Loading…' : 'View'}
          </button>
        </form>

        {errorMsg && (
          <div className="p-2.5 rounded-lg bg-[#FDECEC] border border-[#E6B8B8] text-xs text-[#8B2B2B] mb-3">
            {errorMsg}
          </div>
        )}

        {report && (
          <div className="space-y-4 text-xs">
            <div className="p-3.5 rounded-xl bg-[#FAF7F2] border border-[#DDD3C1] flex items-center justify-between gap-2">
              <div>
                <div className="font-serif font-bold text-base">{report.sponsor.name}</div>
                <div className="inline-flex items-center gap-1 text-[#285842] font-semibold mt-0.5">
                  <ShieldCheck className="w-3.5 h-3.5" />
                  {report.sponsor.tierName}
                </div>
              </div>
              <select
                value={days}
                onChange={(e) => {
                  const d = Number(e.target.value);
                  setDays(d);
                  loadReport(tokenInput, d);
                }}
                className="px-2.5 py-1.5 rounded-lg bg-white border border-[#DDD3C1]"
              >
                <option value={7}>Last 7 days</option>
                <option value={30}>Last 30 days</option>
                <option value={90}>Last 90 days</option>
              </select>
            </div>

            <div className="space-y-2">
              {report.metrics.length === 0 ? (
                <div className="p-4 rounded-xl bg-[#FAF7F2] border border-[#DDD3C1] text-center text-[#666158]">
                  No recorded impressions or clicks since {report.sinceDate}.
                </div>
              ) : (
                report.metrics.map((m) => (
                  <div
                    key={m.metric_type}
                    className="p-3 rounded-xl bg-[#FAF7F2] border border-[#DDD3C1] flex items-center justify-between"
                  >
                    <span className="font-medium text-[#3B3935]">
                      {METRIC_LABELS[m.metric_type] || m.metric_type}
                    </span>
                    <span className="font-mono font-bold text-sm text-[#285842]">
                      {m.total}
                    </span>
                  </div>
                ))
              )}
            </div>

            <p className="text-[0.68rem] text-[#666158] leading-relaxed">
              Reporting period: since {report.sinceDate}. Bituin reports aggregate counts
              only and never shares individual reader identities, reading history, notes,
              or denomination selections.
            </p>
          </div>
        )}
      </div>
    </div>
  );
};
