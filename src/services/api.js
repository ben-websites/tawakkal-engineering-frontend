import axios from 'axios';
import { auth } from './firebase';

const API_BASE_URL = import.meta.env.VITE_API_URL || 'https://tawakkal-backend.vercel.app/api';

export const api = axios.create({
  baseURL: API_BASE_URL,
  timeout: 20000,
  headers: {
    'Content-Type': 'application/json',
  },
});

// Automatically attach Firebase ID Token for protected /admin and /auth routes
api.interceptors.request.use(async (config) => {
  if (config.url && (config.url.startsWith('/admin') || config.url.startsWith('/auth'))) {
    const user = auth.currentUser;
    if (user) {
      const token = await user.getIdToken();
      config.headers.Authorization = `Bearer ${token}`;
    }
  }
  return config;
});

api.interceptors.response.use(
  (response) => response,
  (error) => {
    const message =
      error?.response?.data?.message ||
      error?.message ||
      'Unable to connect to the server. Please try again.';
    return Promise.reject(new Error(message));
  }
);

// Public API calls
export const publicApi = {
  getCompany: () => api.get('/company').then((r) => r.data.data),
  getSettings: () => api.get('/settings').then((r) => r.data.data),
  getServices: (params) => api.get('/services', { params }).then((r) => r.data.data),
  getServiceBySlug: (slug) => api.get(`/services/${slug}`).then((r) => r.data.data),
  getProjects: (params) => api.get('/projects', { params }).then((r) => r.data.data),
  getProjectBySlug: (slug) => api.get(`/projects/${slug}`).then((r) => r.data.data),
  getTeam: () => api.get('/team').then((r) => r.data.data),
  getGallery: (params) => api.get('/gallery', { params }).then((r) => r.data.data),
  submitInquiry: (payload) => api.post('/inquiries', payload).then((r) => r.data),
};

// Authenticated User (Customer + Admin) API calls
export const authApi = {
  registerCustomer: (data) => api.post('/auth/register-customer', data).then((r) => r.data),
  getMe: () => api.get('/auth/me').then((r) => r.data.data),
  updateMe: (data) => api.put('/auth/me', data).then((r) => r.data),
  getMyInquiries: () => api.get('/auth/my-inquiries').then((r) => r.data.data),
};

// Protected Admin API calls
export const adminApi = {
  getMe: () => api.get('/admin/me').then((r) => r.data.data),
  getDashboard: () => api.get('/admin/dashboard').then((r) => r.data.data),

  getServices: () => api.get('/admin/services').then((r) => r.data.data),
  createService: (data) => api.post('/admin/services', data).then((r) => r.data),
  updateService: (id, data) => api.put(`/admin/services/${id}`, data).then((r) => r.data),
  deleteService: (id) => api.delete(`/admin/services/${id}`).then((r) => r.data),

  getProjects: () => api.get('/admin/projects').then((r) => r.data.data),
  createProject: (data) => api.post('/admin/projects', data).then((r) => r.data),
  updateProject: (id, data) => api.put(`/admin/projects/${id}`, data).then((r) => r.data),
  deleteProject: (id) => api.delete(`/admin/projects/${id}`).then((r) => r.data),

  getGallery: () => api.get('/admin/gallery').then((r) => r.data.data),
  createGalleryItem: (data) => api.post('/admin/gallery', data).then((r) => r.data),
  updateGalleryItem: (id, data) => api.put(`/admin/gallery/${id}`, data).then((r) => r.data),
  deleteGalleryItem: (id) => api.delete(`/admin/gallery/${id}`).then((r) => r.data),

  getTeam: () => api.get('/admin/team').then((r) => r.data.data),
  createTeamMember: (data) => api.post('/admin/team', data).then((r) => r.data),
  updateTeamMember: (id, data) => api.put(`/admin/team/${id}`, data).then((r) => r.data),
  deleteTeamMember: (id) => api.delete(`/admin/team/${id}`).then((r) => r.data),

  getInquiries: (params) => api.get('/admin/inquiries', { params }).then((r) => r.data.data),
  updateInquiry: (id, data) => api.put(`/admin/inquiries/${id}`, data).then((r) => r.data),
  deleteInquiry: (id) => api.delete(`/admin/inquiries/${id}`).then((r) => r.data),

  getCompany: () => api.get('/admin/company').then((r) => r.data.data),
  updateCompany: (data) => api.put('/admin/company', data).then((r) => r.data),

  getSettings: () => api.get('/admin/settings').then((r) => r.data.data),
  updateSettings: (data) => api.put('/admin/settings', data).then((r) => r.data),

  uploadImage: async (file, folder = 'uploads') => {
    const formData = new FormData();
    formData.append('image', file);
    formData.append('folder', folder);
    const res = await api.post('/admin/upload', formData, {
      headers: { 'Content-Type': 'multipart/form-data' },
    });
    return res.data;
  },
};
