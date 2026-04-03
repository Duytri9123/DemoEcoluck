import { useState, useEffect, useCallback } from 'react';
import type { Ticket } from '../types';
import { ticketService } from '../services';

export function useTickets(userId: string) {
  const [tickets, setTickets] = useState<Ticket[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  const refresh = useCallback(async () => {
    setLoading(true);
    setError(null);
    try {
      const data = await ticketService.getTickets(userId);
      setTickets(data);
    } catch (e) {
      setError(e instanceof Error ? e.message : 'Lỗi tải vé');
    } finally {
      setLoading(false);
    }
  }, [userId]);

  useEffect(() => {
    refresh();
  }, [refresh]);

  return { tickets, loading, error, refresh };
}
