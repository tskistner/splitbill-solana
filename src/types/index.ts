export type SolanaCluster = 'devnet' | 'mainnet-beta' | 'testnet';

export interface SplitBillForm {
  totalBrl: string;
  peopleCount: string;
}

export interface SplitBillResult {
  perPersonBrl: number;
  perPersonSol: number;
  solPriceBrl: number;
}

export interface PaymentResult {
  signature: string;
  explorerUrl: string;
}

export type ToastVariant = 'success' | 'error' | 'info';

export interface ToastMessage {
  id: string;
  title: string;
  description?: string;
  variant: ToastVariant;
}

export interface SolPriceResponse {
  solana: {
    brl: number;
  };
}
