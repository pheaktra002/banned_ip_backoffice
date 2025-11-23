import { NumericFormat } from 'react-number-format';
import { Controller, useFormContext } from 'react-hook-form';

import { TextField } from '@mui/material';

import { fCurrency } from 'src/utils/format-number';

// ----------------------------------------------------------------------

interface InvoicePaymentFieldsProps {
  subTotal: number;
  isFreePaymentMethod: () => boolean;
}

export default function InvoicePaymentFields({
  subTotal,
  isFreePaymentMethod,
}: InvoicePaymentFieldsProps) {
  const { control, watch } = useFormContext();

  const discountAmount = watch('header.discountAmount') || 0;

  return (
    <>
      {/* Discount Field */}
      <Controller
        name="header.discountAmount"
        control={control}
        render={({ field: { onChange, value, ...field } }) => (
          <NumericFormat
            {...field}
            label={`Discount ($0 - ${fCurrency(subTotal)})`}
            prefix="$ "
            decimalSeparator="."
            thousandSeparator
            customInput={TextField}
            sx={{ maxWidth: { md: 220 } }}
            decimalScale={2}
            fixedDecimalScale={false}
            valueIsNumericString
            value={isFreePaymentMethod() ? subTotal : (value || '')}
            onValueChange={(values) => {
              onChange(values.floatValue || 0);
            }}
            isAllowed={(values) => {
              const { floatValue } = values;
              // Allow empty input or values <= subTotal
              if (floatValue === undefined) return true;
              return floatValue <= subTotal;
            }}
            allowNegative={false}
            disabled={isFreePaymentMethod()}
          />
        )}
      />

      {/* Balance To Pay Field */}
      <Controller
        name="header.payAmount"
        control={control}
        render={({ field: { onChange, value, ...field } }) => (
          <NumericFormat
            {...field}
            label={`Balance To Pay ($0 - ${fCurrency(subTotal - discountAmount)})`}
            prefix="$ "
            decimalSeparator="."
            thousandSeparator
            customInput={TextField}
            sx={{ maxWidth: { md: 220 } }}
            decimalScale={2}
            fixedDecimalScale={false}
            valueIsNumericString
            value={isFreePaymentMethod() ? 0 : (value || '')}
            onValueChange={(values) => {
              onChange(values.floatValue || 0);
            }}
            isAllowed={(values) => {
              const { floatValue } = values;
              // Allow empty input
              if (floatValue === undefined) return true;
              const maxAmount = subTotal - discountAmount;
              return floatValue <= maxAmount && floatValue >= 0;
            }}
            allowNegative={false}
            disabled={isFreePaymentMethod()}
          />
        )}
      />
    </>
  );
}

