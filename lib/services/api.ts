import axios, { AxiosInstance, AxiosError } from 'axios';
import {
  Event,
  Participant,
  Scan,
  DashboardStats,
  ScanDataPoint,
  ParticipantDataPoint,
  Certificate,
  AuthUser,
} from '@/lib/types';

// Axios instance configuration
const API_BASE = process.env.NEXT_PUBLIC_API_URL || '/api';

const axiosInstance: AxiosInstance = axios.create({
  baseURL: API_BASE,
  timeout: 10000,
  headers: {
    'Content-Type': 'application/json',
  },
});

// Request interceptor - add auth token to all requests
axiosInstance.interceptors.request.use(
  (config) => {
    // TODO: Add token from localStorage or auth context
    // const token = localStorage.getItem('authToken');
    // if (token) {
    //   config.headers.Authorization = `Bearer ${token}`;
    // }
    return config;
  },
  (error) => Promise.reject(error)
);

// Response interceptor - handle errors globally
axiosInstance.interceptors.response.use(
  (response) => response,
  (error: AxiosError) => {
    // TODO: Handle specific error codes
    // if (error.response?.status === 401) {
    //   // Redirect to login
    // }
    console.error('[API Error]', error.message);
    return Promise.reject(error);
  }
);

// Custom API error class
export class ApiError extends Error {
  constructor(
    public statusCode: number | undefined,
    message: string,
    public originalError?: AxiosError
  ) {
    super(message);
    this.name = 'ApiError';
  }
}

// Auth Services
export const authService = {
  login: async (email: string, password: string): Promise<AuthUser> => {
    try {
      const response = await axiosInstance.post<AuthUser>('/auth/login', {
        email,
        password,
      });
      // TODO: Store token in localStorage or cookie
      // localStorage.setItem('authToken', response.data.token);
      return response.data;
    } catch (error) {
      if (axios.isAxiosError(error)) {
        throw new ApiError(
          error.response?.status,
          error.response?.data?.message || 'Login failed',
          error
        );
      }
      throw error;
    }
  },

  logout: async (): Promise<void> => {
    try {
      await axiosInstance.post('/auth/logout');
      // TODO: Clear stored token
      // localStorage.removeItem('authToken');
    } catch (error) {
      if (axios.isAxiosError(error)) {
        throw new ApiError(
          error.response?.status,
          error.response?.data?.message || 'Logout failed',
          error
        );
      }
      throw error;
    }
  },

  getCurrentUser: async (): Promise<AuthUser> => {
    try {
      const response = await axiosInstance.get<AuthUser>('/auth/me');
      return response.data;
    } catch (error) {
      if (axios.isAxiosError(error)) {
        throw new ApiError(
          error.response?.status,
          error.response?.data?.message || 'Failed to fetch user',
          error
        );
      }
      throw error;
    }
  },
};

// Events Services
export const eventsService = {
  getAll: async (): Promise<Event[]> => {
    try {
      const response = await axiosInstance.get<Event[]>('/events');
      return response.data;
    } catch (error) {
      if (axios.isAxiosError(error)) {
        throw new ApiError(
          error.response?.status,
          'Failed to fetch events',
          error
        );
      }
      throw error;
    }
  },

  getById: async (id: string): Promise<Event> => {
    try {
      const response = await axiosInstance.get<Event>(`/events/${id}`);
      return response.data;
    } catch (error) {
      if (axios.isAxiosError(error)) {
        throw new ApiError(
          error.response?.status,
          `Failed to fetch event ${id}`,
          error
        );
      }
      throw error;
    }
  },

  create: async (
    event: Omit<Event, 'id' | 'createdAt' | 'createdByUserId' | 'admins' | 'participantCount' | 'scansToday' | 'invalidScansToday'>
  ): Promise<Event> => {
    try {
      const response = await axiosInstance.post<Event>('/events', event);
      return response.data;
    } catch (error) {
      if (axios.isAxiosError(error)) {
        throw new ApiError(
          error.response?.status,
          'Failed to create event',
          error
        );
      }
      throw error;
    }
  },

  update: async (id: string, event: Partial<Event>): Promise<Event> => {
    try {
      const response = await axiosInstance.patch<Event>(`/events/${id}`, event);
      return response.data;
    } catch (error) {
      if (axios.isAxiosError(error)) {
        throw new ApiError(
          error.response?.status,
          'Failed to update event',
          error
        );
      }
      throw error;
    }
  },

  delete: async (id: string): Promise<void> => {
    try {
      await axiosInstance.delete(`/events/${id}`);
    } catch (error) {
      if (axios.isAxiosError(error)) {
        throw new ApiError(
          error.response?.status,
          'Failed to delete event',
          error
        );
      }
      throw error;
    }
  },
};

