// API Client for CityMate Backend
const API_BASE_URL = 'http://localhost:5000/api';

interface ApiResponse<T = any> {
  success: boolean;
  message: string;
  data?: T;
  error?: string;
}

interface Message {
  id: string;
  content: string;
  sender: 'user' | 'bot';
  timestamp: Date;
  metadata?: any;
}

interface ChatResponse {
  sessionId: string;
  userMessage: Message;
  botMessage: Message;
}

interface CityService {
  _id: string;
  name: string;
  description: string;
  category: string;
  department: string;
  contactInfo: {
    phone: string;
    email: string;
    website: string;
  };
  requirements: string[];
  fees: {
    amount: number;
    currency: string;
    description: string;
  };
  processingTime: string;
  status: 'active' | 'inactive';
}

interface WeatherData {
  location: string;
  temperature: number;
  humidity: number;
  windSpeed: number;
  description: string;
  icon: string;
  timestamp: Date;
}

interface AirQualityData {
  location: string;
  aqi: number;
  category: string;
  pollutants: {
    pm25: number;
    pm10: number;
    o3: number;
    no2: number;
    so2: number;
    co: number;
  };
  timestamp: Date;
}

class ApiClient {
  private baseURL: string;

  constructor(baseURL: string = API_BASE_URL) {
    this.baseURL = baseURL;
  }

  private async request<T>(
    endpoint: string,
    options: RequestInit = {}
  ): Promise<ApiResponse<T>> {
    const url = `${this.baseURL}${endpoint}`;
    
    const config: RequestInit = {
      headers: {
        'Content-Type': 'application/json',
        ...options.headers,
      },
      ...options,
    };

    // Add auth token if available
    const token = localStorage.getItem('token');
    if (token) {
      config.headers = {
        ...config.headers,
        Authorization: `Bearer ${token}`,
      };
    }

    try {
      const response = await fetch(url, config);
      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.message || 'API request failed');
      }

      return data;
    } catch (error) {
      console.error('API request failed:', error);
      throw error;
    }
  }

  // Health check
  async healthCheck(): Promise<ApiResponse> {
    return this.request('/health');
  }

  // Chat endpoints
  async sendMessage(content: string, sessionId?: string): Promise<ApiResponse<ChatResponse>> {
    return this.request('/chat/send', {
      method: 'POST',
      body: JSON.stringify({ content, sessionId }),
    });
  }

  async getExampleQuestions(): Promise<ApiResponse<{ questions: any[] }>> {
    return this.request('/chat/examples');
  }

  async getChatHistory(sessionId?: string): Promise<ApiResponse<any>> {
    const endpoint = sessionId ? `/chat/history/${sessionId}` : '/chat/history';
    return this.request(endpoint);
  }

  // City services endpoints
  async getCityServices(category?: string, search?: string): Promise<ApiResponse<{ services: CityService[] }>> {
    const params = new URLSearchParams();
    if (category) params.append('category', category);
    if (search) params.append('search', search);
    
    const endpoint = params.toString() ? `?${params.toString()}` : '';
    return this.request(`/city-services${endpoint}`);
  }

  async getCityService(id: string): Promise<ApiResponse<{ service: CityService }>> {
    return this.request(`/city-services/${id}`);
  }

  async getCityServicesByCategory(category: string): Promise<ApiResponse<{ services: CityService[] }>> {
    return this.request(`/city-services/category/${category}`);
  }

  async searchCityServices(query: string): Promise<ApiResponse<{ services: CityService[] }>> {
    return this.request(`/city-services/search/${query}`);
  }

  // Weather endpoints
  async getWeather(city: string): Promise<ApiResponse<{ weather: WeatherData }>> {
    return this.request(`/weather/${city}`);
  }

  async getAirQuality(city: string): Promise<ApiResponse<{ airQuality: AirQualityData }>> {
    return this.request(`/weather/${city}/air-quality`);
  }

  async getWeatherAndAirQuality(city: string): Promise<ApiResponse<{ weather: WeatherData; airQuality: AirQualityData }>> {
    return this.request(`/weather/${city}/complete`);
  }

  // Authentication endpoints
  async register(userData: {
    email: string;
    password: string;
    firstName: string;
    lastName: string;
    phone?: string;
    address?: any;
  }): Promise<ApiResponse<{ user: any; token: string }>> {
    const response = await this.request('/auth/register', {
      method: 'POST',
      body: JSON.stringify(userData),
    });

    if (response.success && response.data?.token) {
      localStorage.setItem('token', response.data.token);
    }

    return response;
  }

  async login(credentials: { email: string; password: string }): Promise<ApiResponse<{ user: any; token: string }>> {
    const response = await this.request('/auth/login', {
      method: 'POST',
      body: JSON.stringify(credentials),
    });

    if (response.success && response.data?.token) {
      localStorage.setItem('token', response.data.token);
    }

    return response;
  }

  async logout(): Promise<void> {
    localStorage.removeItem('token');
  }

  async getProfile(): Promise<ApiResponse<{ user: any }>> {
    return this.request('/auth/profile');
  }

  async updateProfile(profileData: any): Promise<ApiResponse<{ user: any }>> {
    return this.request('/auth/profile', {
      method: 'PUT',
      body: JSON.stringify(profileData),
    });
  }

  // User endpoints
  async getUserDashboard(): Promise<ApiResponse<any>> {
    return this.request('/user/dashboard');
  }

  // Utility methods
  isAuthenticated(): boolean {
    return !!localStorage.getItem('token');
  }

  getToken(): string | null {
    return localStorage.getItem('token');
  }
}

// Create and export a singleton instance
export const apiClient = new ApiClient();

// Export types for use in components
export type {
  ApiResponse,
  Message,
  ChatResponse,
  CityService,
  WeatherData,
  AirQualityData,
};

export { ApiClient };
