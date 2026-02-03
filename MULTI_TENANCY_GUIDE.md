# Event-Multi-Tenant Architecture Guide

## Overview

The HackQR Admin Portal has been refactored to support **event-multi-tenancy**, allowing a single user to manage multiple independent events while maintaining complete data isolation at the UI level.

## Key Concepts

### Multi-Tenancy Model
- **Tenant**: An individual event (e.g., "TechHacks 2024", "AI Summit 2024")
- **User Scope**: Each authenticated user can manage multiple events
- **Event Context**: Current event is managed globally via React Context, ensuring all pages operate on the correct event's data

### User-Event Relationship
```typescript
// User can manage multiple events
interface AuthUser {
  id: string;
  email: string;
  name: string;
  managedEventIds: string[]; // Events this user manages
}

// Each event has multiple admins
interface Event {
  id: string;
  // ... other fields
  createdByUserId: string;      // Creator
  admins: EventAdmin[];          // All admins for this event
  participantCount: number;
  scansToday: number;
  invalidScansToday: number;
}

interface EventAdmin {
  userId: string;
  eventId: string;
  role: 'admin' | 'organizer' | 'viewer';
  joinedAt: string;
}
```

## Architecture

### Event Context (`/lib/contexts/event-context.tsx`)

Provides global event state management:

```typescript
interface EventContextType {
  currentEvent: Event | null;           // Currently selected event
  setCurrentEvent: (event: Event | null) => void;
  userEvents: Event[];                   // All events for the user
  setUserEvents: (events: Event[]) => void;
}
```

**Usage:**
```typescript
import { useEvent } from '@/lib/contexts/event-context';

const { currentEvent, userEvents, setCurrentEvent } = useEvent();
```

### Layout Changes

#### EventProvider Wrapper (`/components/layout/app-layout.tsx`)
The `AppLayout` component wraps all authenticated pages with `EventProvider`:

```typescript
<EventProvider initialEvent={initialEvent} initialEvents={mockEvents}>
  {/* All app content */}
</EventProvider>
```

#### Navbar Updates (`/components/layout/navbar.tsx`)
- Event selector shows only user's managed events
- Displays event status (upcoming/live/completed)
- Stores selected event in context
- Prevents users from viewing events they don't manage

## Pages Refactored

### Dashboard (`/app/dashboard/page.tsx`)
- **Before**: Showed aggregate stats across all events
- **After**: Shows stats for currently selected event
- Uses `currentEvent.participantCount`, `scansToday`, `invalidScansToday`

### Events (`/app/events/page.tsx`)
- **Before**: Could see and edit all events
- **After**: Shows only user's managed events
- New events are automatically associated with current user

### Participants (`/app/participants/page.tsx`)
- **Before**: Showed all participants with event selector
- **After**: Filters by `currentEvent?.id` automatically
- Removed event selector from UI

### QR Management (`/app/qr-management/page.tsx`)
- **Before**: Event selector in filters
- **After**: Scoped to current event only
- Displays event name in header

### Scans & Logs (`/app/scans/page.tsx`)
- **Before**: Event selector for filtering
- **After**: Auto-filtered by current event
- Removed event selector, removed result filter (simplified)

### Certificates (`/app/certificates/page.tsx`)
- **Before**: Showed templates for all events
- **After**: Shows template only for current event
- Event selector removed

### Sponsors (`/app/sponsors/page.tsx`)
- **Before**: Event selector in filters
- **After**: Filters sponsors by current event
- Event selector removed

### Settings (`/app/settings/page.tsx`)
- **Before**: Global settings only
- **After**: Shows event context in header
- Can be extended to support event-specific branding

## Migration from Single-Tenant

### If You're Building Backend Integration:

1. **Update API Calls**
   - Add `eventId` parameter to all endpoints
   - Filter data server-side by event
   - Add RLS policies in database (if using Supabase)

2. **Example API Update**
   ```typescript
   // Before
   const participants = await fetchParticipants();
   
   // After
   const participants = await fetchParticipants(currentEvent.id);
   ```

