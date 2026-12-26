import { useState, type ReactNode } from 'react';
import type { UseQueryResult } from '@tanstack/react-query';
import { ApiError } from '../../lib/api';
import { useAuth } from '../auth/AuthContext';
import {
  useAuditTracker,
  useCustomerSatisfaction,
  useDashboardSummary,
  useDccOverview,
  useNcTrend,
  useUnreadCount,
  useWeldRepairRatio,
} from './queries';
import type { RangeDays, Trend } from './types';

const KPI_LABELS = {
  audits: 'Audits',
  open_findings: 'Open findings',
  closed_findings: 'Closed findings',
  actions: 'Actions',
} as const;

function ErrorState({ retry, message }: { retry: () => void; message: string }) {
  return (
    <div className="grid min-h-28 place-content-center justify-items-center gap-3 text-center">
      <p className="text-sm text-danger">{message}</p>
      <button
        className="rounded-md border border-brand-700 px-3 py-1.5 text-sm font-semibold text-brand-700 hover:bg-blush-100"
        onClick={retry}
      >
        Retry
      </button>
    </div>
  );
}

function messageFor(error: Error) {
  if (error instanceof ApiError) return `${error.message} (HTTP ${error.status})`;
  return 'Could not reach the API. Check the server and try again.';
}

function Panel<T>({
  title,
  query,
  children,
  empty,
}: {
  title: string;
  query: UseQueryResult<T, Error>;
  children: (data: T) => ReactNode;
  empty?: (data: T) => boolean;
}) {
  let content: ReactNode;
  if (query.isPending) {
    content = (
      <div className="grid min-h-28 place-content-center text-sm text-muted" role="status">
        Loading…
      </div>
    );
  } else if (query.isError) {
    content = <ErrorState retry={() => void query.refetch()} message={messageFor(query.error)} />;
  } else if (empty?.(query.data)) {
    content = (
      <div className="grid min-h-28 place-content-center text-sm text-muted">
        No data available for this period.
      </div>
    );
  } else {
    content = children(query.data);
  }

  return (
    <section className="rounded-xl border border-blush-200 bg-white p-5 shadow-sm">
      <h2 className="mb-4 text-base font-semibold text-brand-700">{title}</h2>
      {content}
    </section>
  );
}

function TrendChart({ data }: { data: Trend }) {
  if (!data.labels.length || data.series.every((series) => series.values.length === 0)) {
    return (
      <p className="grid min-h-28 place-content-center text-sm text-muted">
        No data available for this period.
      </p>
    );
  }
  const max = Math.max(...data.series.flatMap((series) => series.values), 1);
  return (
    <div>
      <div className="mb-3 flex flex-wrap gap-x-4 gap-y-1 text-xs text-muted">
        {data.series.map((series) => (
          <span key={series.name}>
            {series.name}:{' '}
            {series.values
              .reduce((sum, value) => sum + value, 0)
              .toFixed(series.name === 'Average score' ? 1 : 0)}
          </span>
        ))}
      </div>
      <div className="flex h-32 items-end gap-1 overflow-hidden" aria-label={`${data.labels.length} data points`}>
        {data.labels.map((label, index) => (
          <div
            key={label}
            title={`${label}: ${data.series.map((series) => `${series.name} ${series.values[index] ?? 0}`).join(', ')}`}
            className="flex h-full min-w-1 flex-1 items-end gap-px"
          >
            {data.series.map((series) => {
              const value = series.values[index] ?? 0;
              return (
                <span
                  key={series.name}
                  className="min-h-px flex-1 rounded-t bg-brand-600"
                  style={{
                    height: `${Math.max(value > 0 ? 4 : 1, (value / max) * 100)}%`,
                    opacity: series.name === 'External' ? 0.55 : 1,
                  }}
                />
              );
            })}
          </div>
        ))}
      </div>
      <p className="mt-2 flex justify-between text-[0.68rem] text-muted">
        <span>{data.labels[0]}</span>
        <span>{data.labels.at(-1)}</span>
      </p>
    </div>
  );
}

