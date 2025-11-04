/**
 * Campus Rental Finder - API Service
 * 
 * 👻 Architected by Freddy (Ghost) Mbithi
 * 🔌 Connecting React frontend to Django backend
 * 🔐 JWT-powered authentication & RESTful API calls
 * 
 * @author Fredrick "Freddy" Mbithi
 * @github https://github.com/FredrickMbithi/campus-rental-finder
 * @description Handles all backend API calls with TypeScript type safety
 */

const BASE_URL = import.meta.env.VITE_API_URL || 'http://127.0.0.1:8000/api';

// Types
export interface LoginCredentials {
  username: string;
  password: string;
}

export interface RegisterData {
  username: string;
  email: string;
  password: string;
  password_confirm: string;
  role: 'tenant' | 'landlord';
  first_name: string;
  last_name: string;
  phone?: string;
}

export interface ReviewData {
  rating: number;
  comment: string;
}

export interface PropertyFilters {
  search?: string;
  property_type?: string;
  min_price?: number;
  max_price?: number;
  max_distance?: number;
  amenities?: string[];
}

// Helper function to get auth token
const getAuthToken = (): string | null => {
  return localStorage.getItem('access_token');
};

// Helper function to build headers
const getHeaders = (includeAuth = false): HeadersInit => {
  const headers: HeadersInit = {
    'Content-Type': 'application/json',
  };
  
  if (includeAuth) {
    const token = getAuthToken();
    if (token) {
      headers['Authorization'] = `Bearer ${token}`;
    }
  }
  
  return headers;
};

