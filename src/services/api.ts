import axios from 'axios';
import { DashboardStats, TabType, UnifiedProblem, ProgressToggleResponse, AuthResponse, User } from '../types';

const API_BASE_URL = import.meta.env.VITE_API_BASE_URL || 'https://backend-master-dsa-sheet.onrender.com/api';

const client = axios.create({
  baseURL: API_BASE_URL,
  headers: {
    'Content-Type': 'application/json',
  },
});

// Interceptor to attach JWT token from localStorage
client.interceptors.request.use((config) => {
  const token = localStorage.getItem('dsa_sheet_hub_token');
  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
  }
  return config;
});

export const api = {
  // Auth endpoints
  async signup(data: any): Promise<AuthResponse> {
    const response = await client.post<AuthResponse>('/auth/signup', data);
    return response.data;
  },

  async login(data: any): Promise<AuthResponse> {
    const response = await client.post<AuthResponse>('/auth/login', data);
    return response.data;
  },

  async getMe(): Promise<User> {
    const response = await client.get<User>('/auth/me');
    return response.data;
  },

  // Data endpoints
  async getStats(): Promise<DashboardStats> {
    const response = await client.get<DashboardStats>('/stats');
    return response.data;
  },

  async getProblems(tab: TabType): Promise<UnifiedProblem[]> {
    const response = await client.get<UnifiedProblem[]>(`/problems?tab=${tab}`);
    return response.data;
  },

  async toggleProgress(problem_url: string, source: string, completed: boolean): Promise<ProgressToggleResponse> {
    const response = await client.post<ProgressToggleResponse>('/progress/toggle', {
      problem_url,
      source,
      completed,
    });
    return response.data;
  },

  async resetProgress(): Promise<{ success: boolean; message: string }> {
    const response = await client.post('/progress/reset');
    return response.data;
  },

  async syncDatabase(): Promise<{ success: boolean; message: string }> {
    const response = await client.get('/sync');
    return response.data;
  },

  async getUserStats(): Promise<{ totalUsers: number }> {
    const response = await client.get<{ totalUsers: number }>('/stats/users');
    return response.data;
  },
};