// Participants Services
export const participantsService = {
  getByEvent: async (eventId: string): Promise<Participant[]> => {
    try {
      const response = await axiosInstance.get<Participant[]>(
        `/events/${eventId}/participants`
      );
      return response.data;
    } catch (error) {
      if (axios.isAxiosError(error)) {
        throw new ApiError(
          error.response?.status,
          'Failed to fetch participants',
          error
        );
      }
      throw error;
    }
  },

  getAll: async (): Promise<Participant[]> => {
    try {
      const response = await axiosInstance.get<Participant[]>('/participants');
      return response.data;
    } catch (error) {
      if (axios.isAxiosError(error)) {
        throw new ApiError(
          error.response?.status,
          'Failed to fetch all participants',
          error
        );
      }
      throw error;
    }
  },

  getById: async (id: string): Promise<Participant> => {
    try {
      const response = await axiosInstance.get<Participant>(
        `/participants/${id}`
      );
      return response.data;
    } catch (error) {
      if (axios.isAxiosError(error)) {
        throw new ApiError(
          error.response?.status,
          `Failed to fetch participant ${id}`,
          error
        );
      }
      throw error;
    }
  },

  upload: async (
    eventId: string,
    csvFile: File
  ): Promise<{ count: number }> => {
    try {
      const formData = new FormData();
      formData.append('file', csvFile);

      const response = await axiosInstance.post<{ count: number }>(
        `/events/${eventId}/participants/upload`,
        formData,
        {
          headers: {
            'Content-Type': 'multipart/form-data',
          },
        }
      );
      return response.data;
    } catch (error) {
      if (axios.isAxiosError(error)) {
        throw new ApiError(
          error.response?.status,
          'Failed to upload participants',
          error
        );
      }
      throw error;
    }
  },

  toggleQR: async (id: string): Promise<Participant> => {
    try {
      const response = await axiosInstance.patch<Participant>(
        `/participants/${id}/toggle-qr`
      );
      return response.data;
    } catch (error) {
      if (axios.isAxiosError(error)) {
        throw new ApiError(
          error.response?.status,
          'Failed to toggle QR',
          error
        );
      }
      throw error;
    }
  },

  reissueQR: async (id: string): Promise<Participant> => {
    try {
      const response = await axiosInstance.patch<Participant>(
        `/participants/${id}/reissue-qr`
      );
      return response.data;
    } catch (error) {
      if (axios.isAxiosError(error)) {
        throw new ApiError(
          error.response?.status,
          'Failed to reissue QR',
          error
        );
      }
      throw error;
    }
  },
};

// QR Management Services
export const qrService = {
  getQRCode: async (participantId: string): Promise<{ qrCode: string }> => {
    try {
      const response = await axiosInstance.get<{ qrCode: string }>(
        `/qr/${participantId}`
      );
      return response.data;
    } catch (error) {
      if (axios.isAxiosError(error)) {
        throw new ApiError(
          error.response?.status,
          'Failed to fetch QR code',
          error
        );
      }
      throw error;
    }
  },

  downloadQR: async (participantId: string): Promise<Blob> => {
    try {
      const response = await axiosInstance.get(`/qr/${participantId}/download`, {
        responseType: 'blob',
      });
      return response.data as Blob;
    } catch (error) {
      if (axios.isAxiosError(error)) {
        throw new ApiError(
          error.response?.status,
          'Failed to download QR code',
          error
        );
      }
      throw error;
    }
  },
};