export function DashboardPage() {
  const { user, logout } = useAuth();
  const [days, setDays] = useState<RangeDays>(7);
  const summary = useDashboardSummary(days);
  const audit = useAuditTracker();
  const nc = useNcTrend(days);
  const dcc = useDccOverview();
  const satisfaction = useCustomerSatisfaction(days);
  const weld = useWeldRepairRatio(days);
  const notifications = useUnreadCount();

  return (
    <main className="min-h-dvh bg-surface px-5 py-8 text-ink sm:px-8 lg:px-12">
      <div className="mx-auto max-w-7xl">
        <header className="mb-7 flex flex-wrap items-center justify-between gap-4">
          <div>
            <p className="text-sm text-muted">Welcome, {user?.full_name}</p>
            <h1 className="text-2xl font-bold text-brand-700">QA/QC Dashboard</h1>
          </div>
          <div className="flex items-center gap-3">
            <span className="rounded-full bg-blush-100 px-3 py-2 text-sm text-brand-700" aria-live="polite">
              {notifications.isPending ? (
                'Notifications…'
              ) : notifications.isError ? (
                <button onClick={() => void notifications.refetch()}>Notifications unavailable · Retry</button>
              ) : (
                `${notifications.data.count} unread`
              )}
            </span>
            <label className="sr-only" htmlFor="range-days">Date range</label>
            <select
              id="range-days"
              value={days}
              onChange={(event) => setDays(Number(event.target.value) as RangeDays)}
              className="rounded-lg border border-blush-300 bg-white px-3 py-2 text-sm"
            >
              <option value={7}>Last 7 days</option>
              <option value={30}>Last 30 days</option>
              <option value={90}>Last 90 days</option>
            </select>
            <button
              onClick={logout}
              className="rounded-lg border-2 border-brand-700 px-4 py-2 text-sm font-semibold text-brand-700 hover:bg-blush-100"
            >
              Sign out
            </button>
          </div>
        </header>

        <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
          <Panel title="Key performance indicators" query={summary} empty={(data) => data.kpis.length === 0}>
            {(data) => (
              <div className="grid grid-cols-2 gap-3">
                {data.kpis.map((kpi) => (
                  <div key={kpi.key} className="rounded-lg bg-blush-100 p-3">
                    <p className="text-xs text-muted">{KPI_LABELS[kpi.key]}</p>
                    <p className="mt-1 text-2xl font-bold text-brand-700">{kpi.value}</p>
                    <p className="text-xs text-muted">
                      {kpi.change_pct > 0 ? '+' : ''}{kpi.change_pct}% vs previous period
                    </p>
                  </div>
                ))}
              </div>
            )}
          </Panel>
          <Panel
            title="Audit tracker"
            query={audit}
            empty={(data) => data.completed + data.in_progress + data.overdue === 0 && data.on_track_pct === 0}
          >
            {(data) => (
              <div className="grid grid-cols-2 gap-3 text-sm">
                <p>Completed <strong className="float-right">{data.completed}</strong></p>
                <p>In progress <strong className="float-right">{data.in_progress}</strong></p>
                <p>Overdue <strong className="float-right">{data.overdue}</strong></p>
                <p>On track <strong className="float-right">{data.on_track_pct}%</strong></p>
              </div>
            )}
          </Panel>
          <Panel title="DCC overview" query={dcc} empty={(data) => data.compliance_pct === 0 && data.documents_due === 0}>
            {(data) => (
              <div>
                <p className="text-3xl font-bold text-brand-700">{data.compliance_pct}%</p>
                <p className="mt-2 text-sm text-muted">Document compliance</p>
                <p className="mt-4 text-sm">Documents due <strong className="float-right">{data.documents_due}</strong></p>
              </div>
            )}
          </Panel>
          <Panel title="Weld repair ratio" query={weld} empty={(data) => data.ratio_pct === 0}>
            {(data) => (
              <div>
                <p className="text-3xl font-bold text-brand-700">{data.ratio_pct}%</p>
                <p className="mt-2 text-sm text-muted">Target: {data.target_pct}%</p>
              </div>
            )}
          </Panel>
          <Panel title="Non-conformance trend" query={nc} empty={(data) => data.labels.length === 0}>
            {(data) => <TrendChart data={data} />}
          </Panel>
          <Panel title="Customer satisfaction" query={satisfaction} empty={(data) => data.labels.length === 0}>
            {(data) => <TrendChart data={data} />}
          </Panel>
        </div>
      </div>
    </main>
  );
}
