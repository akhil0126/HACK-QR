'use client';

import { AppLayout } from '@/components/layout/app-layout';
import { EventsContent } from '@/components/events/events-content';

export default function EventsPage() {
  return (
    <AppLayout>
      <EventsContent />
    </AppLayout>
  );
}
