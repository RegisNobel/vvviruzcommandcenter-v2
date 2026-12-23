import Link from "next/link";
import {Activity, ArrowUpRight, DatabaseZap, SlidersHorizontal} from "lucide-react";

import {RetentionAnalysisView} from "@/components/retention-analysis-view";
import {TrackPersistenceSection} from "@/components/track-persistence-section";
import type {
  DashboardCurrentMetric,
  DashboardSongVerdict,
  RetentionDashboardData
} from "@/lib/analytics/retention-dashboard";
import {cn} from "@/lib/utils";

function formatInt(value: number | null) {
  if (value === null) return "Unavailable";
  return new Intl.NumberFormat("en-US", {maximumFractionDigits: 0}).format(value);
}

function formatDec(value: number | null, digits = 2) {
  if (value === null) return "Unavailable";
  return new Intl.NumberFormat("en-US", {maximumFractionDigits: digits}).format(value);
}

function formatUsd(value: number | null, digits = 2) {
  if (value === null) return "N/A";
  return new Intl.NumberFormat("en-US", {
    style: "currency",
    currency: "USD",
    minimumFractionDigits: digits,
    maximumFractionDigits: digits
  }).format(value);
}

function formatSignedPct(value: number | null) {
  if (value === null) return "Insufficient data";
  return `${value >= 0 ? "+" : ""}${value.toFixed(1)}% WoW`;
}

function formatCurrent(metric: DashboardCurrentMetric) {
  if (metric.value === null) return "Unavailable";
  if (metric.format === "PERCENTAGE") {
    return new Intl.NumberFormat("en-US", {style: "percent", maximumFractionDigits: 1}).format(metric.value);
  }
  if (metric.format === "DECIMAL") return formatDec(metric.value, 2);
  return formatInt(metric.value);
}

function verdictBadgeClass(verdict: DashboardSongVerdict) {
  if (verdict === "PUSH") return "status-badge-current";
  if (verdict === "TEST_HOOK") return "status-badge-warning";
  if (verdict === "SAVE_SPEND") return "status-badge-danger";
  return "status-badge-neutral";
}

function verdictLabel(verdict: DashboardSongVerdict) {
  if (verdict === "PUSH") return "PUSH";
  if (verdict === "TEST_HOOK") return "TEST HOOK";
  if (verdict === "SAVE_SPEND") return "SAVE SPEND";
  if (verdict === "HOLD") return "HOLD";
  return "ORGANIC";
}

function CurrentMetricCard({metric}: {metric: DashboardCurrentMetric}) {
  return (
    <article className="rounded-lg border border-edge bg-input p-3.5">
      <div className="flex items-start justify-between gap-2">
        <p className="text-[11px] font-semibold uppercase tracking-[0.12em] text-muted">{metric.label}</p>
        <span className={metric.availability === "AVAILABLE" ? "status-badge-ready" : "status-badge-neutral"}>
          {metric.availability}
        </span>
      </div>
      <p className={cn("mt-2 font-mono text-xl font-semibold tabular-nums", metric.value === null ? "text-muted" : "text-ink")}>
        {formatCurrent(metric)}
      </p>
      <p className="mt-1 text-[11px] text-muted">
        {metric.metricDate ?? "Unavailable"} · {metric.freshnessLabel}
      </p>
    </article>
  );
}

function statusPanel(data: RetentionDashboardData) {
  const danger = data.selectionState === "INVALID_SELECTION" || data.selectionState === "DATA_UNAVAILABLE";
  return (
    <section className={danger ? "state-panel-danger" : "state-panel-warning"} role={danger ? "alert" : "status"}>
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div>
          <p className="font-semibold">{data.selectionState.replaceAll("_", " ")}</p>
          <p className="mt-1 text-sm">{data.selectionMessage}</p>
        </div>
        <div className="flex flex-wrap gap-2">
          <Link className="action-button-secondary text-xs" href="/admin/retention-lab/imports">Import Spotify</Link>
          <Link className="action-button-secondary text-xs" href="/admin/retention-lab/campaigns">Campaigns</Link>
          <Link className="action-button-secondary text-xs" href="/admin/retention-lab/mappings">Mappings</Link>
        </div>
      </div>
    </section>
  );
}

