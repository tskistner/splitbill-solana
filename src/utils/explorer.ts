import { EXPLORER_CLUSTER_PARAM } from '@/config/solana';

export function getTransactionExplorerUrl(signature: string): string {
  return `https://explorer.solana.com/tx/${signature}${EXPLORER_CLUSTER_PARAM}`;
}
