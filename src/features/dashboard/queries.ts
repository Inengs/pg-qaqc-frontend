import { useQuery } from '@tanstack/react-query';
import { api } from '../../lib/api';
import type {
  AuditTracker,
  DashboardSummary,
  DCCOverview,
  RangeDays,
  Trend,
  UnreadCount,
  WeldRepairRatio,
} from './types';

const rangeQuery = (days: RangeDays) => `?days=${days}`;

export function useDashboardSummary(days: RangeDays) {
  return useQuery({
    queryKey: ['dashboard', 'summary', days],
    queryFn: () => api.get<DashboardSummary>(`/dashboard/summary${rangeQuery(days)}`),
  });
}

export function useAuditTracker() {
  return useQuery({
    queryKey: ['dashboard', 'audit-tracker'],
    queryFn: () => api.get<AuditTracker>('/dashboard/audit-tracker'),
  });
}

export function useNcTrend(days: RangeDays) {
  return useQuery({
    queryKey: ['dashboard', 'nc-trend', days],
    queryFn: () => api.get<Trend>(`/dashboard/nc-trend${rangeQuery(days)}`),
  });
}

export function useDccOverview() {
  return useQuery({
    queryKey: ['dashboard', 'dcc-overview'],
    queryFn: () => api.get<DCCOverview>('/dashboard/dcc-overview'),
  });
}

export function useCustomerSatisfaction(days: RangeDays) {
  return useQuery({
    queryKey: ['dashboard', 'customer-satisfaction', days],
    queryFn: () => api.get<Trend>(`/dashboard/customer-satisfaction${rangeQuery(days)}`),
  });
}

export function useWeldRepairRatio(days: RangeDays) {
  return useQuery({
    queryKey: ['dashboard', 'weld-repair-ratio', days],
    queryFn: () => api.get<WeldRepairRatio>(`/dashboard/weld-repair-ratio${rangeQuery(days)}`),
  });
}

export function useUnreadCount() {
  return useQuery({
    queryKey: ['notifications', 'unread-count'],
    queryFn: () => api.get<UnreadCount>('/notifications/unread-count'),
  });
}