export function RetentionDashboardView({data}: {data: RetentionDashboardData}) {
  const selectedRelease = data.releases.find((release) => release.id === data.selectedReleaseId) ?? null;
  const comparisonCampaigns = data.releases
    .flatMap((release) => release.campaigns.map((campaign) => ({...campaign, releaseTitle: release.title})))
    .filter((campaign, index, values) => values.findIndex((item) => item.id === campaign.id) === index);

  const pulse = data.weeklyPulse;
  const scorecard = data.songScorecard;
  const topWinner =
    scorecard.rows.find((row) => row.verdict === "PUSH") ??
    scorecard.rows[0] ??
    null;
  const spendRatioPct = scorecard.monthlyBudgetCapUsd > 0
    ? Math.round((scorecard.totalAdSpendUsd / scorecard.monthlyBudgetCapUsd) * 100)
    : 0;

  const trend = data.audienceTrend;
  const trendCards = [
    ["Current 28-day baseline", trend.current?.mean ?? null, "listeners/day"],
    ["Previous comparable baseline", trend.previous?.mean ?? null, "listeners/day"],
    ["Absolute baseline change", trend.absoluteChange, "listeners/day"],
    ["Percentage baseline change", trend.percentageChange, "%"],
    ["Current active-listener ratio", trend.activeListenerRatio === null ? null : trend.activeListenerRatio * 100, "%"],
    ["Current streams per listener", trend.streamsPerListener, "streams/listener"]
  ] as const;

  const freshnessBadge =
    data.freshness.status === "CURRENT"
      ? "status-badge-ready"
      : data.freshness.status === "AGING"
        ? "status-badge-warning"
        : "status-badge-danger";

  return (
    <main className="px-4 py-5 sm:px-6 lg:px-8">
      <div className="mx-auto max-w-[1440px] space-y-5">
        {/* Compact 1-Row Command Bar */}
        <header className="panel px-5 py-4 sm:px-6">
          <div className="flex flex-wrap items-center justify-between gap-4">
            <div className="min-w-0">
              <div className="flex flex-wrap items-center gap-2.5">
                <span className="pill"><Activity size={12} />Retention Lab</span>
                <span className={freshnessBadge}>
                  {data.freshness.status} · {data.lastAudienceDataDate ?? "No data"}
                </span>
              </div>
              <h1 className="mt-2.5 text-2xl font-bold tracking-tight text-ink sm:text-3xl">
                Audience Retention Lab
              </h1>
            </div>
            <div className="flex flex-wrap items-center gap-2.5">
              <Link className="action-button-secondary text-xs" href="/admin/ad-lab">
                Ad Lab
              </Link>
              <Link className="action-button-primary text-xs" href="/admin/retention-lab/imports">
                Import new data
              </Link>
            </div>
          </div>

          {/* 4-Number Operator KPI Strip */}
          <dl className="mt-4 grid gap-3 border-t border-edge pt-4 sm:grid-cols-2 xl:grid-cols-4">
            <div className="rounded-lg border border-edge bg-input px-4 py-3">
              <dt className="field-label">Monthly Listeners</dt>
              <dd className="mt-1.5 font-mono text-2xl font-bold tabular-nums text-ink">
                {formatInt(pulse.latestMonthlyListeners)}
              </dd>
              <p className="mt-1 text-xs text-muted">
                {pulse.latestFollowers !== null ? `${formatInt(pulse.latestFollowers)} followers` : "Awaiting audience CSV"}
              </p>
            </div>

            <div className="rounded-lg border border-edge bg-input px-4 py-3">
              <dt className="field-label">7-Day Daily Listeners</dt>
              <dd className="mt-1.5 flex items-baseline gap-2 font-mono text-2xl font-bold tabular-nums text-ink">
                <span>{pulse.available ? formatDec(pulse.avgDailyListeners, 1) : "N/A"}</span>
                {pulse.dailyListenersPctChange !== null ? (
                  <span className={cn("text-xs font-semibold", pulse.dailyListenersPctChange >= 0 ? "text-status-success-text" : "text-status-danger-text")}>
                    {formatSignedPct(pulse.dailyListenersPctChange)}
                  </span>
                ) : null}
              </dd>
              <p className="mt-1 text-xs text-muted">
                {pulse.available
                  ? `${formatInt(pulse.totalSaves)} saves (${formatSignedPct(pulse.savesPctChange)})`
                  : "Needs 14+ days for WoW"}
              </p>
            </div>

            <div className="rounded-lg border border-edge bg-input px-4 py-3">
              <dt className="field-label">Ad Spend vs ${scorecard.monthlyBudgetCapUsd} Cap</dt>
              <dd className="mt-1.5 flex items-baseline gap-2 font-mono text-2xl font-bold tabular-nums text-ink">
                <span>{scorecard.adBatchId ? formatUsd(scorecard.totalAdSpendUsd) : "No batch"}</span>
                {scorecard.adBatchId ? (
                  <span className={cn("text-xs font-semibold", spendRatioPct > 100 ? "text-status-warning-text" : "text-brand-primary")}>
                    {spendRatioPct}% of cap
                  </span>
                ) : null}
              </dd>
              <p className="mt-1 truncate text-xs text-muted">
                {scorecard.adBatchId ? (
                  <Link className="text-brand-primary hover:underline" href={`/admin/ad-lab/${scorecard.adBatchId}`}>
                    {scorecard.adBatchName || "Latest Ad Lab batch"}
                  </Link>
                ) : (
                  "Upload Meta daily CSV in Ad Lab"
                )}
              </p>
            </div>

            <div className="rounded-lg border border-[rgba(242,200,91,0.28)] bg-[rgba(242,200,91,0.05)] px-4 py-3">
              <dt className="field-label text-brand-primary">Top Song Signal</dt>
              <dd className="mt-1.5 truncate text-lg font-bold text-ink">
                {topWinner ? topWinner.releaseTitle : "Awaiting Songs CSV"}
              </dd>
              <p className="mt-1 font-mono text-xs text-secondary">
                {topWinner
                  ? `${verdictLabel(topWinner.verdict)} · ${topWinner.saveRatePct ?? 0}% save${topWinner.costPerResultUsd ? ` · ${formatUsd(topWinner.costPerResultUsd, 3)}/res` : ""}`
                  : "Import Songs Period to rank tracks"}
              </p>
            </div>
          </dl>
        </header>

        {/* Unified Push vs. Save Song Scorecard */}
        <section className="panel space-y-4 p-5 sm:p-6" aria-labelledby="song-scorecard-heading">
          <div className="flex flex-wrap items-end justify-between gap-3">
            <div>
              <p className="field-label text-brand-primary">Weekly Spend Decision</p>
              <h2 className="mt-1 text-xl font-bold text-ink" id="song-scorecard-heading">
                Push vs. Save Song Scorecard
              </h2>
              <p className="mt-1 text-xs text-muted">
                Spotify listener hold paired with latest Meta Ad Lab spend.
                {scorecard.periodStart && scorecard.periodEnd
                  ? ` Songs window: ${scorecard.periodStart} to ${scorecard.periodEnd}.`
                  : ""}
              </p>
            </div>
            <div className="flex flex-wrap gap-2">
              <Link className="action-button-secondary text-xs" href="/admin/ad-lab/import">
                Import Meta CSV
              </Link>
              <Link className="action-button-secondary text-xs" href="/admin/retention-lab/mappings">
                Mapping Queue
              </Link>
            </div>
          </div>

          {scorecard.rows.length ? (
            <div className="overflow-x-auto">
              <table className="w-full min-w-[760px] divide-y divide-edge text-left text-xs">
                <thead className="text-[11px] uppercase tracking-[0.12em] text-muted">
                  <tr>
                    <th className="py-2.5 pr-4">Song</th>
                    <th className="px-3 py-2.5">Listeners / Streams</th>
                    <th className="px-3 py-2.5">Streams/Lst</th>
                    <th className="px-3 py-2.5">Save Rate</th>
                    <th className="px-3 py-2.5">Ad Spend &amp; Cost/Res</th>
                    <th className="py-2.5 pl-3">Verdict</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-edge">
                  {scorecard.rows.map((row) => (
                    <tr className="command-row" key={row.releaseId}>
                      <td className="py-3 pr-4">
                        <Link className="font-semibold text-ink hover:text-brand-primary" href={`/admin/retention-lab?releaseId=${row.releaseId}`}>
                          {row.releaseTitle}
                        </Link>
                        <p className="mt-0.5 text-[11px] text-muted">{row.releaseDate}</p>
                      </td>
                      <td className="px-3 py-3 font-mono tabular-nums text-secondary">
                        <span className="font-semibold text-ink">{formatInt(row.listeners)}</span> / {formatInt(row.streams)}
                      </td>
                      <td className="px-3 py-3 font-mono font-semibold tabular-nums text-ink">
                        {row.streamsPerListener !== null ? row.streamsPerListener.toFixed(2) : "N/A"}
                      </td>
                      <td className="px-3 py-3 font-mono font-semibold tabular-nums text-ink">
                        {row.saveRatePct !== null ? `${row.saveRatePct.toFixed(1)}%` : "N/A"}
                        <span className="ml-1.5 text-[11px] font-normal text-muted">({formatInt(row.saves)})</span>
                      </td>
                      <td className="px-3 py-3 font-mono tabular-nums text-secondary">
                        {row.adSpendUsd !== null ? (
                          <>
                            <span className="font-semibold text-ink">{formatUsd(row.adSpendUsd)}</span>
                            <span className="block text-[11px] text-muted">
                              {row.costPerResultUsd !== null ? `${formatUsd(row.costPerResultUsd, 3)}/res` : "No results"}
                              {row.adResults ? ` (${formatInt(row.adResults)})` : ""}
                            </span>
                          </>
                        ) : (
                          <span className="text-muted">Organic</span>
                        )}
                      </td>
                      <td className="py-3 pl-3">
                        <span className={verdictBadgeClass(row.verdict)}>{verdictLabel(row.verdict)}</span>
                        <p className="mt-1 text-[11px] text-muted">{row.verdictReason}</p>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          ) : (
            <div className="state-empty">
              <DatabaseZap className="mx-auto text-muted" size={18} />
              <p className="mt-2 text-sm font-semibold text-ink">No song scorecard rows yet</p>
              <p className="mt-1 text-xs text-muted">
                Import a Spotify Songs Period CSV to rank tracks next to your Ad Lab spend.
              </p>
            </div>
          )}
        </section>

        {/* Compact Release & Campaign Selector */}
        <section className="panel space-y-3 p-5 sm:p-6" aria-labelledby="analysis-selection-heading">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <div>
              <p className="field-label">Analysis selection</p>
              <h2 className="mt-1 text-lg font-bold text-ink" id="analysis-selection-heading">
                Release, campaign, and date range
              </h2>
            </div>
            <Link className="inline-flex items-center gap-1 text-xs font-semibold text-brand-primary hover:underline" href="/admin/retention-lab/campaigns">
              Manage campaigns <ArrowUpRight size={13} />
            </Link>
          </div>
          <form className="grid gap-3 md:grid-cols-[minmax(0,1.3fr)_minmax(0,1.3fr)_150px_auto] md:items-end" method="get">
            <label className="block space-y-1.5">
              <span className="field-label block">Release</span>
              <select className="field-input" defaultValue={data.selectedReleaseId ?? ""} name="releaseId">
                <option value="">Select release</option>
                {data.releases.map((release) => (
                  <option key={release.id} value={release.id}>
                    {release.title} · {release.releaseDate}
                  </option>
                ))}
              </select>
            </label>
            <label className="block space-y-1.5">
              <span className="field-label block">Campaign</span>
              <select className="field-input" defaultValue={data.selectedCampaignId ?? ""} name="campaignId">
                <option value="">{selectedRelease?.campaigns.length ? "Select campaign" : "No campaign"}</option>
                {selectedRelease?.campaigns.map((campaign) => (
                  <option key={campaign.id} value={campaign.id}>
                    {campaign.name} · {campaign.platform} ({campaign.confirmedIntervalCount} confirmed)
                  </option>
                ))}
              </select>
            </label>
            <label className="block space-y-1.5">
              <span className="field-label block">Chart range</span>
              <select className="field-input" defaultValue={String(data.rangeDays)} name="range">
                <option value="180">180 days</option>
                <option value="365">365 days</option>
                <option value="1000">1,000 days</option>
              </select>
            </label>
            <button className="action-button-primary justify-center" type="submit">Load analysis</button>
          </form>
        </section>

        {data.analysis ? <RetentionAnalysisView analysis={data.analysis} /> : statusPanel(data)}
        {data.trackPersistence ? <TrackPersistenceSection track={data.trackPersistence} /> : null}

        {/* Trimmed 6-Column Release Comparison */}
        <section className="panel space-y-4 p-5 sm:p-6" aria-labelledby="release-comparison-heading">
          <div className="flex flex-wrap items-end justify-between gap-3">
            <div>
              <p className="field-label">Comparable release analyses</p>
              <h2 className="mt-1 text-xl font-bold text-ink" id="release-comparison-heading">
                Release comparison
              </h2>
            </div>
          </div>

          <details className="rounded-lg border border-edge bg-input px-4 py-3">
            <summary className="flex cursor-pointer items-center gap-2 text-xs font-semibold uppercase tracking-[0.14em] text-secondary">
              <SlidersHorizontal size={13} /> Filter rows
            </summary>
            <form className="mt-3 grid gap-3 sm:grid-cols-2 lg:grid-cols-4" method="get">
              {data.selectedReleaseId ? <input name="releaseId" type="hidden" value={data.selectedReleaseId} /> : null}
              {data.selectedCampaignId ? <input name="campaignId" type="hidden" value={data.selectedCampaignId} /> : null}
              <input name="range" type="hidden" value={data.rangeDays} />
              <label className="block space-y-1">
                <span className="field-label block">Status</span>
                <select className="field-input" name="comparisonStatus">
                  <option value="">All</option>
                  {["VALID", "WARNING", "EXCLUDED", "INSUFFICIENT"].map((value) => <option key={value}>{value}</option>)}
                </select>
              </label>
              <label className="block space-y-1">
                <span className="field-label block">Data confidence</span>
                <select className="field-input" name="comparisonConfidence">
                  <option value="">All</option>
                  {["HIGH", "MODERATE", "LOW", "INSUFFICIENT"].map((value) => <option key={value}>{value}</option>)}
                </select>
              </label>
              <label className="block space-y-1">
                <span className="field-label block">Release</span>
                <select className="field-input" name="comparisonRelease">
                  <option value="">All</option>
                  {data.releases.map((release) => <option key={release.id} value={release.id}>{release.title}</option>)}
                </select>
              </label>
              <label className="block space-y-1">
                <span className="field-label block">Campaign</span>
                <select className="field-input" name="comparisonCampaign">
                  <option value="">All</option>
                  {comparisonCampaigns.map((campaign) => (
                    <option key={campaign.id} value={campaign.id}>
                      {campaign.name} · {campaign.releaseTitle}
                    </option>
                  ))}
                </select>
              </label>
              <label className="block space-y-1">
                <span className="field-label block">From</span>
                <input className="field-input" name="comparisonDateFrom" type="date" />
              </label>
              <label className="block space-y-1">
                <span className="field-label block">To</span>
                <input className="field-input" name="comparisonDateTo" type="date" />
              </label>
              <div className="flex items-end sm:col-span-2">
                <button className="action-button-secondary w-full justify-center text-xs" type="submit">Apply filters</button>
              </div>
            </form>
          </details>

          {data.comparisonRows.length ? (
            <div className="overflow-x-auto">
              <table className="w-full min-w-[720px] divide-y divide-edge text-left text-xs">
                <thead className="text-[11px] uppercase tracking-[0.12em] text-muted">
                  <tr>
                    <th className="py-2.5 pr-3">Release &amp; Campaign</th>
                    <th className="px-3 py-2.5">Status</th>
                    <th className="px-3 py-2.5">Baseline -&gt; Peak -&gt; Floor</th>
                    <th className="px-3 py-2.5">Lift Retained</th>
                    <th className="px-3 py-2.5">Track Persistence</th>
                    <th className="py-2.5 pl-3">Completeness</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-edge">
                  {data.comparisonRows.map((row) => (
                    <tr className="command-row" key={`${row.releaseId}:${row.campaignId}`}>
                      <td className="py-3 pr-3">
                        <Link className="font-semibold text-brand-primary hover:underline" href={`/admin/retention-lab?releaseId=${row.releaseId}&campaignId=${row.campaignId}`}>
                          {row.releaseTitle}
                        </Link>
                        <p className="mt-0.5 text-[11px] text-muted">{row.campaignName} · {row.releaseDate}</p>
                      </td>
                      <td className="px-3 py-3">
                        <span className={row.status === "VALID" ? "status-badge-ready" : row.status === "EXCLUDED" ? "status-badge-danger" : "status-badge-warning"}>
                          {row.status}
                        </span>
                      </td>
                      <td className="px-3 py-3 font-mono tabular-nums text-ink">
                        {row.preReleaseBaseline === null ? "N/A" : Math.round(row.preReleaseBaseline)}
                        {" -> "}
                        {row.campaignPeak === null ? "N/A" : Math.round(row.campaignPeak)}
                        {" -> "}
                        {row.postCampaignFloor === null ? "N/A" : Math.round(row.postCampaignFloor)}
                      </td>
                      <td className="px-3 py-3 font-mono font-semibold tabular-nums text-ink">
                        {row.liftRetainedPercentage === null ? "N/A" : `${row.liftRetainedPercentage.toFixed(1)}%`}
                      </td>
                      <td className="px-3 py-3 font-mono tabular-nums text-secondary">
                        {row.trackPersistencePercentage === null ? "N/A" : `${row.trackPersistencePercentage.toFixed(1)}%`}
                      </td>
                      <td className="py-3 pl-3 font-mono tabular-nums text-secondary">
                        {row.completenessPercentage.toFixed(0)}%
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          ) : (
            <div className="state-empty">
              <DatabaseZap className="mx-auto text-muted" size={18} />
              <p className="mt-2 text-sm font-semibold text-ink">No comparable analyses yet</p>
              <p className="mt-1 text-xs text-muted">
                Rows appear once a release has audience data and a confirmed campaign interval.
              </p>
            </div>
          )}
        </section>

        {/* Detailed Audience Breakdown (Collapsed by Default to Trim Page Noise) */}
        <details className="panel p-5 sm:p-6">
          <summary className="cursor-pointer text-sm font-semibold text-ink">
            Detailed Audience Breakdown (Latest imported values &amp; 28-day trend)
          </summary>
          <div className="mt-5 space-y-6">
            <section aria-labelledby="current-audience-heading">
              <p className="field-label">Current audience</p>
              <h2 className="mt-1 text-lg font-bold text-ink" id="current-audience-heading">Latest imported values</h2>
              <div className="mt-3 grid gap-3 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-5">
                {data.currentMetrics.map((metric) => <CurrentMetricCard key={metric.id} metric={metric} />)}
              </div>
            </section>

            <section aria-labelledby="audience-trend-heading">
              <p className="field-label">Comparable periods</p>
              <h2 className="mt-1 text-lg font-bold text-ink" id="audience-trend-heading">Audience trend summary</h2>
              <div className="mt-3 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
                {trendCards.map(([label, value, suffix]) => (
                  <article className="rounded-lg border border-edge bg-input p-3.5" key={label}>
                    <p className="field-label">{label}</p>
                    <p className={cn("mt-2 font-mono text-xl font-semibold tabular-nums", value === null ? "text-muted" : "text-ink")}>
                      {value === null ? "Unavailable" : formatDec(value, 2)}
                      {value !== null && suffix === "%" ? "%" : ""}
                    </p>
                    <p className="mt-1 text-[11px] text-muted">{suffix}</p>
                  </article>
                ))}
              </div>
            </section>
          </div>
        </details>
      </div>
    </main>
  );
}
