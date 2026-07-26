import { useCallback, useEffect, useState } from 'react';
import { fetchSolPriceInBrl } from '@/services/priceService';

interface UseSolPriceState {
  solPriceBrl: number | null;
  isLoading: boolean;
  error: string | null;
  refresh: () => Promise<void>;
}

export function useSolPrice(): UseSolPriceState {
  const [solPriceBrl, setSolPriceBrl] = useState<number | null>(null);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  const refresh = useCallback(async () => {
    setIsLoading(true);
    setError(null);
    try {
      const price = await fetchSolPriceInBrl();
      setSolPriceBrl(price);
    } catch (err) {
      const message =
        err instanceof Error ? err.message : 'Erro ao buscar cotação.';
      setError(message);
      setSolPriceBrl(null);
    } finally {
      setIsLoading(false);
    }
  }, []);

  useEffect(() => {
    void refresh();
  }, [refresh]);

  return { solPriceBrl, isLoading, error, refresh };
}
