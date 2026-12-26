export type RangeDays = 7 | 30 | 90;

export interface KPI {
  key: 'audits' | 'open_findings' | 'closed_findings' | 'actions';
  value: number;
  change_pct: number;
}

export interface DashboardSummary {
  range_days: number;
  kpis: KPI[];
}

export interface AuditTracker {
  completed: number;
  in_progress: number;
  overdue: number;
  on_track_pct: number;
}

export interface Trend {
  labels: string[];
  series: { name: string; values: number[] }[];
}

export interface DCCOverview {
  compliance_pct: number;
  documents_due: number;
}

export interface WeldRepairRatio {
  ratio_pct: number;
  target_pct: number;
}

export interface UnreadCount {
  count: number;
}
