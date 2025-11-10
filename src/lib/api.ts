const API_BASE_URL = process.env.NEXT_PUBLIC_API_URL || 'http://localhost:5000/api';

class ApiClient {
  private baseURL: string;
  private token: string | null = null;
  private isClient: boolean = false;

  constructor(baseURL: string) {
    this.baseURL = baseURL;
    // Initialize token only on client side to avoid hydration mismatch
    if (typeof window !== 'undefined') {
      this.isClient = true;
      try {
        this.token = localStorage.getItem('token');
      } catch (error) {
        // Handle cases where localStorage is not available
        console.warn('localStorage not available:', error);
        this.token = null;
      }
    }
  }

  setToken(token: string) {
    this.token = token;
    if (this.isClient) {
      try {
        localStorage.setItem('token', token);
      } catch (error) {
        console.warn('Failed to save token to localStorage:', error);
      }
    }
  }

  clearToken() {
    this.token = null;
    if (this.isClient) {
      try {
        localStorage.removeItem('token');
      } catch (error) {
        console.warn('Failed to remove token from localStorage:', error);
      }
    }
  }

  private async request<T>(
    endpoint: string,
    options: RequestInit = {}
  ): Promise<T> {
    const url = `${this.baseURL}${endpoint}`;
    
    const config: RequestInit = {
      headers: {
        'Content-Type': 'application/json',
        ...(this.token && { Authorization: `Bearer ${this.token}` }),
        ...options.headers,
      },
      ...options,
    };

    try {
      const response = await fetch(url, config);
      
      if (!response.ok) {
        const errorData = await response.json().catch(() => ({}));
        throw new Error(errorData.message || `HTTP error! status: ${response.status}`);
      }

      return await response.json();
    } catch (error) {
      console.error('API request failed:', error);
      throw error;
    }
  }

  // Authentication methods
  async register(userData: {
    email: string;
    password: string;
    firstName: string;
    lastName: string;
    phone?: string;
    role: 'artist' | 'organizer' | 'user';
  }) {
    return this.request('/auth/register', {
      method: 'POST',
      body: JSON.stringify(userData),
    });
  }

  async verifyOTP(email: string, otp: string) {
    return this.request('/auth/verify-otp', {
      method: 'POST',
      body: JSON.stringify({ email, otp }),
    });
  }

  async login(email: string, password: string) {
    const response = await this.request<{
      token: string;
      user: User;
    }>('/auth/login', {
      method: 'POST',
      body: JSON.stringify({ email, password }),
    });

    if (response.token) {
      this.setToken(response.token);
    }

    return response;
  }

  async logout() {
    const response = await this.request('/auth/logout', {
      method: 'POST',
    });
    this.clearToken();
    return response;
  }

  async getCurrentUser() {
    return this.request<User>('/auth/me');
  }

  // Artists methods
  async getArtists(params?: {
    page?: number;
    limit?: number;
    specialty?: string;
    location?: string;
    minPrice?: number;
    maxPrice?: number;
    rating?: number;
    search?: string;
  }) {
    const searchParams = new URLSearchParams();
    if (params) {
      Object.entries(params).forEach(([key, value]) => {
        if (value !== undefined && value !== null) {
          searchParams.append(key, value.toString());
        }
      });
    }
    
    const queryString = searchParams.toString();
    return this.request(`/artists${queryString ? `?${queryString}` : ''}`);
  }

  async getArtist(id: number) {
    return this.request(`/artists/${id}`);
  }

  async createArtist(artistData: Partial<Artist>) {
    return this.request('/artists', {
      method: 'POST',
      body: JSON.stringify(artistData),
    });
  }

  async updateArtist(id: number, artistData: Partial<Artist>) {
    return this.request(`/artists/${id}`, {
      method: 'PUT',
      body: JSON.stringify(artistData),
    });
  }

  async deleteArtist(id: number) {
    return this.request(`/artists/${id}`, {
      method: 'DELETE',
    });
  }

