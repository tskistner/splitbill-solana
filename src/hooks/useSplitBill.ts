import { useMemo } from 'react';
import type { SplitBillResult } from '@/types';
import { calculateSplit } from '@/utils/split';
import { parsePeopleCount, parsePositiveNumber } from '@/utils/validation';

interface UseSplitBillParams {
  totalBrl: string;
  peopleCount: string;
  solPriceBrl: number | null;
}

interface UseSplitBillState {
  result: SplitBillResult | null;
  validationError: string | null;
  isValid: boolean;
}

export function useSplitBill({
  totalBrl,
  peopleCount,
  solPriceBrl,
}: UseSplitBillParams): UseSplitBillState {
  return useMemo(() => {
    const total = parsePositiveNumber(totalBrl);
    const people = parsePeopleCount(peopleCount);

    if (totalBrl.trim() && total === null) {
      return {
        result: null,
        validationError: 'Informe um valor da conta maior que zero.',
        isValid: false,
      };
    }

    if (peopleCount.trim() && people === null) {
      return {
        result: null,
        validationError: 'Quantidade mínima de pessoas: 2.',
        isValid: false,
      };
    }

    if (total === null || people === null || solPriceBrl === null) {
      return { result: null, validationError: null, isValid: false };
    }

    return {
      result: calculateSplit(total, people, solPriceBrl),
      validationError: null,
      isValid: true,
    };
  }, [totalBrl, peopleCount, solPriceBrl]);
}
