import sum from 'lodash/sum';
import { useMemo, useCallback } from 'react';

import { TPreInvoiceItem } from '../types';

// ----------------------------------------------------------------------

interface UseInvoiceCalculationsProps {
  items: TPreInvoiceItem[];
  discountAmount: number;
  payAmount: number;
  paymentMethod: string;
}

export function useInvoiceCalculations({
  items,
  discountAmount,
  payAmount,
  paymentMethod,
}: UseInvoiceCalculationsProps) {
  // Calculate subtotal - compute directly without memoization
  // This ensures it recalculates on every render when items change
  const subTotal = (() => {
    if (!items || items.length === 0) return 0;
    const totalOnRow = items.map((item: TPreInvoiceItem) => Number(item.totalPrice) || 0);
    return Number(sum(totalOnRow)) || 0;
  })();

  // Check if payment method is a free payment type
  // This uses a simple contains check for "free" in the payment method name
  // More flexible than exact string matching - works with "Free of Charge", "FREE", "Free", etc.
  const isFreePaymentMethod = useCallback(
    (): boolean => {
      if (!paymentMethod) return false;
      return paymentMethod.toLowerCase().includes('free');
    },
    [paymentMethod]
  );

  // Calculate amount due with exact decimal amounts
  const amountDue = useMemo(() => {
    // If payment method is free, amount due should be 0
    if (isFreePaymentMethod()) {
      return 0;
    }

    const calculated = subTotal - (discountAmount || 0) - (payAmount || 0);
    return calculated;
  }, [subTotal, discountAmount, payAmount, isFreePaymentMethod]);

  return {
    subTotal,
    amountDue,
    isFreePaymentMethod,
  };
}