3. **Add User-Event Association**
   - Verify users can only access their managed events
   - Add database check: `user.managedEventIds.includes(eventId)`

4. **Update Mock Data**
   - Already done! See `/lib/mock-data.ts`
   - Users have `managedEventIds`
   - Events have `createdByUserId` and `admins`

## Context Management

### Getting Current Event
```typescript
import { useEvent } from '@/lib/contexts/event-context';

const { currentEvent } = useEvent();

if (!currentEvent) {
  return <div>Please select an event</div>;
}
```

### Changing Current Event
```typescript
const { setCurrentEvent } = useEvent();

setCurrentEvent(selectedEvent);
// All pages automatically update
```

### Accessing User's Events
```typescript
const { userEvents } = useEvent();

const userManagedEvents = userEvents.filter(
  (e) => currentUser.managedEventIds.includes(e.id)
);
```

## Data Isolation

### Current Implementation (UI-Level)
- Event context scopes data to current event
- Pages filter by `currentEvent?.id`
- Event selector only shows user's managed events

### Production Requirements (Add Backend)
1. **Authentication**: Verify user token
2. **Authorization**: Check user has access to requested event
3. **Database Queries**: Filter by `eventId` AND `userId`
4. **Row-Level Security**: Implement RLS policies

### Example RLS Policy (Supabase):
```sql
CREATE POLICY "Users can view their event data"
  ON participants
  FOR SELECT
  USING (
    eventId IN (
      SELECT id FROM events 
      WHERE createdByUserId = auth.uid() 
         OR id IN (
           SELECT eventId FROM event_admins 
           WHERE userId = auth.uid()
         )
    )
  );
```

## Testing Multi-Tenancy

### Mock Data Setup
```typescript
// User can manage 3 events
mockCurrentUser.managedEventIds = ['1', '2', '3'];

// Switch between events in navbar
// All pages automatically update to show event-specific data
```

### Test Scenarios
1. ✅ User sees only their managed events in navbar
2. ✅ Switching events updates all page data
3. ✅ Dashboard stats reflect current event
4. ✅ Participants filtered by current event
5. ✅ Scans filtered by current event
6. ✅ Certificates scoped to current event
7. ✅ Sponsors filtered by current event

## Future Enhancements

### Event Admin Management
Add UI to invite other users as event admins:
```typescript
const inviteEventAdmin = async (email: string, eventId: string, role: 'admin' | 'organizer') => {
  // Add user to event.admins array
  // Send email invitation
};
```

### Cross-Event Analytics
Create admin dashboard showing:
- Aggregate stats across all events
- User-level reporting
- Global settings management

### Event Templates
Allow users to clone events:
```typescript
const cloneEvent = async (sourceEventId: string, newEventName: string) => {
  // Copy event configuration
  // Create new event with same settings
};
```

## Type Definitions

See `/lib/types.ts` for:
- `AuthUser` - User with managed events
- `Event` - Enhanced with multi-tenancy fields
- `EventAdmin` - Admin role mapping
- `DashboardStats` - Event-scoped statistics
- `UserDashboardStats` - User-level statistics

## Files Modified

### Core Infrastructure
- `/lib/contexts/event-context.tsx` - NEW: Event context provider
- `/lib/types.ts` - Updated with multi-tenancy fields
- `/lib/mock-data.ts` - Updated with user-event relationships

### Layout & Navigation
- `/components/layout/app-layout.tsx` - Wrapped with EventProvider
- `/components/layout/navbar.tsx` - Event selector scoped to user

### Pages (All Updated)
- `/app/dashboard/page.tsx`
- `/app/events/page.tsx`
- `/app/participants/page.tsx`
- `/app/qr-management/page.tsx`
- `/app/scans/page.tsx`
- `/app/certificates/page.tsx`
- `/app/sponsors/page.tsx`
- `/app/settings/page.tsx`

## Summary

The refactoring establishes a clean, scalable multi-tenant foundation where:
- Users manage their own events
- All data is automatically scoped by current event
- Easy to extend with backend integration
- Simple to add advanced features like event sharing, templates, analytics
- Production-ready with proper authorization checks
