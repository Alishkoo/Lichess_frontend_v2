import { useState, useEffect } from 'react';
import { gamesService } from '../api/games';
import { gamesListToLichessGames } from '../lib/adapters';
import type { LichessGame } from '../lib/types';

async function waitForSync(taskId: string, interval = 1000, timeout = 60000) {
  const start = Date.now();
  while (true) {
    const status = await gamesService.getSyncStatus(taskId);
    if (status.state === 'SUCCESS') return true;
    if (status.state === 'FAILURE') throw new Error(status.message || 'Sync failed');
    if (Date.now() - start > timeout) throw new Error('Sync timeout');
    await new Promise(res => setTimeout(res, interval));
  }
}

export function useGames(limit: number = 20, perfType?: string) {
  const [games, setGames] = useState<LichessGame[]>([]);
  const [total, setTotal] = useState(0);
  const [currentPage, setCurrentPage] = useState(1);
  const [totalPages, setTotalPages] = useState(0);
  const [loading, setLoading] = useState(true);
  const [isInitialLoad, setIsInitialLoad] = useState(true);
  const [isSyncing, setIsSyncing] = useState(false);
  const [error, setError] = useState<string | null>(null);

  // Загружает все страницы и возвращает полный массив игр
  const loadAllGames = async () => {
    try {
      setLoading(true);
      setError(null);
      // Сначала получаем первую страницу, чтобы узнать total/pages
      const first = await gamesService.getGames(1, limit, perfType);
      let allGames = [...first.items];
      setTotal(first.total);
      setCurrentPage(1);
      setTotalPages(first.pages);
      // Если страниц больше одной, грузим остальные
      const promises = [];
      for (let page = 2; page <= first.pages; page++) {
        promises.push(gamesService.getGames(page, limit, perfType));
      }
      if (promises.length) {
        const results = await Promise.all(promises);
        for (const res of results) {
          allGames.push(...res.items);
        }
      }
      setGames(gamesListToLichessGames({ ...first, items: allGames }));
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Failed to load games');
    } finally {
      setLoading(false);
      setIsInitialLoad(false);
    }
  };


  useEffect(() => {
    const fetchOrSync = async () => {
      setIsInitialLoad(true);
      setIsSyncing(false);
      setError(null);
      setGames([]);
      try {
        // Пробуем загрузить все игры
        await loadAllGames();
        // Если ничего не пришло — запускаем sync
        if (games.length === 0) {
          setIsSyncing(true);
          const syncRes = await gamesService.syncGames();
          await waitForSync(syncRes.task_id);
          await loadAllGames();
        }
      } catch (e) {
        setError(e instanceof Error ? e.message : 'Failed to sync/load games');
      } finally {
        setIsSyncing(false);
        setIsInitialLoad(false);
      }
    };
    fetchOrSync();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [perfType]);

  return {
    games,
    total,
    currentPage,
    totalPages,
    loading,
    isInitialLoad,
    isSyncing,
    error,
    refetch: loadAllGames,
  };
}
