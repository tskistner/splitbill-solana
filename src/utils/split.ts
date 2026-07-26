import type { SplitBillResult } from '@/types';

export function calculateSplit(
  totalBrl: number,
  peopleCount: number,
  solPriceBrl: number,
): SplitBillResult {
  const perPersonBrl = totalBrl / peopleCount;
  const perPersonSol = perPersonBrl / solPriceBrl;

  return {
    perPersonBrl,
    perPersonSol,
    solPriceBrl,
  };
}
