'use client';

import { useState, useMemo } from 'react';
import { EventsTable } from './events-table';
import { CreateEventModal } from './create-event-modal';
import { Button } from '@/components/ui/button';
import { Plus } from 'lucide-react';
import { Event } from '@/lib/types';
import { mockCurrentUser } from '@/lib/mock-data';
import { useToast } from '@/hooks/use-toast';
import { useEvent } from '@/lib/contexts/event-context';

export function EventsContent() {
  const { toast } = useToast();
  const { userEvents, setUserEvents } = useEvent();
  const [modalOpen, setModalOpen] = useState(false);
  const [editingEvent, setEditingEvent] = useState<Event | null>(null);

  // Show only events managed by current user
  const userManagedEvents = useMemo(
    () => userEvents.filter((e) => mockCurrentUser.managedEventIds.includes(e.id)),
    [userEvents]
  );

  const handleCreateEvent = (
    newEvent: Omit<
      Event,
      'id' | 'createdAt' | 'createdByUserId' | 'admins' | 'participantCount' | 'scansToday' | 'invalidScansToday'
    >
  ) => {
    const eventId = `event-${Date.now()}`;
    const event: Event = {
      ...newEvent,
      id: eventId,
      createdAt: new Date().toISOString(),
      createdByUserId: mockCurrentUser.id,
      admins: [
        {
          userId: mockCurrentUser.id,
          eventId,
          role: 'admin',
          joinedAt: new Date().toISOString(),
        },
      ],
      participantCount: 0,
      scansToday: 0,
      invalidScansToday: 0,
    };
    setUserEvents([...userEvents, event]);
    toast({
      title: 'Event created',
      description: `${newEvent.name} has been created successfully.`,
    });
  };

  const handleEditEvent = (
    updatedEvent: Omit<
      Event,
      'id' | 'createdAt' | 'createdByUserId' | 'admins' | 'participantCount' | 'scansToday' | 'invalidScansToday'
    >
  ) => {
    if (editingEvent) {
      setUserEvents(
        userEvents.map((e) =>
          e.id === editingEvent.id ? { ...e, ...updatedEvent } : e
        )
      );
      toast({
        title: 'Event updated',
        description: `${updatedEvent.name} has been updated.`,
      });
      setEditingEvent(null);
    }
  };

  const handleDeleteEvent = (id: string) => {
    const eventName = userEvents.find((e) => e.id === id)?.name;
    setUserEvents(userEvents.filter((e) => e.id !== id));
    toast({
      title: 'Event deleted',
      description: `${eventName} has been deleted.`,
    });
  };

  const handleOpenModal = (event?: Event) => {
    if (event) {
      setEditingEvent(event);
    } else {
      setEditingEvent(null);
    }
    setModalOpen(true);
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold">Events</h1>
          <p className="text-muted-foreground mt-2">
            Manage all hackathon events and their configurations
          </p>
        </div>
        <Button onClick={() => handleOpenModal()} className="gap-2">
          <Plus className="h-4 w-4" />
          Create Event
        </Button>
      </div>

      {/* Events Table */}
      <EventsTable
        events={userManagedEvents}
        onEdit={(event) => handleOpenModal(event)}
        onDelete={handleDeleteEvent}
      />

      {/* Create/Edit Modal */}
      <CreateEventModal
        open={modalOpen}
        onOpenChange={setModalOpen}
        onSubmit={editingEvent ? handleEditEvent : handleCreateEvent}
        initialData={editingEvent || undefined}
      />
    </div>
  );
}
