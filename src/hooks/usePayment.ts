import { useCallback, useState } from 'react';
import { useConnection, useWallet } from '@solana/wallet-adapter-react';
import { createConnection, sendSplitPayment } from '@/services/solanaService';
import { isValidPublicKey } from '@/services/walletService';
import { RECEIVER_WALLET } from '@/config/solana';
import type { PaymentResult } from '@/types';
import { useToast } from '@/hooks/useToast';

interface UsePaymentState {
  isPaying: boolean;
  paymentResult: PaymentResult | null;
  payShare: (amountSol: number) => Promise<void>;
  resetPayment: () => void;
}

export function usePayment(): UsePaymentState {
  const { connection } = useConnection();
  const { publicKey, sendTransaction, connected } = useWallet();
  const { showToast } = useToast();
  const [isPaying, setIsPaying] = useState(false);
  const [paymentResult, setPaymentResult] = useState<PaymentResult | null>(
    null,
  );

  const resetPayment = useCallback(() => {
    setPaymentResult(null);
  }, []);

  const payShare = useCallback(
    async (amountSol: number) => {
      if (!connected || !publicKey) {
        showToast('Conecte sua carteira Phantom', 'error');
        return;
      }

      if (!RECEIVER_WALLET || !isValidPublicKey(RECEIVER_WALLET)) {
        showToast(
          'Configure VITE_RECEIVER_WALLET com uma carteira Solana válida.',
          'error',
        );
        return;
      }

      setIsPaying(true);
      try {
        const activeConnection = connection ?? createConnection();
        const result = await sendSplitPayment(
          activeConnection,
          publicKey,
          amountSol,
          sendTransaction,
        );
        setPaymentResult(result);
        showToast('Pagamento realizado', 'success');
      } catch (err) {
        const message =
          err instanceof Error ? err.message : 'Falha ao enviar pagamento.';
        showToast('Erro no pagamento', 'error', message);
      } finally {
        setIsPaying(false);
      }
    },
    [connected, publicKey, connection, sendTransaction, showToast],
  );

  return { isPaying, paymentResult, payShare, resetPayment };
}
