import {
  Event,
  Participant,
  Scan,
  DashboardStats,
  ScanDataPoint,
  ParticipantDataPoint,
  Certificate,
} from '@/lib/types';

// Mock current user (manages multiple events)
export const mockCurrentUser = {
  id: '1',
  email: 'admin@hackathon.com',
  name: 'Alex Johnson',
  avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=Alex',
  managedEventIds: ['1', '2', '3'],
};

// Mock Events (with multi-tenancy support)
export const mockEvents: Event[] = [
  {
    id: '1',
    name: 'TechHacks 2024',
    code: 'TH2024',
    venue: 'Convention Center, San Francisco',
    startDate: '2024-03-15',
    endDate: '2024-03-17',
    status: 'live',
    features: {
      qrAttendance: true,
      zoneAccess: true,
      foodCoupons: true,
      certificateGeneration: true,
      sponsorScans: true,
    },
    createdAt: '2024-01-10',
    createdByUserId: '1',
    admins: [
      { userId: '1', eventId: '1', role: 'admin', joinedAt: '2024-01-10' },
      { userId: '2', eventId: '1', role: 'organizer', joinedAt: '2024-01-15' },
    ],
    participantCount: 652,
    scansToday: 485,
    invalidScansToday: 12,
  },
  {
    id: '2',
    name: 'AI Summit 2024',
    code: 'AIS2024',
    venue: 'Tech Hub, Austin',
    startDate: '2024-04-20',
    endDate: '2024-04-22',
    status: 'upcoming',
    features: {
      qrAttendance: true,
      zoneAccess: false,
      foodCoupons: true,
      certificateGeneration: true,
      sponsorScans: false,
    },
    createdAt: '2024-02-01',
    createdByUserId: '1',
    admins: [{ userId: '1', eventId: '2', role: 'admin', joinedAt: '2024-02-01' }],
    participantCount: 480,
    scansToday: 0,
    invalidScansToday: 0,
  },
  {
    id: '3',
    name: 'StartupWeek 2023',
    code: 'SW2023',
    venue: 'Downtown, NYC',
    startDate: '2023-10-01',
    endDate: '2023-10-07',
    status: 'completed',
    features: {
      qrAttendance: true,
      zoneAccess: true,
      foodCoupons: false,
      certificateGeneration: true,
      sponsorScans: true,
    },
    createdAt: '2023-08-15',
    createdByUserId: '1',
    admins: [{ userId: '1', eventId: '3', role: 'admin', joinedAt: '2023-08-15' }],
    participantCount: 825,
    scansToday: 0,
    invalidScansToday: 0,
  },
];

// Mock Participants
export const mockParticipants: Participant[] = [
  {
    id: 'p1',
    name: 'Sarah Chen',
    email: 'sarah.chen@example.com',
    team: 'Team Alpha',
    role: 'attendee',
    qrStatus: 'active',
    attendancePercentage: 95,
    eventId: '1',
    qrCode: 'https://api.qrserver.com/v1/create-qr-code/?size=200x200&data=p1',
  },
  {
    id: 'p2',
    name: 'Marcus Johnson',
    email: 'marcus.j@example.com',
    team: 'Team Beta',
    role: 'attendee',
    qrStatus: 'active',
    attendancePercentage: 88,
    eventId: '1',
    qrCode: 'https://api.qrserver.com/v1/create-qr-code/?size=200x200&data=p2',
  },
  {
    id: 'p3',
    name: 'Emma Wilson',
    email: 'emma.w@example.com',
    team: 'Team Gamma',
    role: 'volunteer',
    qrStatus: 'active',
    attendancePercentage: 100,
    eventId: '1',
    qrCode: 'https://api.qrserver.com/v1/create-qr-code/?size=200x200&data=p3',
  },
  {
    id: 'p4',
    name: 'David Kim',
    email: 'david.kim@example.com',
    team: 'Team Delta',
    role: 'attendee',
    qrStatus: 'disabled',
    attendancePercentage: 45,
    eventId: '1',
    qrCode: 'https://api.qrserver.com/v1/create-qr-code/?size=200x200&data=p4',
  },
  {
    id: 'p5',
    name: 'Lisa Anderson',
    email: 'lisa.a@example.com',
    team: 'Team Alpha',
    role: 'organizer',
    qrStatus: 'active',
    attendancePercentage: 100,
    eventId: '1',
    qrCode: 'https://api.qrserver.com/v1/create-qr-code/?size=200x200&data=p5',
  },
];

// Mock Scans
export const mockScans: Scan[] = [
  {
    id: 's1',
    participantId: 'p1',
    participantName: 'Sarah Chen',
    eventId: '1',
    eventName: 'TechHacks 2024',
    zone: 'Main Hall',
    timestamp: new Date(Date.now() - 5 * 60000).toISOString(),
    result: 'valid',
  },
  {
    id: 's2',
    participantId: 'p2',
    participantName: 'Marcus Johnson',
    eventId: '1',
    eventName: 'TechHacks 2024',
    zone: 'Workshop A',
    timestamp: new Date(Date.now() - 10 * 60000).toISOString(),
    result: 'valid',
  },
  {
    id: 's3',
    participantId: 'p4',
    participantName: 'David Kim',
    eventId: '1',
    eventName: 'TechHacks 2024',
    zone: 'Main Hall',
    timestamp: new Date(Date.now() - 15 * 60000).toISOString(),
    result: 'invalid',
  },
  {
    id: 's4',
    participantId: 'p3',
    participantName: 'Emma Wilson',
    eventId: '1',
    eventName: 'TechHacks 2024',
    zone: 'Workshop B',
    timestamp: new Date(Date.now() - 20 * 60000).toISOString(),
    result: 'valid',
  },
  {
    id: 's5',
    participantId: 'p5',
    participantName: 'Lisa Anderson',
    eventId: '1',
    eventName: 'TechHacks 2024',
    zone: 'VIP Lounge',
    timestamp: new Date(Date.now() - 25 * 60000).toISOString(),
    result: 'valid',
  },
];

// Mock Dashboard Stats
export const mockDashboardStats: DashboardStats = {
  totalParticipants: 2543,
  activeEvents: 2,
  totalScansToday: 1856,
  invalidScanAttempts: 23,
};

// Mock Scan Stats (Line Chart)
export const mockScanStats: ScanDataPoint[] = [
  { time: '00:00', scans: 45 },
  { time: '02:00', scans: 52 },
  { time: '04:00', scans: 48 },
  { time: '06:00', scans: 61 },
  { time: '08:00', scans: 155 },
  { time: '10:00', scans: 248 },
  { time: '12:00', scans: 318 },
  { time: '14:00', scans: 412 },
  { time: '16:00', scans: 489 },
  { time: '18:00', scans: 523 },
  { time: '20:00', scans: 456 },
  { time: '22:00', scans: 312 },
];

// Mock Participant Stats (Bar Chart)
export const mockParticipantStats: ParticipantDataPoint[] = [
  { eventName: 'TechHacks 2024', participants: 652 },
  { eventName: 'AI Summit 2024', participants: 480 },
  { eventName: 'WebDev Conf', participants: 375 },
  { eventName: 'CloudOps 2024', participants: 521 },
  { eventName: 'Security Day', participants: 298 },
];

// Mock Certificates
export const mockCertificates: Certificate[] = [
  {
    id: 'c1',
    eventId: '1',
    eventName: 'TechHacks 2024',
    organizerName: 'Tech Events Inc.',
    status: 'generated',
    createdAt: '2024-03-17',
  },
];

// Mock Recent Activity
export const mockRecentActivity: Scan[] = mockScans.slice(0, 5);
