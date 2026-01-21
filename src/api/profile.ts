import { apiClient } from './client';
import type { ProfileResponseBackend } from '../lib/types';

export const profileService = {
  async getProfile(): Promise<ProfileResponseBackend> {
    return apiClient.get<ProfileResponseBackend>('/api/profile');
  },
};
