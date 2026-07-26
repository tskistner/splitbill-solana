import { RefreshCw } from 'lucide-react';
import { useState } from 'react';
import { useWallet } from '@solana/wallet-adapter-react';
import { Button } from '@/components/Button';
import { Card } from '@/components/Card';
import { LoadingSpinner } from '@/components/LoadingSpinner';
import { PaymentSuccess } from '@/components/PaymentSuccess';
import { usePayment } from '@/hooks/usePayment';
import { useSolPrice } from '@/hooks/useSolPrice';
import { useSplitBill } from '@/hooks/useSplitBill';
import { formatBrl, formatSol } from '@/utils/format';

export function SplitBillCard() {
  const [totalBrl, setTotalBrl] = useState('');
  const [peopleCount, setPeopleCount] = useState('2');
  const { connected } = useWallet();
  const { solPriceBrl, isLoading, error, refresh } = useSolPrice();
  const { result, validationError, isValid } = useSplitBill({
    totalBrl,
    peopleCount,
    solPriceBrl,
  });
  const { isPaying, paymentResult, payShare, resetPayment } = usePayment();

  const handlePay = async () => {
    if (!result) return;
    resetPayment();
    await payShare(result.perPersonSol);
  };

  return (
    <Card>
      <div className="space-y-5">
        <div>
          <h1 className="text-2xl font-bold text-slate-50">Dividir conta</h1>
          <p className="mt-1 text-sm text-slate-400">
            Informe o total em reais e quantas pessoas vão dividir. O app
            converte para SOL na cotação atual.
          </p>
        </div>

        <div className="grid gap-4 sm:grid-cols-2">
          <label className="block space-y-2">
            <span className="text-sm font-medium text-slate-300">
              Valor da conta (R$)
            </span>
            <input
              type="number"
              min="0"
              step="0.01"
              inputMode="decimal"
              value={totalBrl}
              onChange={(event) => setTotalBrl(event.target.value)}
              placeholder="120.00"
              className="w-full rounded-xl border border-slate-700 bg-slate-950 px-3 py-2.5 text-slate-50 outline-none ring-violet-500 focus:ring-2"
            />
          </label>

          <label className="block space-y-2">
            <span className="text-sm font-medium text-slate-300">
              Quantidade de pessoas
            </span>
            <input
              type="number"
              min="2"
              step="1"
              value={peopleCount}
              onChange={(event) => setPeopleCount(event.target.value)}
              className="w-full rounded-xl border border-slate-700 bg-slate-950 px-3 py-2.5 text-slate-50 outline-none ring-violet-500 focus:ring-2"
            />
          </label>
        </div>

        {validationError ? (
          <p className="text-sm text-red-400">{validationError}</p>
        ) : null}

        <div className="rounded-xl border border-slate-800 bg-slate-950/60 p-4">
          <div className="flex items-center justify-between gap-2">
            <p className="text-sm font-medium text-slate-300">Cotação SOL/BRL</p>
            <button
              type="button"
              onClick={() => void refresh()}
              className="inline-flex items-center gap-1 text-xs text-violet-300 hover:text-violet-200"
            >
              <RefreshCw className="h-3.5 w-3.5" />
              Atualizar
            </button>
          </div>
          {isLoading ? (
            <div className="mt-2">
              <LoadingSpinner label="Buscando cotação..." />
            </div>
          ) : error ? (
            <p className="mt-2 text-sm text-red-400">{error}</p>
          ) : solPriceBrl ? (
            <p className="mt-2 text-lg font-semibold text-slate-50">
              {formatBrl(solPriceBrl)} / SOL
            </p>
          ) : null}
        </div>

        {result ? (
          <div className="rounded-xl border border-violet-500/30 bg-violet-950/20 p-4">
            <p className="text-sm text-violet-200">Cada pessoa paga</p>
            <p className="mt-1 text-2xl font-bold text-slate-50">
              {formatBrl(result.perPersonBrl)}
            </p>
            <p className="mt-2 text-sm text-slate-300">
              Equivalente: {formatSol(result.perPersonSol)}
            </p>
          </div>
        ) : null}

        <Button
          className="w-full"
          isLoading={isPaying}
          disabled={!connected || !isValid || !result || isLoading || !!error}
          onClick={() => void handlePay()}
        >
          Pagar minha parte
        </Button>

        {!connected ? (
          <p className="text-center text-xs text-slate-400">
            Conecte a Phantom Wallet para pagar sua parte on-chain.
          </p>
        ) : null}

        {paymentResult ? <PaymentSuccess payment={paymentResult} /> : null}
      </div>
    </Card>
  );
}
