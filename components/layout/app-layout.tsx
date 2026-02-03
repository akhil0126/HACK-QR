'use client';

import React from 'react';
import { Sidebar } from './sidebar';
import { Navbar } from './navbar';
import { EventProvider } from '@/lib/contexts/event-context';
import { mockEvents } from '@/lib/mock-data';

export function AppLayout({ children }: { children: React.ReactNode }) {
  // Initialize with first event
  const initialEvent = mockEvents[0];

  return (
    <EventProvider initialEvent={initialEvent} initialEvents={mockEvents}>
      <div className="flex h-screen bg-background">
        <Sidebar />
        <div className="flex flex-1 flex-col">
          <Navbar />
          <main className="flex-1 overflow-auto pt-16 pl-0 lg:pl-64">
            <div className="p-6 md:p-8 max-w-7xl mx-auto w-full">
              {children}
            </div>
          </main>
        </div>
      </div>
    </EventProvider>
  );
}
