import React from "react"

import type { LichessUser, RatingPerf } from '../lib/types';
import { BulletIcon, BlitzIcon, RapidIcon, ClassicalIcon, ArrowUpIcon, ArrowDownIcon } from './chess-icons';

interface RatingCardsProps {
  user: LichessUser;
}

export function RatingCards({ user }: RatingCardsProps) {
  const ratings = [
    { key: 'bullet', label: 'Bullet', icon: BulletIcon, data: user.perfs.bullet, color: 'from-amber-400 to-orange-500' },
    { key: 'blitz', label: 'Blitz', icon: BlitzIcon, data: user.perfs.blitz, color: 'from-primary to-emerald-600' },
    { key: 'rapid', label: 'Rapid', icon: RapidIcon, data: user.perfs.rapid, color: 'from-accent to-blue-600' },
    { key: 'classical', label: 'Classical', icon: ClassicalIcon, data: user.perfs.classical, color: 'from-violet-500 to-purple-600' },
  ];

  return (
    <div className="grid grid-cols-2 gap-3">
      {ratings.map(({ key, label, icon: Icon, data, color }) => (
        <RatingCard 
          key={key}
          label={label}
          icon={<Icon className="w-6 h-6" />}
          rating={data}
          gradientClass={color}
        />
      ))}
    </div>
  );
}

function RatingCard({ 
  label, 
  icon, 
  rating,
  gradientClass
}: { 
  label: string; 
  icon: React.ReactNode; 
  rating?: RatingPerf;
  gradientClass: string;
}) {
  if (!rating) {
    return (
      <div className="bg-card rounded-2xl p-4 border-2 border-dashed border-border">
        <div className="text-muted-foreground mb-2">{icon}</div>
        <div className="text-sm font-bold text-muted-foreground">{label}</div>
        <div className="text-2xl font-extrabold text-muted-foreground/40 mt-1">—</div>
      </div>
    );
  }

  const trend = rating.prog;

  return (
    <div className={`bg-gradient-to-br ${gradientClass} rounded-2xl p-4 shadow-lg text-white relative overflow-hidden`}>
      {/* Background pattern */}
      <div className="absolute inset-0 opacity-10">
        <div className="absolute -right-6 -top-6 w-24 h-24 border-8 border-white rounded-full" />
        <div className="absolute -right-2 -bottom-8 w-16 h-16 border-4 border-white rounded-full" />
      </div>
      
      <div className="relative">
        <div className="flex items-center justify-between mb-2">
          <div className="opacity-90">{icon}</div>
          {trend !== 0 && (
            <div className={`flex items-center gap-0.5 text-xs font-bold px-2 py-1 rounded-full ${
              trend > 0 ? 'bg-white/25' : 'bg-white/15'
            }`}>
              {trend > 0 ? (
                <ArrowUpIcon className="w-3 h-3" />
              ) : (
                <ArrowDownIcon className="w-3 h-3" />
              )}
              {Math.abs(trend)}
            </div>
          )}
        </div>
        <div className="text-sm font-bold opacity-90">{label}</div>
        <div className="text-3xl font-extrabold tracking-tight">{rating.rating}</div>
        <div className="text-xs font-semibold opacity-75 mt-1">
          {rating.games.toLocaleString()} игр
        </div>
      </div>
    </div>
  );
}
