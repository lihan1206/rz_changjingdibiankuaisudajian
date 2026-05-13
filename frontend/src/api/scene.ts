import axios from 'axios';
import type { IScene } from '../types';

const API_BASE_URL = import.meta.env.VITE_API_URL || 'http://localhost:8000/api';

const api = axios.create({
  baseURL: API_BASE_URL,
});

export const sceneApi = {
  getAll: () => api.get<IScene[]>('/scenes'),
  getById: (id: string) => api.get<IScene>(`/scenes/${id}`),
  create: (scene: Partial<IScene>) => api.post<IScene>('/scenes', scene),
  update: (id: string, scene: Partial<IScene>) => api.put<IScene>(`/scenes/${id}`, scene),
  delete: (id: string) => api.delete(`/scenes/${id}`),
};
