import {
  Connection,
  LAMPORTS_PER_SOL,
  PublicKey,
  SystemProgram,
  Transaction,
} from '@solana/web3.js';
import { RECEIVER_WALLET, RPC_URL } from '@/config/solana';
import { getTransactionExplorerUrl } from '@/utils/explorer';
import type { PaymentResult } from '@/types';

export function createConnection(): Connection {
  return new Connection(RPC_URL, 'confirmed');
}

export function getReceiverPublicKey(): PublicKey {
  return new PublicKey(RECEIVER_WALLET);
}

export async function buildTransferTransaction(
  connection: Connection,
  payer: PublicKey,
  amountSol: number,
): Promise<Transaction> {
  if (amountSol <= 0) {
    throw new Error('Valor em SOL deve ser maior que zero.');
  }

  const lamports = Math.round(amountSol * LAMPORTS_PER_SOL);
  if (lamports < 1) {
    throw new Error('Valor em SOL muito pequeno para transferência.');
  }

  const receiver = getReceiverPublicKey();
  const { blockhash, lastValidBlockHeight } =
    await connection.getLatestBlockhash('confirmed');

  const transaction = new Transaction({
    feePayer: payer,
    blockhash,
    lastValidBlockHeight,
  }).add(
    SystemProgram.transfer({
      fromPubkey: payer,
      toPubkey: receiver,
      lamports,
    }),
  );

  return transaction;
}

export async function confirmTransaction(
  connection: Connection,
  signature: string,
  blockhash: string,
  lastValidBlockHeight: number,
): Promise<void> {
  const confirmation = await connection.confirmTransaction(
    {
      signature,
      blockhash,
      lastValidBlockHeight,
    },
    'confirmed',
  );

  if (confirmation.value.err) {
    throw new Error('Transação rejeitada na rede Solana.');
  }
}

export async function sendSplitPayment(
  connection: Connection,
  payer: PublicKey,
  amountSol: number,
  sendTransaction: (
    transaction: Transaction,
    connection: Connection,
  ) => Promise<string>,
): Promise<PaymentResult> {
  const transaction = await buildTransferTransaction(
    connection,
    payer,
    amountSol,
  );

  const signature = await sendTransaction(transaction, connection);

  await confirmTransaction(
    connection,
    signature,
    transaction.recentBlockhash!,
    transaction.lastValidBlockHeight!,
  );

  return {
    signature,
    explorerUrl: getTransactionExplorerUrl(signature),
  };
}
