'use client';

import React, { createContext, useContext, useState, ReactNode } from 'react';
import { Event } from '@/lib/types';

interface EventContextType {
  currentEvent: Event | null;
  setCurrentEvent: (event: Event | null) => void;
  userEvents: Event[];
  setUserEvents: (events: Event[]) => void;
}

const EventContext = createContext<EventContextType | undefined>(undefined);

export function EventProvider({
  children,
  initialEvent,
  initialEvents,
}: {
  children: ReactNode;
  initialEvent: Event | null;
  initialEvents: Event[];
}) {
  const [currentEvent, setCurrentEvent] = useState<Event | null>(initialEvent);
  const [userEvents, setUserEvents] = useState<Event[]>(initialEvents);

  return (
    <EventContext.Provider
      value={{ currentEvent, setCurrentEvent, userEvents, setUserEvents }}
    >
      {children}
    </EventContext.Provider>
  );
}

export function useEvent() {
  const context = useContext(EventContext);
  if (context === undefined) {
    throw new Error('useEvent must be used within an EventProvider');
  }
  return context;
}
