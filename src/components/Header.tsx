import { WalletMultiButton } from '@solana/wallet-adapter-react-ui';
import { useWallet } from '@solana/wallet-adapter-react';
import { Coins } from 'lucide-react';
import { APP_NAME } from '@/config/solana';
import { getNetworkLabel } from '@/config/solana';
import { LoadingSpinner } from '@/components/LoadingSpinner';
import { truncateAddress } from '@/services/walletService';

export function Header() {
  const { connecting, connected, publicKey } = useWallet();
  const network = getNetworkLabel();

  return (
    <header className="relative z-50 border-b border-slate-800 bg-slate-950/80 backdrop-blur">
      <div className="mx-auto flex max-w-3xl items-center justify-between gap-4 px-4 py-4">
        <div className="flex items-center gap-3">
          <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-violet-600/20 text-violet-400">
            <Coins className="h-5 w-5" />
          </div>
          <div>
            <p className="text-base font-semibold text-slate-50">{APP_NAME}</p>
            <p className="text-xs text-slate-400">Divida contas e pague em SOL</p>
          </div>
        </div>

        <div className="flex flex-col items-end gap-2 sm:flex-row sm:items-center">
          <span className="rounded-full border border-slate-700 px-2.5 py-1 text-xs text-slate-300">
            {network}
          </span>
          {connecting ? <LoadingSpinner label="Conectando..." /> : null}
          {connected && publicKey ? (
            <span className="hidden text-xs text-slate-400 sm:inline">
              {truncateAddress(publicKey.toBase58())}
            </span>
          ) : null}
          <WalletMultiButton className="!rounded-xl !bg-violet-600 !font-semibold hover:!bg-violet-500" />
        </div>
      </div>
    </header>
  );
}
