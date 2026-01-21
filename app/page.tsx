'use client';

import { useState, useEffect } from 'react';
import { LandingPage } from '@/components/landing-page';
import { Dashboard } from '@/components/dashboard';
import { LoadingScreen } from '@/components/loading-screen';
import { mockUser, mockGames } from '@/lib/mock-data';
import type { LichessUser, LichessGame } from '@/lib/types';

type AppState = 'landing' | 'loading' | 'dashboard';

export default function Home() {
  const [appState, setAppState] = useState<AppState>('landing');
  const [user, setUser] = useState<LichessUser | null>(null);
  const [games, setGames] = useState<LichessGame[]>([]);
  const [isLoadingGames, setIsLoadingGames] = useState(false);
  const [gamesError, setGamesError] = useState<string | null>(null);

  const handleLogin = () => {
    setAppState('loading');
    
    // Simulate API call
    setTimeout(() => {
      setUser(mockUser);
      setGames([]);
      setAppState('dashboard');
      loadGames();
    }, 1500);
  };

  const loadGames = () => {
    setIsLoadingGames(true);
    setGamesError(null);
    
    // Simulate loading games
    setTimeout(() => {
      setGames(mockGames);
      setIsLoadingGames(false);
    }, 1000);
  };

  const handleLogout = () => {
    setUser(null);
    setGames([]);
    setAppState('landing');
  };

  
  useEffect(() => {
    const storedUser = localStorage.getItem('lichess_demo_user');
    if (storedUser) {
      setAppState('loading');
      setTimeout(() => {
        setUser(mockUser);
        setGames(mockGames);
        setAppState('dashboard');
      }, 800);
    }
  }, []);


  useEffect(() => {
    if (user) {
      localStorage.setItem('lichess_demo_user', 'true');
    } else {
      localStorage.removeItem('lichess_demo_user');
    }
  }, [user]);

  if (appState === 'loading') {
    return <LoadingScreen />;
  }

  if (appState === 'dashboard' && user) {
    return (
      <Dashboard 
        user={user} 
        games={games}
        isLoading={isLoadingGames}
        error={gamesError}
        onLogout={handleLogout}
      />
    );
  }

  return <LandingPage onLogin={handleLogin} />;
}
