import type { LichessUser, LichessGame } from './types';

export const mockUser: LichessUser = {
  id: 'chesshero2010',
  username: 'ChessHero2010',
  perfs: {
    blitz: { games: 1247, rating: 1856, rd: 45, prog: 23 },
    rapid: { games: 543, rating: 1923, rd: 52, prog: -8 },
    classical: { games: 89, rating: 1789, rd: 78, prog: 15 },
    bullet: { games: 2341, rating: 1645, rd: 38, prog: 42 },
  },
  createdAt: 1609459200000, // Jan 1, 2021
  seenAt: Date.now() - 3600000, // 1 hour ago
  playTime: { total: 892800, tv: 0 },
  count: {
    all: 4220,
    rated: 3856,
    win: 2134,
    loss: 1842,
    draw: 244,
  },
  profile: {
    country: 'RU',
  },
};

const statuses = ['mate', 'resign', 'outoftime', 'stalemate', 'draw'];
const speeds = ['bullet', 'blitz', 'rapid', 'classical'];

export const generateMockGames = (count: number, username: string): LichessGame[] => {
  const games: LichessGame[] = [];
  const now = Date.now();

  for (let i = 0; i < count; i++) {
    const isWhite = Math.random() > 0.5;
    const didWin = Math.random() > 0.45;
    const isDraw = !didWin && Math.random() > 0.85;
    const speed = speeds[Math.floor(Math.random() * speeds.length)];
    const status = isDraw ? 'draw' : statuses[Math.floor(Math.random() * 4)];
    
    const opponentRating = 1700 + Math.floor(Math.random() * 400);
    const userRating = 1800 + Math.floor(Math.random() * 200);
    
    const clockConfigs: Record<string, { initial: number; increment: number }> = {
      bullet: { initial: 60, increment: 0 },
      blitz: { initial: 180, increment: 2 },
      rapid: { initial: 600, increment: 5 },
      classical: { initial: 1800, increment: 30 },
    };

    games.push({
      id: `game${i}_${Math.random().toString(36).substr(2, 9)}`,
      rated: Math.random() > 0.2,
      variant: 'standard',
      speed,
      perf: speed,
      createdAt: now - i * 3600000 * Math.floor(Math.random() * 24 + 1),
      lastMoveAt: now - i * 3600000 * Math.floor(Math.random() * 24 + 1) + 600000,
      status,
      players: {
        white: {
          user: isWhite 
            ? { name: username, id: username.toLowerCase() }
            : { name: `Opponent${i}`, id: `opponent${i}` },
          rating: isWhite ? userRating : opponentRating,
          ratingDiff: isWhite 
            ? (didWin ? Math.floor(Math.random() * 15 + 5) : -Math.floor(Math.random() * 15 + 5))
            : (!didWin ? Math.floor(Math.random() * 15 + 5) : -Math.floor(Math.random() * 15 + 5)),
        },
        black: {
          user: !isWhite 
            ? { name: username, id: username.toLowerCase() }
            : { name: `Opponent${i}`, id: `opponent${i}` },
          rating: !isWhite ? userRating : opponentRating,
          ratingDiff: !isWhite 
            ? (didWin ? Math.floor(Math.random() * 15 + 5) : -Math.floor(Math.random() * 15 + 5))
            : (!didWin ? Math.floor(Math.random() * 15 + 5) : -Math.floor(Math.random() * 15 + 5)),
        },
      },
      winner: isDraw ? undefined : (didWin ? (isWhite ? 'white' : 'black') : (isWhite ? 'black' : 'white')),
      clock: clockConfigs[speed],
    });
  }

  return games.sort((a, b) => b.createdAt - a.createdAt);
};

export const mockGames = generateMockGames(50, 'ChessHero2010');
