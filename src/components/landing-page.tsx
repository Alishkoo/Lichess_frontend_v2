import React from "react"

import { KnightIcon, TrophyIcon, ClockIcon, ChessBoardIcon, LichessLogo } from './chess-icons';

interface LandingPageProps {
  onLogin: () => void;
}

export function LandingPage({ onLogin }: LandingPageProps) {
  return (
    <div className="min-h-screen bg-background flex flex-col">
      {/* Header */}
      <header className="p-4 flex items-center justify-between">
        <div className="flex items-center gap-2">
          <div className="w-10 h-10 bg-primary rounded-xl flex items-center justify-center shadow-lg shadow-primary/30">
            <KnightIcon className="w-6 h-6 text-primary-foreground" />
          </div>
          <span className="font-bold text-lg text-foreground">Lichess Stats</span>
        </div>
      </header>

      {/* Main Content */}
      <main className="flex-1 flex flex-col items-center justify-center px-6 pb-8">
        {/* Hero Illustration */}
        <div className="relative mb-8">
          <div className="w-40 h-40 md:w-56 md:h-56 bg-secondary rounded-full flex items-center justify-center shadow-xl animate-pulse">
            <KnightIcon className="w-24 h-24 md:w-32 md:h-32 text-foreground" />
          </div>
          {/* Floating badges */}
          <div className="absolute -top-2 -right-2 w-12 h-12 bg-primary rounded-full flex items-center justify-center shadow-lg animate-bounce">
            <TrophyIcon className="w-6 h-6 text-primary-foreground" />
          </div>
          <div className="absolute -bottom-2 -left-2 w-10 h-10 bg-accent rounded-full flex items-center justify-center shadow-lg" style={{ animationDelay: '0.5s' }}>
            <ClockIcon className="w-5 h-5 text-accent-foreground" />
          </div>
        </div>

        {/* Title & Description */}
        <h1 className="text-3xl md:text-4xl font-extrabold text-foreground text-center mb-4 text-balance">
          Твоя шахматная статистика
        </h1>
        <p className="text-muted-foreground text-center text-lg mb-8 max-w-sm text-pretty">
          Смотри рейтинги, анализируй партии и отслеживай прогресс прямо с Lichess
        </p>

        {/* Feature Cards */}
        <div className="grid grid-cols-3 gap-3 mb-10 w-full max-w-sm">
          <FeatureCard 
            icon={<TrophyIcon className="w-6 h-6" />}
            label="Рейтинги"
            color="bg-primary"
          />
          <FeatureCard 
            icon={<ChessBoardIcon className="w-6 h-6" />}
            label="Партии"
            color="bg-accent"
          />
          <FeatureCard 
            icon={<ClockIcon className="w-6 h-6" />}
            label="История"
            color="bg-secondary"
            textDark
          />
        </div>

        {/* Login Button */}
        <button
          onClick={onLogin}
          className="w-full max-w-sm bg-foreground text-background font-bold text-lg py-4 px-8 rounded-2xl shadow-lg shadow-foreground/20 hover:scale-[1.02] active:scale-[0.98] transition-transform flex items-center justify-center gap-3"
        >
          <LichessLogo className="w-7 h-7" />
          Войти через Lichess
        </button>

        <p className="text-muted-foreground text-sm mt-4 text-center">
          Безопасная авторизация через Lichess.org
        </p>
      </main>

      {/* Bottom decoration */}
      <div className="h-2 bg-gradient-to-r from-primary via-accent to-secondary" />
    </div>
  );
}

function FeatureCard({ 
  icon, 
  label, 
  color,
  textDark = false 
}: { 
  icon: React.ReactNode; 
  label: string; 
  color: string;
  textDark?: boolean;
}) {
  return (
    <div className={`${color} rounded-2xl p-4 flex flex-col items-center gap-2 shadow-md`}>
      <div className={textDark ? 'text-foreground' : 'text-white'}>
        {icon}
      </div>
      <span className={`text-xs font-semibold ${textDark ? 'text-foreground' : 'text-white'}`}>
        {label}
      </span>
    </div>
  );
}
