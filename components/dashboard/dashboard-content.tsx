'use client';

import { useEvent } from '@/lib/contexts/event-context';
import { StatsCards } from './stats-cards';
import { Charts } from './charts';
import { RecentActivity } from './recent-activity';
import {
  mockScanStats,
  mockParticipantStats,
  mockRecentActivity,
} from '@/lib/mock-data';

export function DashboardContent() {
  const { currentEvent } = useEvent();

  if (!currentEvent) {
    return (
      <div className="text-center py-12">
        <p className="text-muted-foreground">Please select an event</p>
      </div>
    );
  }

  return (
    <div className="space-y-8">
      {/* Page Header */}
      <div>
        <h1 className="text-3xl font-bold">Dashboard</h1>
        <p className="text-muted-foreground mt-2">
          Event: <span className="font-semibold">{currentEvent.name}</span> |{' '}
          <span className="capitalize">{currentEvent.status}</span>
        </p>
      </div>

      {/* Stats Cards - Event-scoped */}
      <StatsCards
        totalParticipants={currentEvent.participantCount}
        activeEvents={1}
        totalScansToday={currentEvent.scansToday}
        invalidScanAttempts={currentEvent.invalidScansToday}
      />

      {/* Charts */}
      <Charts scanData={mockScanStats} participantData={mockParticipantStats} />

      {/* Recent Activity */}
      <RecentActivity scans={mockRecentActivity} />
    </div>
  );
}
