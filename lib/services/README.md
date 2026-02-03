# API Services Layer

This directory contains the centralized API services layer for the HackQR Admin Portal.

## Overview

The API services layer uses **Axios** for all HTTP requests with the following features:

- **Centralized Configuration**: Single axios instance with shared settings
- **Request Interceptors**: Add authentication tokens and logging
- **Response Interceptors**: Global error handling and retry logic
- **Error Handling**: Custom `ApiError` class for consistent error management
- **Type Safety**: Full TypeScript support with generics

## File Structure

- `api.ts` - Main API services file with all service methods
- `README.md` - This documentation file

## Services

### Auth Service
```typescript
authService.login(email, password)
authService.logout()
authService.getCurrentUser()
```

### Events Service
```typescript
eventsService.getAll()
eventsService.getById(id)
eventsService.create(event)
eventsService.update(id, event)
eventsService.delete(id)
```

### Participants Service
```typescript
participantsService.getByEvent(eventId)
participantsService.getAll()
participantsService.getById(id)
participantsService.upload(eventId, csvFile)
participantsService.toggleQR(id)
participantsService.reissueQR(id)
```

### QR Service
```typescript
qrService.getQRCode(participantId)
qrService.downloadQR(participantId)
```

### Scans Service
```typescript
scansService.getAll()
scansService.getByEvent(eventId)
scansService.getScanStats(eventId?)
scansService.getParticipantStats()
scansService.export(eventId?)
```

### Dashboard Service
```typescript
dashboardService.getStats()
dashboardService.getRecentActivity()
```

### Certificates Service
```typescript
certificatesService.getByEvent(eventId)
certificatesService.generate(eventId, data)
```

### Sponsors Service
```typescript
sponsorsService.getByEvent(eventId)
sponsorsService.getAnalytics(sponsorId)
sponsorsService.getLeads(sponsorId)
```

## Configuration

### Environment Variables

Set `NEXT_PUBLIC_API_URL` in your `.env.local` file:

```env
NEXT_PUBLIC_API_URL=http://localhost:3001/api
```

If not set, defaults to `/api` for same-origin requests.

### Custom Axios Instance

For advanced use cases, you can access the axios instance directly:

```typescript
import { axiosInstance } from '@/lib/services/api';

// Custom request
const data = await axiosInstance.get('/custom-endpoint');
```

## Error Handling

All service methods throw `ApiError` on failure:

```typescript
import { ApiError } from '@/lib/services/api';

try {
  const user = await authService.getCurrentUser();
} catch (error) {
  if (error instanceof ApiError) {
    console.error(`[${error.statusCode}] ${error.message}`);
    // Handle error based on status code
    if (error.statusCode === 401) {
      // Redirect to login
    }
  }
}
```

## Authentication

To enable authentication, update the request interceptor in `api.ts`:

```typescript
axiosInstance.interceptors.request.use(
  (config) => {
    const token = localStorage.getItem('authToken');
    if (token) {
      config.headers.Authorization = `Bearer ${token}`;
    }
    return config;
  },
  (error) => Promise.reject(error)
);
```

And store the token after login:

```typescript
const user = await authService.login(email, password);
// Store token (returned from API)
localStorage.setItem('authToken', user.token);
```

## Error Handling on 401

Update the response interceptor to handle unauthorized requests:

```typescript
axiosInstance.interceptors.response.use(
  (response) => response,
  (error: AxiosError) => {
    if (error.response?.status === 401) {
      // Clear auth
      localStorage.removeItem('authToken');
      // Redirect to login
      window.location.href = '/login';
    }
    return Promise.reject(error);
  }
);
```

## Timeout Configuration

Default timeout is 10 seconds. Adjust in `api.ts`:

```typescript
const axiosInstance = axios.create({
  baseURL: API_BASE,
  timeout: 15000, // 15 seconds
  headers: {
    'Content-Type': 'application/json',
  },
});
```

## File Upload

File uploads are handled with `FormData`:

```typescript
const file = new File(['content'], 'data.csv');
const result = await participantsService.upload(eventId, file);
console.log(`Uploaded ${result.count} participants`);
```

## Blob Response Handling

For file downloads (PDFs, CSVs, images), use blob response type:

```typescript
const blob = await scansService.export(eventId);
// Create download link
const url = URL.createObjectURL(blob);
const a = document.createElement('a');
a.href = url;
a.download = 'scans.csv';
a.click();
```

## TODO Checklist

- [ ] Implement token storage in localStorage or secure cookie
- [ ] Set up request interceptor for `Authorization` header
- [ ] Implement 401 handling for redirect to login
- [ ] Add request/response logging in development
- [ ] Add retry logic for failed requests
- [ ] Implement request cancellation for cleanup
- [ ] Add request timeout customization per endpoint
- [ ] Add request rate limiting
- [ ] Add offline support with service worker
- [ ] Add request deduplication

## API Endpoints Reference

Backend endpoints that this layer expects:

### Authentication
- `POST /auth/login` - Login user
- `POST /auth/logout` - Logout user
- `GET /auth/me` - Get current user

### Events
- `GET /events` - List all events
- `GET /events/:id` - Get event by ID
- `POST /events` - Create new event
- `PATCH /events/:id` - Update event
- `DELETE /events/:id` - Delete event

### Participants
- `GET /events/:eventId/participants` - Get participants for event
- `GET /participants` - Get all participants
- `GET /participants/:id` - Get participant by ID
- `POST /events/:eventId/participants/upload` - Upload CSV
- `PATCH /participants/:id/toggle-qr` - Toggle QR status
- `PATCH /participants/:id/reissue-qr` - Reissue QR code

### QR Codes
- `GET /qr/:participantId` - Get QR code data
- `GET /qr/:participantId/download` - Download QR code image

### Scans
- `GET /scans` - Get all scans
- `GET /events/:eventId/scans` - Get scans for event
- `GET /scans/stats` - Get scan statistics
- `GET /scans/participant-stats` - Get participant statistics
- `GET /scans/export` - Export scans as CSV

### Dashboard
- `GET /dashboard/stats` - Get dashboard statistics
- `GET /dashboard/recent-activity` - Get recent activity

### Certificates
- `GET /events/:eventId/certificates` - Get certificates for event
- `POST /events/:eventId/certificates/generate` - Generate certificates

### Sponsors
- `GET /events/:eventId/sponsors` - Get sponsors for event
- `GET /sponsors/:id/analytics` - Get sponsor analytics
- `GET /sponsors/:id/leads` - Get sponsor leads
