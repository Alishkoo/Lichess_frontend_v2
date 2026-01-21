
export interface UserResponseBackend {
  id: number;
  lichess_id: string;
  username: string;
}

export interface PerfRatingBackend {
  rating: number;
  games: number;
  rd?: number | null;
  prog?: number | null;
  prov?: boolean | null;
}

export interface ProfileResponseBackend {
  username: string;
  avatar?: string | null;
  url: string;
  ratings: Record<string, PerfRatingBackend>;
  createdAt: number;
  seenAt: number;
}

export interface GameResponseBackend {
  id: string;
  created_at: string;
  perf_type: string;
  time_control: string | null;
  opponent_name: string;
  opponent_rating: number | null;
  user_color: string;
  result: string;
  termination: string;
  url: string;
}

export interface GamesListResponseBackend {
  items: GameResponseBackend[];
  total: number;
  page: number;
  limit: number;
  pages: number;
}

export interface SyncResponseBackend {
  task_id: string;
  message: string;
}

export interface SyncStatusResponseBackend {
  task_id: string;
  state: string;
  current: number;
  total: number;
  percent: number;
  message: string;
  result?: Record<string, any> | null;
}

export type TimeControlBackend = "all" | "bullet" | "blitz" | "rapid" | "classical";
export type GameResultBackend = "win" | "loss" | "draw";



export interface LichessUser {
  id: string;
  username: string;
  perfs: {
    blitz?: RatingPerf;
    rapid?: RatingPerf;
    classical?: RatingPerf;
    bullet?: RatingPerf;
  };
  createdAt: number;
  seenAt: number;
  playTime?: {
    total: number;
    tv: number;
  };
  count: {
    all: number;
    rated: number;
    win: number;
    loss: number;
    draw: number;
  };
  profile?: {
    country?: string;
    bio?: string;
  };
}

export interface RatingPerf {
  games: number;
  rating: number;
  rd: number;
  prog: number;
}

export interface LichessGame {
  id: string;
  rated: boolean;
  variant: string;
  speed: string;
  perf: string;
  createdAt: number;
  lastMoveAt: number;
  status: string;
  players: {
    white: GamePlayer;
    black: GamePlayer;
  };
  winner?: 'white' | 'black';
  clock?: {
    initial: number;
    increment: number;
  };
}

export interface GamePlayer {
  user?: {
    name: string;
    id: string;
  };
  rating?: number;
  ratingDiff?: number;
}

export type GameResult = 'win' | 'loss' | 'draw';
export type TimeControl = 'bullet' | 'blitz' | 'rapid' | 'classical' | 'all';

export interface FilterState {
  timeControl: TimeControl;
  page: number;
}
