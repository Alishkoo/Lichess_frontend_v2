import type { GameResponseBackend, GamesListResponseBackend, LichessGame } from './types';

export function gameToLichessGame(game: GameResponseBackend): LichessGame {
  return {
    id: game.id,
    rated: true,
    variant: 'standard',
    speed: game.perf_type,
    perf: game.perf_type,
    createdAt: new Date(game.created_at).getTime(),
    lastMoveAt: new Date(game.created_at).getTime(),
    status: game.result,
    players: {
      white: {
        user: game.user_color === 'white' ? { name: '', id: '' } : { name: game.opponent_name, id: '' },
        rating: game.user_color === 'white' ? undefined : game.opponent_rating || undefined,
      },
      black: {
        user: game.user_color === 'black' ? { name: '', id: '' } : { name: game.opponent_name, id: '' },
        rating: game.user_color === 'black' ? undefined : game.opponent_rating || undefined,
      },
    },
    winner: game.result === 'win' ? game.user_color as 'white' | 'black' : undefined,
    clock: undefined,
  };
}

export function gamesListToLichessGames(list: GamesListResponseBackend): LichessGame[] {
  return list.items.map(gameToLichessGame);
}
import type { ProfileResponseBackend, LichessUser } from './types';

export function profileToLichessUser(profile: ProfileResponseBackend): LichessUser {
  return {
    id: profile.username,
    username: profile.username,
    perfs: profile.ratings,
    createdAt: profile.createdAt,
    seenAt: profile.seenAt,
    count: {
      all: 0,
      rated: 0,
      win: 0,
      loss: 0,
      draw: 0,
    },
    profile: {},
  };
}