// Scan Services
export const scansService = {
  getAll: async (): Promise<Scan[]> => {
    try {
      const response = await axiosInstance.get<Scan[]>('/scans');
      return response.data;
    } catch (error) {
      if (axios.isAxiosError(error)) {
        throw new ApiError(
          error.response?.status,
          'Failed to fetch scans',
          error
        );
      }
      throw error;
    }
  },

  getByEvent: async (eventId: string): Promise<Scan[]> => {
    try {
      const response = await axiosInstance.get<Scan[]>(
        `/events/${eventId}/scans`
      );
      return response.data;
    } catch (error) {
      if (axios.isAxiosError(error)) {
        throw new ApiError(
          error.response?.status,
          'Failed to fetch event scans',
          error
        );
      }
      throw error;
    }
  },

  getScanStats: async (eventId?: string): Promise<ScanDataPoint[]> => {
    try {
      const params = eventId ? { eventId } : {};
      const response = await axiosInstance.get<ScanDataPoint[]>(
        '/scans/stats',
        { params }
      );
      return response.data;
    } catch (error) {
      if (axios.isAxiosError(error)) {
        throw new ApiError(
          error.response?.status,
          'Failed to fetch scan stats',
          error
        );
      }
      throw error;
    }
  },

  getParticipantStats: async (): Promise<ParticipantDataPoint[]> => {
    try {
      const response = await axiosInstance.get<ParticipantDataPoint[]>(
        '/scans/participant-stats'
      );
      return response.data;
    } catch (error) {
      if (axios.isAxiosError(error)) {
        throw new ApiError(
          error.response?.status,
          'Failed to fetch participant stats',
          error
        );
      }
      throw error;
    }
  },

  export: async (eventId?: string): Promise<Blob> => {
    try {
      const params = eventId ? { eventId } : {};
      const response = await axiosInstance.get('/scans/export', {
        params,
        responseType: 'blob',
      });
      return response.data as Blob;
    } catch (error) {
      if (axios.isAxiosError(error)) {
        throw new ApiError(
          error.response?.status,
          'Failed to export scans',
          error
        );
      }
      throw error;
    }
  },
};

// Dashboard Services
export const dashboardService = {
  getStats: async (): Promise<DashboardStats> => {
    try {
      const response = await axiosInstance.get<DashboardStats>(
        '/dashboard/stats'
      );
      return response.data;
    } catch (error) {
      if (axios.isAxiosError(error)) {
        throw new ApiError(
          error.response?.status,
          'Failed to fetch dashboard stats',
          error
        );
      }
      throw error;
    }
  },

  getRecentActivity: async (): Promise<Scan[]> => {
    try {
      const response = await axiosInstance.get<Scan[]>(
        '/dashboard/recent-activity'
      );
      return response.data;
    } catch (error) {
      if (axios.isAxiosError(error)) {
        throw new ApiError(
          error.response?.status,
          'Failed to fetch recent activity',
          error
        );
      }
      throw error;
    }
  },
};

// Certificates Services
export const certificatesService = {
  getByEvent: async (eventId: string): Promise<Certificate[]> => {
    try {
      const response = await axiosInstance.get<Certificate[]>(
        `/events/${eventId}/certificates`
      );
      return response.data;
    } catch (error) {
      if (axios.isAxiosError(error)) {
        throw new ApiError(
          error.response?.status,
          'Failed to fetch certificates',
          error
        );
      }
      throw error;
    }
  },

  generate: async (
    eventId: string,
    data: {
      organizerName: string;
      signatureUrl?: string;
    }
  ): Promise<{ status: string; count: number }> => {
    try {
      const response = await axiosInstance.post<{
        status: string;
        count: number;
      }>(`/events/${eventId}/certificates/generate`, data);
      return response.data;
    } catch (error) {
      if (axios.isAxiosError(error)) {
        throw new ApiError(
          error.response?.status,
          'Failed to generate certificates',
          error
        );
      }
      throw error;
    }
  },
};

// Sponsors Services
export const sponsorsService = {
  getByEvent: async (eventId: string): Promise<any[]> => {
    try {
      const response = await axiosInstance.get<any[]>(
        `/events/${eventId}/sponsors`
      );
      return response.data;
    } catch (error) {
      if (axios.isAxiosError(error)) {
        throw new ApiError(
          error.response?.status,
          'Failed to fetch sponsors',
          error
        );
      }
      throw error;
    }
  },

  getAnalytics: async (sponsorId: string): Promise<any> => {
    try {
      const response = await axiosInstance.get<any>(
        `/sponsors/${sponsorId}/analytics`
      );
      return response.data;
    } catch (error) {
      if (axios.isAxiosError(error)) {
        throw new ApiError(
          error.response?.status,
          'Failed to fetch sponsor analytics',
          error
        );
      }
      throw error;
    }
  },

  getLeads: async (sponsorId: string): Promise<any[]> => {
    try {
      const response = await axiosInstance.get<any[]>(
        `/sponsors/${sponsorId}/leads`
      );
      return response.data;
    } catch (error) {
      if (axios.isAxiosError(error)) {
        throw new ApiError(
          error.response?.status,
          'Failed to fetch sponsor leads',
          error
        );
      }
      throw error;
    }
  },
};

// Export axios instance for custom requests if needed
export { axiosInstance };
