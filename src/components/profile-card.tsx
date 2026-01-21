import React from "react"

import type { LichessUser } from '../lib/types';
import { TrophyIcon, FireIcon, ClockIcon } from './chess-icons';

interface ProfileCardProps {
  user: LichessUser;
}

export function ProfileCard({ user }: ProfileCardProps) {
  const winRate = Math.round((user.count.win / user.count.all) * 100);
  const memberSince = new Date(user.createdAt).toLocaleDateString('ru-RU', { 
    year: 'numeric', 
    month: 'short' 
  });
  const lastSeen = formatLastSeen(user.seenAt);

  return (
    <div className="bg-card rounded-3xl p-5 shadow-lg border border-border">
      {/* Avatar & Name */}
      <div className="flex items-center gap-4 mb-5">
        <div className="w-16 h-16 bg-gradient-to-br from-primary to-accent rounded-2xl flex items-center justify-center shadow-lg text-white text-2xl font-extrabold">
          {user.username.charAt(0).toUpperCase()}
        </div>
        <div>
          <h2 className="text-xl font-extrabold text-foreground tracking-tight">{user.username}</h2>
          <div className="flex items-center gap-2 text-sm text-muted-foreground font-medium">
            <span className="inline-flex items-center gap-1.5">
              <span className="w-2 h-2 bg-primary rounded-full animate-pulse" />
              {lastSeen}
            </span>
          </div>
        </div>
      </div>

      {/* Stats Row */}
      <div className="grid grid-cols-3 gap-2 mb-5">
        <StatBadge 
          icon={<TrophyIcon className="w-4 h-4" />}
          value={user.count.all.toLocaleString()}
          label="Партий"
          color="bg-primary/10 text-primary"
        />
        <StatBadge 
          icon={<FireIcon className="w-4 h-4" />}
          value={`${winRate}%`}
          label="Побед"
          color="bg-accent/10 text-accent"
        />
        <StatBadge 
          icon={<ClockIcon className="w-4 h-4" />}
          value={memberSince}
          label="С нами"
          color="bg-secondary/30 text-foreground"
        />
      </div>

      {/* Win/Loss/Draw Bar */}
      <div>
        <div className="flex justify-between text-xs font-bold mb-2">
          <span className="text-[#58CC02]">{user.count.win} W</span>
          <span className="text-muted-foreground">{user.count.draw} D</span>
          <span className="text-[#FF4B4B]">{user.count.loss} L</span>
        </div>
        <div className="h-3 rounded-full overflow-hidden flex bg-muted">
          <div 
            className="bg-[#58CC02] transition-all duration-500" 
            style={{ width: `${(user.count.win / user.count.all) * 100}%` }}
          />
          <div 
            className="bg-[#9CA3AF] transition-all duration-500" 
            style={{ width: `${(user.count.draw / user.count.all) * 100}%` }}
          />
          <div 
            className="bg-[#FF4B4B] transition-all duration-500" 
            style={{ width: `${(user.count.loss / user.count.all) * 100}%` }}
          />
        </div>
      </div>
    </div>
  );
}

function StatBadge({ 
  icon, 
  value, 
  label, 
  color 
}: { 
  icon: React.ReactNode; 
  value: string; 
  label: string; 
  color: string;
}) {
  return (
    <div className={`${color} rounded-xl p-3 text-center`}>
      <div className="flex items-center justify-center gap-1.5 mb-0.5">
        {icon}
        <span className="font-extrabold text-sm">{value}</span>
      </div>
      <span className="text-xs font-semibold opacity-80">{label}</span>
    </div>
  );
}

function formatLastSeen(timestamp: number): string {
  const diff = Date.now() - timestamp;
  const minutes = Math.floor(diff / 60000);
  const hours = Math.floor(diff / 3600000);
  const days = Math.floor(diff / 86400000);

  if (minutes < 1) return 'Онлайн';
  if (minutes < 60) return `${minutes} мин назад`;
  if (hours < 24) return `${hours} ч назад`;
  return `${days} дн назад`;
}
