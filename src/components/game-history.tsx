import React from "react"

import { useState } from 'react';
import type { LichessGame, TimeControl, GameResult } from '../lib/types';
import { 
  BulletIcon, BlitzIcon, RapidIcon, ClassicalIcon,
  CheckIcon, XIcon, MinusIcon, AlertIcon, TargetIcon, ExternalLinkIcon
} from './chess-icons';

interface GameHistoryProps {
  games: LichessGame[];
  username: string;
  isLoading?: boolean;
  error?: string | null;
}

const GAMES_PER_PAGE = 10;

const timeControlConfig: Record<TimeControl, { label: string; icon: React.ReactNode }> = {
  all: { label: 'Все', icon: null },
  bullet: { label: 'Bullet', icon: <BulletIcon className="w-4 h-4" /> },
  blitz: { label: 'Blitz', icon: <BlitzIcon className="w-4 h-4" /> },
  rapid: { label: 'Rapid', icon: <RapidIcon className="w-4 h-4" /> },
  classical: { label: 'Classical', icon: <ClassicalIcon className="w-4 h-4" /> },
};

export function GameHistory({ games, username, isLoading, error }: GameHistoryProps) {
  const [filter, setFilter] = useState<TimeControl>('all');
  const [page, setPage] = useState(1);

  const filteredGames = games.filter(game => 
    filter === 'all' || game.speed === filter
  );

  const totalPages = Math.ceil(filteredGames.length / GAMES_PER_PAGE);
  const paginatedGames = filteredGames.slice(
    (page - 1) * GAMES_PER_PAGE,
    page * GAMES_PER_PAGE
  );

  const handleFilterChange = (newFilter: TimeControl) => {
    setFilter(newFilter);
    setPage(1);
  };

  return (
    <div className="space-y-4">
      {/* Section Header */}
      <div className="flex items-center justify-between">
        <h3 className="text-lg font-extrabold text-foreground">История партий</h3>
        <span className="text-sm font-semibold text-muted-foreground bg-muted px-3 py-1 rounded-full">
          {filteredGames.length}
        </span>
      </div>

      {/* Filter Pills */}
      <div className="flex gap-2 overflow-x-auto pb-2 -mx-1 px-1 scrollbar-hide">
        {(Object.keys(timeControlConfig) as TimeControl[]).map((tc) => {
          const config = timeControlConfig[tc];
          return (
            <button
              key={tc}
              onClick={() => handleFilterChange(tc)}
              className={`flex items-center gap-1.5 px-4 py-2.5 rounded-xl text-sm font-bold whitespace-nowrap transition-all ${
                filter === tc
                  ? 'bg-primary text-primary-foreground shadow-md shadow-primary/25'
                  : 'bg-card text-muted-foreground hover:bg-muted border border-border'
              }`}
            >
              {config.icon}
              {config.label}
            </button>
          );
        })}
      </div>

      {/* Loading State */}
      {isLoading && (
        <div className="space-y-3">
          {[...Array(5)].map((_, i) => (
            <div key={i} className="bg-card rounded-2xl p-4 animate-pulse border border-border">
              <div className="flex items-center gap-3">
                <div className="w-12 h-12 bg-muted rounded-xl" />
                <div className="flex-1 space-y-2">
                  <div className="h-4 bg-muted rounded-lg w-3/4" />
                  <div className="h-3 bg-muted rounded-lg w-1/2" />
                </div>
              </div>
            </div>
          ))}
        </div>
      )}

      {/* Error State */}
      {error && (
        <div className="bg-[#FF4B4B]/10 border-2 border-[#FF4B4B]/20 rounded-2xl p-6 text-center">
          <div className="w-14 h-14 mx-auto mb-3 bg-[#FF4B4B]/20 rounded-full flex items-center justify-center">
            <AlertIcon className="w-7 h-7 text-[#FF4B4B]" />
          </div>
          <p className="font-bold text-[#FF4B4B] mb-1">Что-то пошло не так</p>
          <p className="text-sm text-muted-foreground">{error}</p>
        </div>
      )}

      {/* Empty State */}
      {!isLoading && !error && filteredGames.length === 0 && (
        <div className="bg-card rounded-2xl p-8 text-center border border-border">
          <div className="w-16 h-16 mx-auto mb-4 bg-primary/10 rounded-full flex items-center justify-center">
            <TargetIcon className="w-8 h-8 text-primary" />
          </div>
          <p className="font-bold text-foreground mb-1">Партий пока нет</p>
          <p className="text-sm text-muted-foreground">
            {filter === 'all' 
              ? 'Сыграй свою первую партию на Lichess!' 
              : `Нет партий в режиме ${timeControlConfig[filter].label}`}
          </p>
        </div>
      )}

      {/* Games List */}
      {!isLoading && !error && paginatedGames.length > 0 && (
        <div className="space-y-3">
          {paginatedGames.map((game) => (
            <GameCard 
              key={game.id} 
              game={game} 
              username={username}
            />
          ))}
        </div>
      )}

      {/* Pagination */}
      {totalPages > 1 && (
        <div className="flex items-center justify-center gap-3 pt-4">
          <button
            onClick={() => setPage(p => Math.max(1, p - 1))}
            disabled={page === 1}
            className="w-11 h-11 rounded-xl bg-card border border-border text-foreground font-bold disabled:opacity-40 disabled:cursor-not-allowed hover:bg-muted transition-colors"
          >
            ‹
          </button>
          <span className="px-5 py-2.5 bg-primary text-primary-foreground rounded-xl font-bold text-sm min-w-[80px] text-center">
            {page} / {totalPages}
          </span>
          <button
            onClick={() => setPage(p => Math.min(totalPages, p + 1))}
            disabled={page === totalPages}
            className="w-11 h-11 rounded-xl bg-card border border-border text-foreground font-bold disabled:opacity-40 disabled:cursor-not-allowed hover:bg-muted transition-colors"
          >
            ›
          </button>
        </div>
      )}
    </div>
  );
}