  async getFeaturedArtists() {
    return this.request('/artists/featured/list');
  }

  // Events methods
  async getEvents(params?: {
    page?: number;
    limit?: number;
    category?: string;
    location?: string;
    minPrice?: number;
    maxPrice?: number;
    dateFrom?: string;
    dateTo?: string;
    status?: string;
    search?: string;
  }) {
    const searchParams = new URLSearchParams();
    if (params) {
      Object.entries(params).forEach(([key, value]) => {
        if (value !== undefined && value !== null) {
          searchParams.append(key, value.toString());
        }
      });
    }
    
    const queryString = searchParams.toString();
    return this.request(`/events${queryString ? `?${queryString}` : ''}`);
  }

  async getEvent(id: number) {
    return this.request(`/events/${id}`);
  }

  async createEvent(eventData: Partial<Event>) {
    return this.request('/events', {
      method: 'POST',
      body: JSON.stringify(eventData),
    });
  }

  async updateEvent(id: number, eventData: Partial<Event>) {
    return this.request(`/events/${id}`, {
      method: 'PUT',
      body: JSON.stringify(eventData),
    });
  }

  async deleteEvent(id: number) {
    return this.request(`/events/${id}`, {
      method: 'DELETE',
    });
  }

  async registerForEvent(id: number) {
    return this.request(`/events/${id}/register`, {
      method: 'POST',
    });
  }

  async getUpcomingEvents() {
    return this.request('/events/upcoming/list');
  }

  async getEventsByCategory(category: string, limit?: number) {
    const searchParams = new URLSearchParams();
    if (limit) {
      searchParams.append('limit', limit.toString());
    }
    
    const queryString = searchParams.toString();
    return this.request(`/events/category/${category}${queryString ? `?${queryString}` : ''}`);
  }

  // Users methods
  async getUserProfile() {
    return this.request('/users/profile');
  }

  async updateUserProfile(profileData: Partial<User>) {
    return this.request('/users/profile', {
      method: 'PUT',
      body: JSON.stringify(profileData),
    });
  }

  async getUserDashboard() {
    return this.request('/users/dashboard');
  }

  async changePassword(currentPassword: string, newPassword: string) {
    return this.request('/users/change-password', {
      method: 'PUT',
      body: JSON.stringify({ currentPassword, newPassword }),
    });
  }

  async deleteAccount(password: string) {
    return this.request('/users/account', {
      method: 'DELETE',
      body: JSON.stringify({ password }),
    });
  }

  // Health check
  async healthCheck() {
    return this.request('/health');
  }
}

// Create and export a singleton instance
export const apiClient = new ApiClient(API_BASE_URL);

// Export types for better TypeScript support
export interface User {
  email: string;
  firstName: string;
  lastName: string;
  role: 'artist' | 'organizer' | 'viewer' | 'user';
  phone?: string;
  isVerified: boolean;
  createdAt: string;
}

export interface Artist {
  id: number;
  userId: string;
  name: string;
  specialty: string;
  bio: string;
  location: string;
  priceRange: { min: number; max: number };
  rating: number;
  reviewCount: number;
  portfolio: Array<{ type: string; url: string; title: string }>;
  availability: string[];
  languages: string[];
  instruments: string[];
  experience: string;
  isVerified: boolean;
  createdAt: string;
  updatedAt: string;
}

export interface Event {
  id: number;
  organizerId: string;
  title: string;
  description: string;
  date: string;
  location: string;
  address: string;
  maxAttendees: number;
  currentAttendees: number;
  price: number;
  category: string;
  status: string;
  featuredArtists: number[];
  tags: string[];
  images: string[];
  requirements: string[];
  isVerified: boolean;
  createdAt: string;
  updatedAt: string;
}

export interface ApiResponse<T> {
  data?: T;
  message?: string;
  pagination?: {
    currentPage: number;
    totalPages: number;
    totalItems: number;
    hasNext: boolean;
    hasPrev: boolean;
  };
}

export default apiClient;

