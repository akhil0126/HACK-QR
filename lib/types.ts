// Authentication
export interface AuthUser {
  id: string;
  email: string;
  name: string;
  avatar?: string;
  managedEventIds: string[]; // Events this user manages
}

// Event Admin Role
export interface EventAdmin {
  userId: string;
  eventId: string;
  role: 'admin' | 'organizer' | 'viewer';
  joinedAt: string;
}

// Events
export interface Event {
  id: string;
  name: string;
  code: string;
  venue: string;
  startDate: string;
  endDate: string;
  status: 'upcoming' | 'live' | 'completed';
  features: {
    qrAttendance: boolean;
    zoneAccess: boolean;
    foodCoupons: boolean;
    certificateGeneration: boolean;
    sponsorScans: boolean;
  };
  createdAt: string;
  createdByUserId: string; // User who created the event
  admins: EventAdmin[]; // All admins for this event
  participantCount: number;
  scansToday: number;
  invalidScansToday: number;
}

// Participants
export interface Participant {
  id: string;
  name: string;
  email: string;
  team: string;
  role: 'attendee' | 'volunteer' | 'organizer';
  qrStatus: 'active' | 'disabled';
  attendancePercentage: number;
  eventId: string;
  qrCode?: string;
}

// Scans
export interface Scan {
  id: string;
  participantId: string;
  participantName: string;
  eventId: string;
  eventName: string;
  zone: string;
  timestamp: string;
  result: 'valid' | 'invalid';
}

// Certificates
export interface Certificate {
  id: string;
  eventId: string;
  eventName: string;
  organizerName: string;
  signatureUrl?: string;
  status: 'pending' | 'generated';
  createdAt: string;
}

// Dashboard Stats (Event-scoped)
export interface DashboardStats {
  totalParticipants: number;
  activeEvents: number;
  totalScansToday: number;
  invalidScanAttempts: number;
  eventId?: string; // Current event being viewed
}

// User Dashboard Overview (across all events)
export interface UserDashboardStats {
  totalManagedEvents: number;
  activeEventsCount: number;
  totalParticipantsAcrossEvents: number;
  upcomingEvents: number;
}

// Scan statistics
export interface ScanDataPoint {
  time: string;
  scans: number;
}

export interface ParticipantDataPoint {
  eventName: string;
  participants: number;
}
