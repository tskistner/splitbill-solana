import { ExternalLink } from 'lucide-react';
import { Card } from '@/components/Card';
import type { PaymentResult } from '@/types';

interface PaymentSuccessProps {
  payment: PaymentResult;
}

export function PaymentSuccess({ payment }: PaymentSuccessProps) {
  return (
    <Card className="border-emerald-500/30 bg-emerald-950/20">
      <p className="text-lg font-semibold text-emerald-300">
        Pagamento realizado
      </p>
      <p className="mt-2 break-all text-xs text-slate-300">
        Signature: {payment.signature}
      </p>
      <a
        href={payment.explorerUrl}
        target="_blank"
        rel="noreferrer"
        className="mt-4 inline-flex items-center gap-2 text-sm font-medium text-violet-300 hover:text-violet-200"
      >
        Ver no Solana Explorer
        <ExternalLink className="h-4 w-4" />
      </a>
    </Card>
  );
}