// API Service
export const api = {
  // ============================================
  // Authentication
  // ============================================
  
  /**
   * Login user and receive JWT tokens
   */
  login: async (credentials: LoginCredentials) => {
    const response = await fetch(`${BASE_URL}/auth/login/`, {
      method: 'POST',
      headers: getHeaders(),
      body: JSON.stringify(credentials),
    });
    
    if (!response.ok) {
      const error = await response.json();
      throw new Error(error.detail || 'Login failed');
    }
    
    const data = await response.json();
    
    // Store tokens
    if (data.access) {
      localStorage.setItem('access_token', data.access);
    }
    if (data.refresh) {
      localStorage.setItem('refresh_token', data.refresh);
    }
    
    return data;
  },
  
  /**
   * Register new user
   */
  register: async (userData: RegisterData) => {
    const response = await fetch(`${BASE_URL}/users/`, {
      method: 'POST',
      headers: getHeaders(),
      body: JSON.stringify(userData),
    });
    
    if (!response.ok) {
      const error = await response.json();
      throw new Error(error.detail || 'Registration failed');
    }
    
    return response.json();
  },
  
  /**
   * Refresh JWT token
   */
  refreshToken: async () => {
    const refreshToken = localStorage.getItem('refresh_token');
    
    if (!refreshToken) {
      throw new Error('No refresh token available');
    }
    
    const response = await fetch(`${BASE_URL}/auth/refresh/`, {
      method: 'POST',
      headers: getHeaders(),
      body: JSON.stringify({ refresh: refreshToken }),
    });
    
    if (!response.ok) {
      throw new Error('Token refresh failed');
    }
    
    const data = await response.json();
    
    if (data.access) {
      localStorage.setItem('access_token', data.access);
    }
    
    return data;
  },
  
  /**
   * Logout user
   */
  logout: () => {
    localStorage.removeItem('access_token');
    localStorage.removeItem('refresh_token');
    localStorage.removeItem('user');
  },
  
  // ============================================
  // Properties
  // ============================================
  
  /**
   * Get all properties with optional filters
   */
  getProperties: async (filters?: PropertyFilters) => {
    const params = new URLSearchParams();
    
    if (filters) {
      if (filters.search) params.append('search', filters.search);
      if (filters.property_type) params.append('property_type', filters.property_type);
      if (filters.min_price) params.append('min_price', filters.min_price.toString());
      if (filters.max_price) params.append('max_price', filters.max_price.toString());
      if (filters.max_distance) params.append('max_distance', filters.max_distance.toString());
      if (filters.amenities) {
        filters.amenities.forEach(amenity => params.append('amenities', amenity));
      }
    }
    
    const url = params.toString() 
      ? `${BASE_URL}/properties/?${params.toString()}`
      : `${BASE_URL}/properties/`;
    
    const response = await fetch(url, {
      headers: getHeaders(),
    });
    
    if (!response.ok) {
      throw new Error('Failed to fetch properties');
    }
    
    return response.json();
  },
  
  /**
   * Get single property by ID
   */
  getProperty: async (id: number) => {
    const response = await fetch(`${BASE_URL}/properties/${id}/`, {
      headers: getHeaders(),
    });
    
    if (!response.ok) {
      throw new Error('Failed to fetch property');
    }
    
    return response.json();
  },
  
  /**
   * Create new property (landlord only)
   */
  createProperty: async (propertyData: FormData) => {
    const token = getAuthToken();
    
    const response = await fetch(`${BASE_URL}/properties/`, {
      method: 'POST',
      headers: {
        'Authorization': `Bearer ${token}`,
      },
      body: propertyData, // FormData for file upload
    });
    
    if (!response.ok) {
      const error = await response.json();
      throw new Error(error.detail || 'Failed to create property');
    }
    
    return response.json();
  },
  
  /**
   * Update property (landlord only)
   */
  updateProperty: async (id: number, propertyData: FormData) => {
    const token = getAuthToken();
    
    const response = await fetch(`${BASE_URL}/properties/${id}/`, {
      method: 'PATCH',
      headers: {
        'Authorization': `Bearer ${token}`,
      },
      body: propertyData,
    });
    
    if (!response.ok) {
      const error = await response.json();
      throw new Error(error.detail || 'Failed to update property');
    }
    
    return response.json();
  },
  
  /**
   * Delete property (landlord only)
   */
  deleteProperty: async (id: number) => {
    const response = await fetch(`${BASE_URL}/properties/${id}/`, {
      method: 'DELETE',
      headers: getHeaders(true),
    });
    
    if (!response.ok) {
      throw new Error('Failed to delete property');
    }
    
    return true;
  },
  
  // ============================================
  // Reviews
  // ============================================
  
  /**
   * Add review to property (tenant only)
   */
  addReview: async (propertyId: number, reviewData: ReviewData) => {
    const response = await fetch(`${BASE_URL}/properties/${propertyId}/add_review/`, {
      method: 'POST',
      headers: getHeaders(true),
      body: JSON.stringify(reviewData),
    });
    
    if (!response.ok) {
      const error = await response.json();
      throw new Error(error.detail || 'Failed to add review');
    }
    
    return response.json();
  },
  
  /**
   * Get all reviews for a property
   */
  getPropertyReviews: async (propertyId: number) => {
    const response = await fetch(`${BASE_URL}/reviews/?property=${propertyId}`, {
      headers: getHeaders(),
    });
    
    if (!response.ok) {
      throw new Error('Failed to fetch reviews');
    }
    
    return response.json();
  },
  
  /**
   * Delete own review
   */
  deleteReview: async (reviewId: number) => {
    const response = await fetch(`${BASE_URL}/reviews/${reviewId}/`, {
      method: 'DELETE',
      headers: getHeaders(true),
    });
    
    if (!response.ok) {
      throw new Error('Failed to delete review');
    }
    
    return true;
  },
  
  // ============================================
  // Favorites
  // ============================================
  
  /**
   * Get user's favorite properties
   */
  getFavorites: async () => {
    const response = await fetch(`${BASE_URL}/favorites/`, {
      headers: getHeaders(true),
    });
    
    if (!response.ok) {
      throw new Error('Failed to fetch favorites');
    }
    
    return response.json();
  },
  
  /**
   * Add property to favorites
   */
  addFavorite: async (propertyId: number) => {
    const response = await fetch(`${BASE_URL}/favorites/`, {
      method: 'POST',
      headers: getHeaders(true),
      body: JSON.stringify({ property: propertyId }),
    });
    
    if (!response.ok) {
      const error = await response.json();
      throw new Error(error.detail || 'Failed to add favorite');
    }
    
    return response.json();
  },
  
  /**
   * Remove property from favorites
   */
  removeFavorite: async (favoriteId: number) => {
    const response = await fetch(`${BASE_URL}/favorites/${favoriteId}/`, {
      method: 'DELETE',
      headers: getHeaders(true),
    });
    
    if (!response.ok) {
      throw new Error('Failed to remove favorite');
    }
    
    return true;
  },
  
  /**
   * Toggle favorite status for a property
   */
  toggleFavorite: async (propertyId: number) => {
    const response = await fetch(`${BASE_URL}/favorites/toggle/`, {
      method: 'POST',
      headers: getHeaders(true),
      body: JSON.stringify({ property: propertyId }),
    });
    
    if (!response.ok) {
      const error = await response.json();
      throw new Error(error.detail || 'Failed to toggle favorite');
    }
    
    return response.json();
  },
  
  // ============================================
  // User Profile
  // ============================================
  
  /**
   * Get current user profile
   */
  getCurrentUser: async () => {
    const response = await fetch(`${BASE_URL}/users/me/`, {
      headers: getHeaders(true),
    });
    
    if (!response.ok) {
      throw new Error('Failed to fetch user profile');
    }
    
    return response.json();
  },
  
  /**
   * Update user profile
   */
  updateProfile: async (userData: Partial<RegisterData>) => {
    const response = await fetch(`${BASE_URL}/users/me/`, {
      method: 'PATCH',
      headers: getHeaders(true),
      body: JSON.stringify(userData),
    });
    
    if (!response.ok) {
      const error = await response.json();
      throw new Error(error.detail || 'Failed to update profile');
    }
    
    return response.json();
  },
};

export default api;
