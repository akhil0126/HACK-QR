'use client';

import Link from 'next/link';
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from '@/components/ui/dropdown-menu';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { Button } from '@/components/ui/button';
import { LogOut, Settings, Plus } from 'lucide-react';
import { mockCurrentUser, mockEvents } from '@/lib/mock-data';
import { useEvent } from '@/lib/contexts/event-context';

export function Navbar() {
  const { currentEvent, setCurrentEvent, userEvents } = useEvent();
  
  // Get user's managed events
  const userManagedEvents = userEvents.filter((e) =>
    mockCurrentUser.managedEventIds.includes(e.id)
  );

  const handleEventChange = (eventId: string) => {
    const event = userManagedEvents.find((e) => e.id === eventId);
    if (event) {
      setCurrentEvent(event);
    }
  };

  return (
    <div className="fixed right-0 top-0 left-64 z-30 border-b border-border bg-card lg:left-64">
      <div className="flex h-16 items-center justify-between gap-4 px-6">
        {/* Event Selector - Multi-tenant view */}
        <div className="flex-1 max-w-xs">
          <Select
            value={currentEvent?.id || ''}
            onValueChange={handleEventChange}
          >
            <SelectTrigger>
              <SelectValue placeholder="Select event" />
            </SelectTrigger>
            <SelectContent>
              {userManagedEvents.map((event) => (
                <SelectItem key={event.id} value={event.id}>
                  <div className="flex items-center gap-2">
                    <span className="font-medium">{event.name}</span>
                    <span className="text-xs bg-muted px-2 py-1 rounded">
                      {event.status}
                    </span>
                  </div>
                </SelectItem>
              ))}
              <DropdownMenuSeparator className="my-2" />
              <SelectItem value="new-event">
                <button className="flex items-center gap-2 text-primary">
                  <Plus className="h-4 w-4" />
                  <span>New Event</span>
                </button>
              </SelectItem>
            </SelectContent>
          </Select>
        </div>

        {/* Admin Profile */}
        <div className="flex items-center gap-4">
          <DropdownMenu>
            <DropdownMenuTrigger asChild>
              <Button
                variant="ghost"
                size="sm"
                className="flex items-center gap-3 h-auto px-2"
              >
                <Avatar className="h-8 w-8">
                  <AvatarImage
                    src={mockCurrentUser.avatar || '/placeholder.svg'}
                    alt={mockCurrentUser.name}
                  />
                  <AvatarFallback>
                    {mockCurrentUser.name
                      .split(' ')
                      .map((n) => n[0])
                      .join('')}
                  </AvatarFallback>
                </Avatar>
                <div className="hidden sm:flex flex-col items-start">
                  <span className="text-sm font-medium">
                    {mockCurrentUser.name}
                  </span>
                  <span className="text-xs text-muted-foreground">
                    {mockCurrentUser.email}
                  </span>
                </div>
              </Button>
            </DropdownMenuTrigger>
            <DropdownMenuContent align="end" className="w-56">
              <DropdownMenuLabel>My Account</DropdownMenuLabel>
              <DropdownMenuSeparator />
              <DropdownMenuItem asChild>
                <Link href="/settings" className="flex items-center gap-2">
                  <Settings className="h-4 w-4" />
                  <span>Settings</span>
                </Link>
              </DropdownMenuItem>
              <DropdownMenuSeparator />
              <DropdownMenuItem className="flex items-center gap-2 text-destructive">
                <LogOut className="h-4 w-4" />
                <span>Logout</span>
              </DropdownMenuItem>
            </DropdownMenuContent>
          </DropdownMenu>
        </div>
      </div>
    </div>
  );
}
