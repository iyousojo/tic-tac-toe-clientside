import { useState, useEffect } from 'react';
import gameApiService from '../services/gameApiService';

export function useHistory() {
  const [games, setGames]       = useState([]);
  const [stats, setStats]       = useState([]);
  const [pagination, setPagination] = useState(null);
  const [page, setPage]         = useState(1);
  const [loading, setLoading]   = useState(false);
  const [error, setError]       = useState(null);

  useEffect(() => {
    let cancelled = false;
    setLoading(true);
    setError(null);

    Promise.all([
      gameApiService.getHistory(page, 10),
      gameApiService.getStats(),
    ])
      .then(([historyRes, statsRes]) => {
        if (!cancelled) {
          setGames(historyRes.data);
          setPagination(historyRes.pagination);
          setStats(statsRes.data);
        }
      })
      .catch((err) => {
        if (!cancelled) setError(err.message);
      })
      .finally(() => {
        if (!cancelled) setLoading(false);
      });

    return () => { cancelled = true; };
  }, [page]);

  return { games, stats, pagination, page, setPage, loading, error };
}
