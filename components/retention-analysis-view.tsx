import Link from "next/link";

import {RetentionMetricCard, retentionConfidenceBadge, retentionStatusBadge} from "@/components/retention-metric-card";
import {RetentionTimelineChartLoader} from "@/components/retention-timeline-chart-loader";
import type {DashboardAnalysis} from "@/lib/analytics/retention-dashboard";

function InterpretationPanel({analysis}: {analysis: DashboardAnalysis}) {
  const style = analysis.interpretation.status === "EXCLUDED"
    ? "state-panel-danger"
    : analysis.interpretation.status === "WARNING"
      ? "state-panel-warning"
      : analysis.interpretation.status === "INSUFFICIENT"
        ? "state-panel-warning"
        : "state-panel-success";
  return (
    <section className={style} aria-labelledby="retention-interpretation-heading" role={analysis.interpretation.status === "VALID" ? "status" : "alert"}>
      <div>
        <p className="font-semibold" id="retention-interpretation-heading">{analysis.interpretation.headline}</p>
        <p className="mt-1 text-sm leading-6">{analysis.interpretation.detail}</p>
        {analysis.interpretation.notes.length ? (
          <ul className="mt-2.5 list-disc space-y-1 pl-5 text-xs leading-5">
            {analysis.interpretation.notes.map((note) => <li key={note}>{note}</li>)}
          </ul>
        ) : null}
      </div>
    </section>
  );
}

export function RetentionAnalysisView({analysis, context = "DASHBOARD"}: {analysis: DashboardAnalysis; context?: "DASHBOARD" | "RELEASE"}) {
  const result = analysis.analysis;
  return (
    <div className="space-y-5" data-analysis-status={result.status} data-testid="retention-analysis-view">
      <section className="panel space-y-4 p-5 sm:p-6">
        <div className="flex flex-wrap items-start justify-between gap-3">
          <div>
            <p className="field-label">Selected analysis</p>
            <h2 className="mt-1 text-xl font-bold text-ink">
              {analysis.release.title} · {analysis.campaign.name}
            </h2>
            <p className="mt-1 text-xs text-muted">
              Release {analysis.release.releaseDate} · {analysis.campaign.platform} · {analysis.campaign.status}
            </p>
          </div>
          <div className="flex flex-wrap items-center gap-2">
            <span className={retentionStatusBadge(result.status)}>{result.status}</span>
            <span className={retentionConfidenceBadge(result.confidence)}>Confidence: {result.confidence}</span>
            <Link
              className="action-button-secondary text-xs"
              href={
                context === "DASHBOARD"
                  ? `/admin/releases/${analysis.release.id}?campaignId=${analysis.campaign.id}#audience-retention`
                  : `/admin/retention-lab?releaseId=${analysis.release.id}&campaignId=${analysis.campaign.id}`
              }
            >
              {context === "DASHBOARD" ? "Release workspace" : "Retention overview"}
            </Link>
          </div>
        </div>

        <InterpretationPanel analysis={analysis} />

        <div className="pt-1" aria-labelledby="retention-primary-metrics">
          <h3 className="field-label mb-3" id="retention-primary-metrics">Measured windows and lift</h3>
          <div className="grid gap-3 sm:grid-cols-2 xl:grid-cols-3">
            {analysis.primaryMetrics.map((metric) => <RetentionMetricCard key={metric.id} metric={metric} />)}
          </div>
        </div>
      </section>

      <RetentionTimelineChartLoader payload={analysis.chart} />

      <details className="panel p-5 sm:p-6" open={result.status === "EXCLUDED"}>
        <summary className="cursor-pointer text-sm font-semibold text-ink">
          Diagnostics &amp; Audit Trail (Confidence dimensions, provenance, and input metadata)
        </summary>
        <div className="mt-4 space-y-4">
          <div className="grid gap-3 sm:grid-cols-3" aria-label="Analysis confidence dimensions">
            <div className="rounded-lg border border-edge bg-input p-3.5">
              <p className="field-label">Data confidence</p>
              <p className="mt-1.5 font-semibold text-ink">{analysis.confidence.dataConfidence}</p>
              <p className="mt-1 text-xs text-muted">Completeness, identity, confirmed dates, mapping, and reconciliation.</p>
            </div>
            <div className="rounded-lg border border-edge bg-input p-3.5">
              <p className="field-label">Attribution confidence</p>
              <p className="mt-1.5 font-semibold text-ink">{analysis.confidence.attributionConfidence}</p>
              <p className="mt-1 text-xs text-muted">V1 cannot isolate paid, organic, algorithmic, or other-release effects.</p>
            </div>
            <div className="rounded-lg border border-edge bg-input p-3.5">
              <p className="field-label">Stage 7 overall</p>
              <p className="mt-1.5 font-semibold text-ink">{analysis.confidence.overallConfidence}</p>
              <p className="mt-1 text-xs text-muted">Preserved for backward compatibility.</p>
            </div>
          </div>

          <dl className="grid gap-3 rounded-lg border border-edge bg-input p-4 text-xs sm:grid-cols-3 lg:grid-cols-6">
            <div><dt className="field-label">Formula</dt><dd className="mt-1 font-mono text-ink">{result.formulaVersion}</dd></div>
            <div><dt className="field-label">Resolution</dt><dd className="mt-1 font-mono text-ink">{result.currentObservationResolutionVersion}</dd></div>
            <div><dt className="field-label">Calculated</dt><dd className="mt-1 font-mono text-ink">{result.calculatedAt.slice(0, 10)}</dd></div>
            <div><dt className="field-label">Cutoff</dt><dd className="mt-1 font-mono text-ink">{result.dataCutoffDate ?? "N/A"}</dd></div>
            <div><dt className="field-label">Audience obs</dt><dd className="mt-1 font-mono text-ink">{result.inputs.artistObservationCount}</dd></div>
            <div><dt className="field-label">Track obs</dt><dd className="mt-1 font-mono text-ink">{result.inputs.trackObservationCount}</dd></div>
          </dl>

          <div className="grid gap-3 lg:grid-cols-2">
            <div className="rounded-lg border border-edge bg-input p-3.5">
              <h3 className="text-xs font-semibold uppercase tracking-[0.12em] text-muted">Input imports</h3>
              <ul className="mt-2 space-y-1.5 text-xs text-muted">
                {result.inputImports.length
                  ? result.inputImports.map((item) => (
                      <li key={item.importId}>
                        <strong className="text-ink">{item.importType}</strong> · {item.importId.slice(0, 8)} · v{item.normalizationVersion}
                      </li>
                    ))
                  : <li>No contributing import metadata.</li>}
              </ul>
            </div>
            <div className="rounded-lg border border-edge bg-input p-3.5">
              <h3 className="text-xs font-semibold uppercase tracking-[0.12em] text-muted">Reason codes &amp; intervals</h3>
              <p className="mt-2 break-words font-mono text-xs text-secondary">{result.reasonCodes.join(", ") || "None"}</p>
              <ul className="mt-2 space-y-1 text-xs text-muted">
                {result.inputs.confirmedCampaignIntervals.map((interval) => (
                  <li key={interval.id}>
                    {interval.startDate} to {interval.endDate ?? "open"} ({interval.timezone})
                  </li>
                ))}
              </ul>
              {result.reconciliationWarnings.length ? (
                <ul className="mt-2 space-y-1 text-xs text-status-warning-text">
                  {result.reconciliationWarnings.map((item) => (
                    <li key={`${item.importId}:${item.key}`}>{item.key}: {item.message}</li>
                  ))}
                </ul>
              ) : null}
            </div>
          </div>
        </div>
      </details>
    </div>
  );
}
