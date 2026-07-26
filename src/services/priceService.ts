import type { SolPriceResponse } from '@/types';

const COINGECKO_URL =
  'https://api.coingecko.com/api/v3/simple/price?ids=solana&vs_currencies=brl';

export async function fetchSolPriceInBrl(): Promise<number> {
  const response = await fetch(COINGECKO_URL);

  if (!response.ok) {
    throw new Error('Não foi possível obter a cotação do SOL.');
  }

  const data = (await response.json()) as SolPriceResponse;
  const price = data.solana?.brl;

  if (!price || price <= 0) {
    throw new Error('Cotação do SOL inválida.');
  }

  return price;
}