function GameCard({ game, username }: { game: LichessGame; username: string }) {
  const isWhite = game.players.white.user?.name.toLowerCase() === username.toLowerCase();
  const player = isWhite ? game.players.white : game.players.black;
  const opponent = isWhite ? game.players.black : game.players.white;
  
  const result: GameResult = game.winner 
    ? (game.winner === (isWhite ? 'white' : 'black') ? 'win' : 'loss')
    : 'draw';

  const resultConfig = {
    win: { 
      label: 'Победа', 
      icon: <CheckIcon className="w-5 h-5" />,
      bg: 'bg-[#58CC02]/10', 
      border: 'border-[#58CC02]/25', 
      text: 'text-[#58CC02]',
      iconBg: 'bg-[#58CC02]'
    },
    loss: { 
      label: 'Поражение', 
      icon: <XIcon className="w-5 h-5" />,
      bg: 'bg-[#FF4B4B]/10', 
      border: 'border-[#FF4B4B]/25', 
      text: 'text-[#FF4B4B]',
      iconBg: 'bg-[#FF4B4B]'
    },
    draw: { 
      label: 'Ничья', 
      icon: <MinusIcon className="w-5 h-5" />,
      bg: 'bg-muted', 
      border: 'border-border', 
      text: 'text-muted-foreground',
      iconBg: 'bg-muted-foreground'
    },
  };

  const statusLabels: Record<string, string> = {
    mate: 'Мат',
    resign: 'Сдача',
    outoftime: 'Время',
    stalemate: 'Пат',
    draw: 'Ничья',
  };

  const speedConfig: Record<string, { icon: React.ReactNode }> = {
    bullet: { icon: <BulletIcon className="w-4 h-4" /> },
    blitz: { icon: <BlitzIcon className="w-4 h-4" /> },
    rapid: { icon: <RapidIcon className="w-4 h-4" /> },
    classical: { icon: <ClassicalIcon className="w-4 h-4" /> },
  };

  const formatTimeControl = () => {
    if (!game.clock) return game.speed;
    const mins = game.clock.initial / 60;
    const inc = game.clock.increment;
    return `${mins}+${inc}`;
  };

  const formatDate = (timestamp: number) => {
    const date = new Date(timestamp);
    const now = new Date();
    const diffDays = Math.floor((now.getTime() - date.getTime()) / 86400000);
    
    if (diffDays === 0) return 'Сегодня';
    if (diffDays === 1) return 'Вчера';
    if (diffDays < 7) return `${diffDays} дн. назад`;
    return date.toLocaleDateString('ru-RU', { day: 'numeric', month: 'short' });
  };

  const ratingDiff = player.ratingDiff || 0;
  const config = resultConfig[result];

  return (
    <a
      href={`https://lichess.org/${game.id}`}
      target="_blank"
      rel="noopener noreferrer"
      className={`block ${config.bg} border-2 ${config.border} rounded-2xl p-4 hover:scale-[1.01] active:scale-[0.99] transition-all group`}
    >
      <div className="flex items-center gap-3">
        {/* Result indicator */}
        <div className={`w-12 h-12 ${config.iconBg} rounded-xl flex items-center justify-center text-white shrink-0`}>
          {config.icon}
        </div>

        {/* Game info */}
        <div className="flex-1 min-w-0">
          <div className="flex items-center gap-2 mb-1">
            <span className={`font-bold ${config.text}`}>
              {config.label}
            </span>
            <span className={`text-xs font-bold px-2 py-0.5 rounded-full ${
              ratingDiff > 0 
                ? 'bg-[#58CC02]/20 text-[#58CC02]' 
                : ratingDiff < 0 
                ? 'bg-[#FF4B4B]/20 text-[#FF4B4B]' 
                : 'bg-muted text-muted-foreground'
            }`}>
              {ratingDiff > 0 ? '+' : ''}{ratingDiff}
            </span>
          </div>
          
          <div className="flex items-center gap-1.5 text-sm text-muted-foreground">
            <span className="font-semibold text-foreground truncate">
              vs {opponent.user?.name || 'Anonymous'}
            </span>
            <span className="opacity-60 shrink-0">({opponent.rating || '?'})</span>
          </div>
        </div>

        {/* Meta */}
        <div className="text-right shrink-0">
          <div className="flex items-center gap-1.5 text-sm font-bold text-foreground mb-1 justify-end">
            <span className="text-muted-foreground">{speedConfig[game.speed]?.icon}</span>
            <span>{formatTimeControl()}</span>
          </div>
          <div className="text-xs text-muted-foreground font-medium">
            {statusLabels[game.status] || game.status}
          </div>
          <div className="text-xs text-muted-foreground/70">
            {formatDate(game.createdAt)}
          </div>
        </div>

        {/* External link indicator */}
        <ExternalLinkIcon className="w-4 h-4 text-muted-foreground/40 group-hover:text-muted-foreground transition-colors shrink-0" />
      </div>
    </a>
  );
}
