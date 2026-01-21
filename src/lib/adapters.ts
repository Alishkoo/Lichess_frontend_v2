import type { GameResponseBackend, GamesListResponseBackend, LichessGame } from './types';

export function gameToLichessGame(game: GameResponseBackend): LichessGame {
  let clock;
  if (game.time_control) {
    const [min, inc] = game.time_control.split('+').map(Number);
    if (!isNaN(min) && !isNaN(inc)) {
      clock = { initial: min * 60, increment: inc };
    }
  }

  
  const whiteUser = { name: game.opponent_name, id: '' };
  const blackUser = { name: 'Вы', id: '' };
  const whiteRating = game.opponent_rating || undefined;
  const blackRating = undefined; 

  
  let winner: 'white' | 'black' | undefined = undefined;
  if (game.result === 'win') winner = 'black';
  else if (game.result === 'loss') winner = 'white';


  return {
    id: game.id,
    rated: game.perf_type !== 'correspondence',
    variant: game.perf_type,
    speed: game.perf_type,
    perf: game.perf_type,
    createdAt: new Date(game.created_at).getTime(),
    lastMoveAt: new Date(game.created_at).getTime(),
    status:
      game.result === 'win' ? 'Победа' :
      game.result === 'loss' ? 'Проигрыш' :
      game.result === 'draw' ? 'Ничья' :
      game.result,
    players: {
      white: {
        user: whiteUser,
        rating: whiteRating,
      },
      black: {
        user: blackUser,
        rating: blackRating,
      },
    },
    winner,
  };
}

export function gamesListToLichessGames(list: GamesListResponseBackend): LichessGame[] {
  return list.items.map(gameToLichessGame);
}
import type { ProfileResponseBackend, LichessUser} from './types';

export function profileToLichessUser(
  profile: ProfileResponseBackend,
  gamesList?: GamesListResponseBackend
): LichessUser {
  
  let all = 0, win = 0, loss = 0, draw = 0, rated = 0;
  if (gamesList) {
    all = gamesList.total;
    for (const g of gamesList.items) {
      if (g.result === 'win') win++;
      else if (g.result === 'loss') loss++;
      else if (g.result === 'draw') draw++;
      if (g.perf_type !== 'correspondence') rated++;
    }
  }
  return {
    id: profile.username,
    username: profile.username,
    perfs: profile.ratings,
    createdAt: profile.createdAt,
    seenAt: profile.seenAt,
    count: {
      all,
      rated,
      win,
      loss,
      draw,
    },
    profile: {},
  };
}
