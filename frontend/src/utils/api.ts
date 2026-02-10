import axios, { AxiosError, AxiosRequestConfig } from 'axios';

const API_URL = process.env.NEXT_PUBLIC_API_URL || 'http://localhost:3001';

// Create axios instance
const api = axios.create({
  baseURL: API_URL,
  headers: {
    'Content-Type': 'application/json',
  },
});

// Request interceptor to add auth token
api.interceptors.request.use((config) => {
  if (typeof window !== 'undefined') {
    const token = localStorage.getItem('armely_token');
    if (token) {
      config.headers.Authorization = `Bearer ${token}`;
    }
  }
  return config;
});

// Response interceptor to handle errors
api.interceptors.response.use(
  (response) => response,
  (error: AxiosError) => {
    if (error.response?.status === 401) {
      // Token expired or invalid
      if (typeof window !== 'undefined') {
        localStorage.removeItem('armely_token');
        localStorage.removeItem('armely_user');
        window.location.href = '/login';
      }
    }
    return Promise.reject(error);
  }
);

// Auth API
export const authApi = {
  login: async (username: string, password: string) => {
    const response = await api.post('/api/auth/login', { username, password });
    return response.data;
  },
  
  logout: async () => {
    const response = await api.post('/api/auth/logout');
    return response.data;
  },
  
  getMe: async () => {
    const response = await api.get('/api/auth/me');
    return response.data;
  },
  
  verify: async (token: string) => {
    const response = await api.post('/api/auth/verify', { token });
    return response.data;
  },
};

// Courses API
export const coursesApi = {
  getAll: async () => {
    const response = await api.get('/api/courses');
    return response.data;
  },
  
  getEnrolled: async () => {
    const response = await api.get('/api/courses/enrolled');
    return response.data;
  },
  
  getById: async (id: string) => {
    const response = await api.get(`/api/courses/${id}`);
    return response.data;
  },
  
  getLessons: async (courseId: string) => {
    const response = await api.get(`/api/courses/${courseId}/lessons`);
    return response.data;
  },
  
  getLesson: async (courseId: string, lessonId: string) => {
    const response = await api.get(`/api/courses/${courseId}/lessons/${lessonId}`);
    return response.data;
  },
  
  completeLesson: async (courseId: string, lessonId: string) => {
    const response = await api.post(`/api/courses/${courseId}/lessons/${lessonId}/complete`);
    return response.data;
  },
  
  enroll: async (courseId: string) => {
    const response = await api.post(`/api/courses/${courseId}/enroll`);
    return response.data;
  },
};

// AI API
export const aiApi = {
  tutor: async (message: string, context?: { courseId?: string; lessonId?: string; history?: any[] }) => {
    const response = await api.post('/api/ai/tutor', { message, ...context });
    return response.data;
  },
  
  reviewProject: async (content: string, projectType?: string) => {
    const response = await api.post('/api/ai/review-project', { content, projectType });
    return response.data;
  },
  
  generateContent: async (request: string, contentType?: string) => {
    const response = await api.post('/api/ai/generate-content', { request, contentType });
    return response.data;
  },
  
  analyzeMetrics: async (metrics: any, analysisType?: string) => {
    const response = await api.post('/api/ai/analyze-metrics', { metrics, analysisType });
    return response.data;
  },
  
  chat: async (message: string, history?: any[]) => {
    const response = await api.post('/api/ai/chat', { message, history });
    return response.data;
  },
};

// Progress API
export const progressApi = {
  get: async () => {
    const response = await api.get('/api/progress');
    return response.data;
  },
  
  getCourses: async () => {
    const response = await api.get('/api/progress/courses');
    return response.data;
  },
  
  getActivity: async () => {
    const response = await api.get('/api/progress/activity');
    return response.data;
  },
  
  getLeaderboard: async () => {
    const response = await api.get('/api/progress/leaderboard');
    return response.data;
  },
};

// Projects API
export const projectsApi = {
  getAll: async () => {
    const response = await api.get('/api/projects');
    return response.data;
  },
  
  getPending: async () => {
    const response = await api.get('/api/projects/pending');
    return response.data;
  },
  
  getById: async (id: string) => {
    const response = await api.get(`/api/projects/${id}`);
    return response.data;
  },
  
  submit: async (data: { title: string; courseId?: string; content: string }) => {
    const response = await api.post('/api/projects', data);
    return response.data;
  },
  
  review: async (id: string, data: { grade: string; feedback: string }) => {
    const response = await api.post(`/api/projects/${id}/review`, data);
    return response.data;
  },
};

// Admin API
export const adminApi = {
  getStats: async () => {
    const response = await api.get('/api/admin/stats');
    return response.data;
  },
  
  getUsers: async () => {
    const response = await api.get('/api/admin/users');
    return response.data;
  },
  
  getCourses: async () => {
    const response = await api.get('/api/admin/courses');
    return response.data;
  },
  
  getAIUsage: async () => {
    const response = await api.get('/api/admin/ai-usage');
    return response.data;
  },
  
  getSystemHealth: async () => {
    const response = await api.get('/api/admin/system-health');
    return response.data;
  },
  
  getActivity: async () => {
    const response = await api.get('/api/admin/activity');
    return response.data;
  },
};

export default api;
