import axios from 'axios';
import type { IUser } from '../types';

const API_BASE_URL = import.meta.env.VITE_API_URL || 'http://localhost:8000/api';

const api = axios.create({
  baseURL: API_BASE_URL,
});

export const authApi = {
  login: (credentials: any) => api.post<IUser>('/auth/login', credentials),
};
