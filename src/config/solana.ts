import type { SolanaCluster } from '@/types';

const network = (import.meta.env.VITE_SOLANA_NETWORK ?? 'devnet') as SolanaCluster;

export const SOLANA_NETWORK: SolanaCluster = network;

export const RPC_URL =
  import.meta.env.VITE_RPC_URL ?? 'https://api.devnet.solana.com';

/** Carteira que recebe os pagamentos de cada participante (obrigatório via .env). */
export const RECEIVER_WALLET =
  import.meta.env.VITE_RECEIVER_WALLET?.trim() ?? '';

export const APP_NAME = 'SplitBill Solana';

export const EXPLORER_CLUSTER_PARAM =
  SOLANA_NETWORK === 'mainnet-beta' ? '' : `?cluster=${SOLANA_NETWORK}`;

export function getNetworkLabel(): string {
  return SOLANA_NETWORK === 'mainnet-beta' ? 'Mainnet' : 'Devnet';
}
