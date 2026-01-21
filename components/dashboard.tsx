import React from "react"

import type { LichessUser, LichessGame } from '../lib/types';
import { ProfileCard } from './profile-card';
import { RatingCards } from './rating-cards';
import { GameHistory } from './game-history';
import { KnightIcon, HomeIcon, ChartIcon, SettingsIcon } from './chess-icons';

interface DashboardProps {
  user: LichessUser;
  games: LichessGame[];
  isLoading?: boolean;
  error?: string | null;
  onLogout: () => void;
}

export function Dashboard({ user, games, isLoading, error, onLogout }: DashboardProps) {
  return (
    <div className="min-h-screen bg-background">
      {/* Header */}
      <header className="sticky top-0 z-50 bg-card/95 backdrop-blur-sm border-b border-border px-4 py-3">
        <div className="max-w-lg mx-auto flex items-center justify-between">
          <div className="flex items-center gap-2.5">
            <div className="w-10 h-10 bg-primary rounded-xl flex items-center justify-center shadow-md shadow-primary/25">
              <KnightIcon className="w-6 h-6 text-primary-foreground" />
            </div>
            <span className="font-extrabold text-lg text-foreground tracking-tight">Lichess Stats</span>
          </div>
          <button
            onClick={onLogout}
            className="text-sm font-bold text-muted-foreground hover:text-foreground transition-colors px-3 py-2 rounded-xl hover:bg-muted"
          >
            Выйти
          </button>
        </div>
      </header>

      {/* Content */}
      <main className="max-w-lg mx-auto px-4 py-6 space-y-6 pb-28">
        {/* Profile Section */}
        <ProfileCard user={user} />

        {/* Ratings Section */}
        <section>
          <h3 className="text-lg font-extrabold text-foreground mb-4">Рейтинги</h3>
          <RatingCards user={user} />
        </section>

        {/* Game History Section */}
        <section>
          <GameHistory 
            games={games} 
            username={user.username}
            isLoading={isLoading}
            error={error}
          />
        </section>
      </main>

      {/* Bottom Navigation */}
      <nav className="fixed bottom-0 left-0 right-0 bg-card border-t border-border safe-area-pb">
        <div className="max-w-lg mx-auto flex justify-around py-2">
          <NavItem icon={<HomeIcon className="w-6 h-6" />} label="Главная" active />
          <NavItem icon={<ChartIcon className="w-6 h-6" />} label="Статистика" />
          <NavItem icon={<SettingsIcon className="w-6 h-6" />} label="Настройки" />
        </div>
      </nav>
    </div>
  );
}

function NavItem({ icon, label, active = false }: { icon: React.ReactNode; label: string; active?: boolean }) {
  return (
    <button className={`flex flex-col items-center gap-1 px-6 py-2 rounded-xl transition-all ${
      active 
        ? 'text-primary' 
        : 'text-muted-foreground hover:text-foreground hover:bg-muted/50'
    }`}>
      <div className={active ? 'scale-110' : ''}>{icon}</div>
      <span className={`text-xs font-bold ${active ? 'text-primary' : ''}`}>{label}</span>
    </button>
  );
}
