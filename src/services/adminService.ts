import { 
  AdminKpiOverview, 
  DateRangePreset, 
  HangoutEvent, 
  EventAttendee, 
  StaffMember, 
  FinancialTransaction, 
  BackupSnapshot,
  IntegrationCard
} from '../types/admin';
import { 
  ADMIN_KPIS, 
  HANGOUT_EVENTS, 
  INITIAL_ATTENDEES, 
  STAFF_MEMBERS, 
  FINANCIAL_TRANSACTIONS, 
  BACKUP_SNAPSHOTS,
  INTEGRATION_CARDS
} from '../data/adminData';
import { getCustomerOrders } from './storageService';
import { getSecurityEvents } from './securityService';

const EVENTS_KEY = 'hangout_gh_admin_events';
const ATTENDEES_KEY = 'hangout_gh_admin_attendees';
const STAFF_KEY = 'hangout_gh_admin_staff';
const TRANSACTIONS_KEY = 'hangout_gh_admin_transactions';
const BACKUPS_KEY = 'hangout_gh_admin_backups';

// Multipliers for realistic date filtering
const DATE_MULTIPLIERS: Record<DateRangePreset, number> = {
  today: 0.14,
  yesterday: 0.12,
  '7days': 0.38,
  '30days': 1.0,
  quarter: 2.8,
  ytd: 3.9
};

export function getFilteredKpis(preset: DateRangePreset): AdminKpiOverview {
  const mult = DATE_MULTIPLIERS[preset] || 1.0;
  const orders = getCustomerOrders();
  const secEvents = getSecurityEvents();

  const dynamicOrdersRevenue = orders.reduce((sum, ord) => sum + ord.totalGhs, 0);

  return {
    totalVisitors: Math.round(ADMIN_KPIS.totalVisitors * mult),
    totalPageViews: Math.round(ADMIN_KPIS.totalPageViews * mult),
    grossRevenueGhs: Math.round((ADMIN_KPIS.grossRevenueGhs + dynamicOrdersRevenue) * mult),
    totalTicketsSold: Math.round(ADMIN_KPIS.totalTicketsSold * mult),
    totalStoreOrders: Math.round((ADMIN_KPIS.totalStoreOrders + orders.length) * (preset === '30days' ? 1 : mult)),
    liveConcurrentListeners: ADMIN_KPIS.liveConcurrentListeners + Math.floor(Math.random() * 45 - 20),
    activeSubscribers: ADMIN_KPIS.activeSubscribers,
    wafBlockedThreats: ADMIN_KPIS.wafBlockedThreats + secEvents.length,
    systemUptimePercent: ADMIN_KPIS.systemUptimePercent,
    avgEngagementTime: ADMIN_KPIS.avgEngagementTime
  };
}

export function getAdminEvents(): HangoutEvent[] {
  try {
    const raw = localStorage.getItem(EVENTS_KEY);
    if (!raw) return HANGOUT_EVENTS;
    return JSON.parse(raw);
  } catch {
    return HANGOUT_EVENTS;
  }
}

export function saveAdminEvents(events: HangoutEvent[]): void {
  try {
    localStorage.setItem(EVENTS_KEY, JSON.stringify(events));
  } catch (e) {
    console.error('Failed to save events', e);
  }
}

export function getAttendees(): EventAttendee[] {
  try {
    const raw = localStorage.getItem(ATTENDEES_KEY);
    if (!raw) return INITIAL_ATTENDEES;
    return JSON.parse(raw);
  } catch {
    return INITIAL_ATTENDEES;
  }
}

export function saveAttendees(attendees: EventAttendee[]): void {
  try {
    localStorage.setItem(ATTENDEES_KEY, JSON.stringify(attendees));
  } catch (e) {
    console.error('Failed to save attendees', e);
  }
}

export function toggleAttendeeCheckIn(attendeeId: string): EventAttendee[] {
  const current = getAttendees();
  const updated = current.map(att => {
    if (att.id === attendeeId) {
      const willBeCheckedIn = !att.checkedIn;
      return {
        ...att,
        checkedIn: willBeCheckedIn,
        checkedInAt: willBeCheckedIn ? new Date().toISOString() : undefined
      };
    }
    return att;
  });

  saveAttendees(updated);

  // Also update event checkedInAttendees count
  const changed = updated.find(a => a.id === attendeeId);
  if (changed) {
    const events = getAdminEvents();
    const eventIndex = events.findIndex(e => e.id === changed.eventId);
    if (eventIndex >= 0) {
      const eventAttendees = updated.filter(a => a.eventId === changed.eventId && a.checkedIn);
      events[eventIndex].checkedInAttendees = eventAttendees.length;
      saveAdminEvents(events);
    }
  }

  return updated;
}

export function getStaffList(): StaffMember[] {
  try {
    const raw = localStorage.getItem(STAFF_KEY);
    if (!raw) return STAFF_MEMBERS;
    return JSON.parse(raw);
  } catch {
    return STAFF_MEMBERS;
  }
}

