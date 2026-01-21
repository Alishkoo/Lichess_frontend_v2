import { useState, useEffect } from 'react';
import { profileService } from '../api/profile';
import { profileToLichessUser } from '../lib/adapters';
import type { LichessUser } from '../lib/types';
import type { GamesListResponseBackend } from '../lib/types';

export function useProfile(gamesList?: GamesListResponseBackend) {
  const [profile, setProfile] = useState<LichessUser | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  const loadProfile = async () => {
    try {
      setLoading(true);
      setError(null);
      const data = await profileService.getProfile();
      setProfile(profileToLichessUser(data, gamesList));
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Failed to load profile');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadProfile();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [gamesList]);

  return {
    profile,
    loading,
    error,
    refetch: loadProfile,
  };
}
