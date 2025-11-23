import { NumericFormat } from 'react-number-format';

import { Stack, Button, TableRow, TableCell, TextField, Typography } from '@mui/material';

import { fCurrency } from 'src/utils/format-number';

import { ApiLookUpTypesAutoComplete } from 'src/auth/types';

import Iconify from 'src/components/iconify';
import Required from 'src/components/customize/required';
import { RHFAutocomplete } from 'src/components/hook-form';

import { TPreInvoiceItem } from '../types';

// ----------------------------------------------------------------------

interface InvoiceItemRowProps {
  subItemIndex: number;
  globalItemIndex: number;
  currentItem: TPreInvoiceItem;
  items: TPreInvoiceItem[];
  listService: { id: string; value: string; unitPrice: number }[];
  onSelectService: (
    index: number,
    newValue:
      | NonNullable<string | ApiLookUpTypesAutoComplete>
      | (string | ApiLookUpTypesAutoComplete)[]
      | null
  ) => void;
  onChangeQuantity: (quantity: number, index: number) => void;
  onChangeDiscount: (discountValue: number, index: number) => void;
  onRemove: (fieldId: string) => void;
}

export default function InvoiceItemRow({
  subItemIndex,
  globalItemIndex,
  currentItem,
  items,
  listService,
  onSelectService,
  onChangeQuantity,
  onChangeDiscount,
  onRemove,
}: InvoiceItemRowProps) {
  return (
    <TableRow key={currentItem.id}>
      <TableCell sx={{ width: '2%', py: 1.5 }}>{subItemIndex + 1}</TableCell>

      {/* Service Name */}
      <TableCell sx={{ width: '33%', py: 1.5 }}>
        {currentItem.fieldType === 'select' ? (
          <RHFAutocomplete
            name={`items[${globalItemIndex}].itemName`}
            label={<Required title="Service" />}
            fullWidth
            size="small"
            options={listService as any}
            getOptionLabel={(option: any) =>
              typeof option === 'object' && option?.value ? option.value : ''
            }
            isOptionEqualToValue={(option: any, value: any) => option?.id === value?.id}
            onChange={(_event: any, newValue: any) => onSelectService(globalItemIndex, newValue)}
            value={currentItem?.itemName || null}
          />
        ) : (
          <>
            {typeof currentItem?.itemName === 'object' && currentItem?.itemName?.value
              ? currentItem.itemName.value
              : currentItem?.itemName || ''}
          </>
        )}
      </TableCell>

      {/* Quantity */}
      <TableCell sx={{ width: '15%', py: 1.5 }} align="center">
        {currentItem.fieldType === 'select' ? (
          <NumericFormat
            label="Qty"
            name={`items[${globalItemIndex}].quantity`}
            thousandSeparator
            customInput={TextField}
            sx={{ maxWidth: { md: 220 } }}
            size="small"
            decimalScale={2}
            fixedDecimalScale={false}
            valueIsNumericString
            onValueChange={(values) => {
              const newValue: number = Number(values.value);
              onChangeQuantity(newValue, globalItemIndex);
            }}
            defaultValue={1}
            allowNegative={false}
            isAllowed={(values) => {
              const { floatValue } = values;
              const maxValue = 1;
              return (floatValue ?? 1) >= maxValue;
            }}
          />
        ) : (
          currentItem.quantity
        )}
      </TableCell>

      {/* Unit Price */}
      <TableCell sx={{ width: '15%', py: 1.5 }} align="center">
        {fCurrency(currentItem?.unitPrice || 0)}
      </TableCell>

      {/* Discount */}
      <TableCell sx={{ width: '20%', py: 1.5 }} align="right">
        <NumericFormat
          label={`($0 - ${fCurrency((currentItem?.quantity || 0) * (currentItem?.unitPrice || 0))})`}
          name={`items[${globalItemIndex}].discountAmount`}
          prefix="$ "
          decimalSeparator="."
          thousandSeparator
          customInput={TextField}
          sx={{ maxWidth: { md: 220 } }}
          size="small"
          decimalScale={2}
          fixedDecimalScale={false}
          valueIsNumericString
          onValueChange={(values) => {
            const newValue: number = Number.parseFloat(String(values.value || '0'));
            onChangeDiscount(newValue, globalItemIndex);
          }}
          isAllowed={(values) => {
            const { floatValue } = values;
            const itemQuantity = items[globalItemIndex]?.quantity || 0;
            const itemUnitPrice = items[globalItemIndex]?.unitPrice || 0;
            const maxValue = Number(itemQuantity * itemUnitPrice || 0);
            const roundedFloatValue = Math.round((floatValue ?? 0) * 100) / 100;
            const roundedMaxValue = Math.round(maxValue * 100) / 100;
            return roundedFloatValue <= roundedMaxValue;
          }}
          allowNegative={false}
        />
      </TableCell>

      {/* Total & Remove Button */}
      <TableCell sx={{ width: '5%', py: 1.5 }} align="right">
        <Stack direction="column" spacing={1} alignItems="center">
          <Typography>{fCurrency(currentItem?.totalPrice || 0)}</Typography>
          {currentItem.fieldType === 'select' && currentItem.fieldId && (
            <Button
              size="small"
              color="error"
              startIcon={<Iconify icon="solar:trash-bin-trash-bold" />}
              onClick={() => {
                if (currentItem.fieldId) {
                  onRemove(currentItem.fieldId);
                }
              }}
            >
              Remove
            </Button>
          )}
        </Stack>
      </TableCell>
    </TableRow>
  );
}

