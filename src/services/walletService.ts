import { PublicKey } from '@solana/web3.js';

export function isValidPublicKey(address: string): boolean {
  if (!address.trim()) {
    return false;
  }

  try {
    const key = new PublicKey(address);
    return PublicKey.isOnCurve(key.toBytes());
  } catch {
    return false;
  }
}

export function truncateAddress(address: string, chars = 4): string {
  return `${address.slice(0, chars)}...${address.slice(-chars)}`;
}

export function isWalletReady(connected: boolean, connecting: boolean): boolean {
  return connected && !connecting;
}