export function saveStaffList(staff: StaffMember[]): void {
  try {
    localStorage.setItem(STAFF_KEY, JSON.stringify(staff));
  } catch (e) {
    console.error('Failed to save staff list', e);
  }
}

export function addStaffMember(newMember: Omit<StaffMember, 'id' | 'lastActive'>): StaffMember[] {
  const current = getStaffList();
  const member: StaffMember = {
    ...newMember,
    id: 'staff-' + Date.now(),
    lastActive: 'Just invited'
  };
  const updated = [member, ...current];
  saveStaffList(updated);
  return updated;
}

export function toggleStaffStatus(staffId: string): StaffMember[] {
  const current = getStaffList();
  const updated = current.map(m => {
    if (m.id === staffId) {
      return {
        ...m,
        status: m.status === 'active' ? 'inactive' : 'active'
      } as StaffMember;
    }
    return m;
  });
  saveStaffList(updated);
  return updated;
}

export function getFinancialTransactions(): FinancialTransaction[] {
  try {
    const raw = localStorage.getItem(TRANSACTIONS_KEY);
    if (!raw) return FINANCIAL_TRANSACTIONS;
    return JSON.parse(raw);
  } catch {
    return FINANCIAL_TRANSACTIONS;
  }
}

export function getBackups(): BackupSnapshot[] {
  try {
    const raw = localStorage.getItem(BACKUPS_KEY);
    if (!raw) return BACKUP_SNAPSHOTS;
    return JSON.parse(raw);
  } catch {
    return BACKUP_SNAPSHOTS;
  }
}

export function createNewBackup(type: 'full_snapshot' | 'database_only' | 'uploads_only'): BackupSnapshot {
  const current = getBackups();
  const dateStr = new Date().toISOString().replace(/[-:T.]/g, '').slice(0, 14);
  const sizeMap = {
    full_snapshot: 252.4,
    database_only: 18.8,
    uploads_only: 233.6
  };

  const newSnap: BackupSnapshot = {
    id: 'snap-' + Date.now(),
    filename: `hangout_gh_${type}_${dateStr}.tar.gz`,
    createdAt: new Date().toISOString(),
    sizeMb: sizeMap[type],
    type,
    status: 'verified',
    checksum: 'sha256:' + Math.random().toString(36).substring(2, 15) + Math.random().toString(36).substring(2, 15)
  };

  const updated = [newSnap, ...current];
  try {
    localStorage.setItem(BACKUPS_KEY, JSON.stringify(updated));
  } catch (e) {
    console.error('Failed to save backup snapshot', e);
  }
  return newSnap;
}

// CSV Export Helpers
export function exportFinancialsCsv(): string {
  const txs = getFinancialTransactions();
  const headers = 'Transaction ID,Reference,Date (GMT),Description,Category,Gross (GHS),Gateway Fee (GHS),Net (GHS),Gateway,Customer,Status\n';
  const rows = txs.map(t => 
    `"${t.id}","${t.reference}","${t.date}","${t.description.replace(/"/g, '""')}","${t.category}","${t.amountGhs.toFixed(2)}","${t.gatewayFeeGhs.toFixed(2)}","${t.netAmountGhs.toFixed(2)}","${t.paymentGateway}","${t.customerName}","${t.status}"`
  ).join('\n');
  return headers + rows;
}

export function exportAttendeesCsv(eventId?: string): string {
  const all = getAttendees();
  const filtered = eventId ? all.filter(a => a.eventId === eventId) : all;
  const headers = 'Ticket Number,Event Title,Attendee Name,Email,Phone,Tier,Price Paid (GHS),Payment Method,Checked In,Check-In Timestamp\n';
  const rows = filtered.map(a => 
    `"${a.ticketNumber}","${a.eventTitle}","${a.attendeeName}","${a.email}","${a.phone}","${a.ticketTier}","${a.pricePaidGhs}","${a.paymentMethod}","${a.checkedIn ? 'YES' : 'NO'}","${a.checkedInAt || 'N/A'}"`
  ).join('\n');
  return headers + rows;
}

export function exportSecurityLogsCsv(): string {
  const sec = getSecurityEvents();
  const headers = 'Event ID,Timestamp (GMT),Threat Type,Tool,Target Vector,Action Taken,Disarmed Payload\n';
  const rows = sec.map(s => 
    `"${s.id}","${s.timestamp}","${s.threatType}","${s.sourceTool}","${s.target}","${s.actionTaken}","${s.payloadSnippet.replace(/"/g, '""')}"`
  ).join('\n');
  return headers + rows;
}

export function triggerDownload(filename: string, content: string, mimeType = 'text/csv;charset=utf-8;'): void {
  const blob = new Blob([content], { type: mimeType });
  const url = URL.createObjectURL(blob);
  const link = document.createElement('a');
  link.setAttribute('href', url);
  link.setAttribute('download', filename);
  link.style.visibility = 'hidden';
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
  URL.revokeObjectURL(url);
}
