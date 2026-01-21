
import { API_BASE_URL } from '../src/config';
import { apiClient } from './client';
import type { UserResponseBackend } from '../lib/types';

export const authService = {
  login() {
    window.location.href = `${API_BASE_URL}/auth/login`;
  },
  async getCurrentUser(): Promise<UserResponseBackend> {
    return apiClient.get<UserResponseBackend>('/auth/me');
  },
  async logout(): Promise<void> {
    await apiClient.post<void>('/auth/logout');
  },
};
