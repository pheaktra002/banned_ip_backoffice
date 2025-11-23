import { useEffect } from 'react';
import { NumericFormat } from 'react-number-format';
import { useFieldArray, useFormContext } from 'react-hook-form';

import Box from '@mui/material/Box';
import Stack from '@mui/material/Stack';
import Divider from '@mui/material/Divider';
import Typography from '@mui/material/Typography';
import {
  Grid,
  Table,
  TableRow,
  TableBody,
  TableCell,
  TableHead,
  TextField,
  TableContainer,
} from '@mui/material';

import { fCurrency } from 'src/utils/format-number';
import { fromDatabase } from 'src/utils/format-time';

import Scrollbar from 'src/components/scrollbar';

import { TInvoiceItem } from 'src/types/invoice';

import InvoicePaymentHistory from './invoice-payment-history';

// ----------------------------------------------------------------------
interface GroupedItem {
  title: string;
  list: TInvoiceItem[];
}
// ----------------------------------------------------------------------

export default function InvoiceNewEditDetails() {
  const { control, setValue, watch } = useFormContext();

  const { fields }: { fields: any[] } = useFieldArray({
    control,
    name: 'items',
  });

  const values = watch();

  // const totalOnRow = values.items.map((item: TInvoiceItem) => item.finalPrice || 0);
  // const subTotal = sum(totalOnRow);
  // const totalAmount = (values.header?.totalAmountPaid || 0) + (values.header?.payAmount || 0);
  const totalAmountDue = (values.header.totalAmountDue || 0) - (values.header?.payAmount || 0);

  useEffect(() => {
    setValue('payAmount', values.header?.payAmount || 0);
  }, [setValue, values.header?.payAmount]);

  const renderTotal = (
    <Stack
      spacing={2}
      alignItems="flex-end"
      sx={{ mt: 3, textAlign: 'right', typography: 'body2' }}
    >
      <Stack direction="row">
        <Box sx={{ color: 'text.secondary' }}>Total Amount</Box>
        <Box sx={{ width: 160, typography: 'subtitle2' }}>
          {fCurrency(values.header.totalAmount) || '-'}
        </Box>
      </Stack>
      <Stack direction="row">
        <Box sx={{ color: 'text.secondary' }}> Total Amount Discount</Box>
        <Box sx={{ width: 160, typography: 'subtitle2' }}>- {fCurrency(values.header.discountAmount) || '-'}</Box>
      </Stack>

      {/* <Stack direction="row">
        <Box sx={{ color: 'text.secondary' }}>Total Discount</Box>
        <Box
          sx={{
            width: 160,
            ...(values.header?.discountAmount && { color: 'error.main' }),
          }}
        >
          {values.header?.discountAmount ? `- ${fCurrency(values.header.discountAmount)}` : '-'}
        </Box>
      </Stack> */}

      {/* <Stack direction="row" sx={{ typography: 'subtitle1', color: 'error.main' }}>
        <Box>Total Amount Paid</Box>
        <Box sx={{ width: 160 }}>{fCurrency(totalAmount) || '-'}</Box>
      </Stack> */}
      <Stack direction="row" sx={{ typography: 'subtitle1', color: 'error.main' }}>
        <Box>Total Amount Due</Box>
        <Box sx={{ width: 160 }}>{fCurrency(totalAmountDue) || '-'}</Box>
      </Stack>
    </Stack>
  );

  // Grouping function
  const groupByItemType = (items: TInvoiceItem[]): GroupedItem[] => {
    const grouped = items.reduce(
      (acc, item) => {
        const { itemType } = item;
        acc[itemType] = acc[itemType] || { title: itemType, list: [] };
        acc[itemType].list.push(item);
        return acc;
      },
      {} as { [key: string]: GroupedItem }
    );

    return Object.values(grouped);
  };

  // RenderList component
  const renderList = (
    <TableContainer>
      <Scrollbar>
        <Table sx={{ minWidth: 960, tableLayout: 'fixed' }}>
          <TableHead>
            <TableRow>
              <TableCell sx={{ width: '40%', typography: 'subtitle2', fontWeight: 'bold' }}>
                Items
              </TableCell>
              <TableCell sx={{ width: '20%', fontWeight: 'bold' }}>Date</TableCell>
              <TableCell sx={{ width: '10%', fontWeight: 'bold' }}>Qty</TableCell>
              <TableCell sx={{ width: '15%', fontWeight: 'bold' }} align="right">
                Unit Price($)
              </TableCell>
              <TableCell sx={{ width: '15%', fontWeight: 'bold' }} align="right">
                Discount Item($)
              </TableCell>
              <TableCell sx={{ width: '10%', fontWeight: 'bold' }} align="center">
                Total($)
              </TableCell>
            </TableRow>
          </TableHead>

          <TableBody>
            <TableRow>
              <TableCell style={{ paddingBottom: 0, paddingTop: 0 }} colSpan={6}>
                {groupByItemType(fields).map((item: GroupedItem, index: number) => (
                  <Box
                    key={index}
                    sx={{
                      my: 2,
                      p: 2,
                    }}
                  >
                    <Typography
                      variant="h6"
                      sx={{
                        mb: 1.5,
                        color: 'text.main',
                        fontWeight: 'medium',
                      }}
                    >
                      {item.title || 'Untitled'}
                    </Typography>

                    <Table
                      size="small"
                      aria-label={`purchases-${item.title}`}
                      sx={{
                        width: '100%',
                        tableLayout: 'fixed',
                        '& td, & th': {
                          borderColor: 'grey.200',
                        },
                      }}
                    >
                      <TableBody>
                        {item.list.map((subItem: TInvoiceItem, subIndex: number) => (
                          <TableRow
                            key={subIndex}
                            sx={{
                              '&:hover': {
                                bgcolor: 'action.hover',
                              },
                            }}
                          >
                            <TableCell sx={{ width: '2%', py: 1.5 }}>{subIndex + 1}</TableCell>
                            <TableCell sx={{ width: '28%', py: 1.5 }}>{subItem.itemName}</TableCell>
                            <TableCell sx={{ width: '20%', py: 1.5 }} align="center">
                              {fromDatabase(subItem.transactDate)}
                            </TableCell>
                            <TableCell sx={{ width: '10%', py: 1.5 }} align="right">
                              {subItem.quantity || 0}
                            </TableCell>
                            <TableCell sx={{ width: '15%', py: 1.5 }} align="right">
                              {fCurrency(subItem.unitPrice || 0) || '$0.00'}
                            </TableCell>
                            <TableCell sx={{ width: '15%', py: 1.5 }} align="right">
                              {fCurrency(subItem.discountAmount || 0) || '$0.00'}
                            </TableCell>
                            <TableCell sx={{ width: '10%', py: 1.5 }} align="right">
                              {fCurrency(subItem.finalPrice || 0) || '$0.00'}
                            </TableCell>
                          </TableRow>
                        ))}
                      </TableBody>
                    </Table>
                  </Box>
                ))}
              </TableCell>
            </TableRow>
          </TableBody>
        </Table>
      </Scrollbar>
    </TableContainer>
  );

  return (
    <Box sx={{ p: 3 }}>
      <Typography variant="h6" sx={{ color: 'text.disabled', mb: 3 }}>
        Details:
      </Typography>

      <Stack divider={<Divider flexItem sx={{ borderStyle: 'dashed' }} />} spacing={3}>
        {renderList}
      </Stack>

      <Divider sx={{ my: 3, borderStyle: 'dashed' }} />

      <Grid container>
        <Grid item xs={12} md={8} sx={{ py: 3 }}>
          <InvoicePaymentHistory title="Payment History" list={values.InvoicePaymentHistory} />
        </Grid>

        <Grid item xs={12} md={4}>
          <Stack
            spacing={2}
            justifyContent="flex-end"
            direction={{ xs: 'column', md: 'row' }}
            sx={{ width: 1 }}
          >
            {/* <RHFNumericField
              label={`Balance To Pay $(0 - ${values.header?.totalAmountDue})`}
              name="header.payAmount"
              type="number"
              maxValue={values.header?.totalAmountDue}
              sx={{ maxWidth: { md: 220 } }}
              inputProps={{
                inputMode: 'decimal',
                max: values.header?.totalAmountDue,
                step: '0.01', // allow decimal steps
              }}
              onKeyDown={(e: {
                target: HTMLInputElement;
                key: string;
                preventDefault: () => void;
              }) => {
                const allowedKeys = [
                  'Backspace',
                  'Delete',
                  'ArrowLeft',
                  'ArrowRight',
                  'Tab',
                  'Home',
                  'End',
                  '.', // allow decimal point
                ];
                if (!/[0-9.]/.test(e.key) && !allowedKeys.includes(e.key)) {
                  e.preventDefault();
                }
                // prevent multiple dots
                if (e.key === '.' && (e.target as HTMLInputElement).value.includes('.')) {
                  e.preventDefault();
                }
              }}
              rules={{
                required: 'Balance To Pay is required',
                pattern: {
                  value: /^\d+(\.\d{1,2})?$/,
                  message: 'Only numbers with up to 2 decimal places are allowed',
                },
                max: {
                  value: values.header?.totalAmountDue,
                  message: `Value cannot exceed ${values.header?.totalAmountDue}`,
                },
                min: {
                  value: 0,
                  message: 'Value must be greater than or equal to 0',
                },
              }}
            /> */}
            <NumericFormat
              label={`Balance To Pay $(0 - ${fCurrency(parseFloat(Number(values.header?.totalAmountDue || 0).toFixed(2)))})`}
              name="header.payAmount"
              prefix="$ "
              decimalSeparator="."
              thousandSeparator
              customInput={TextField}
              sx={{ maxWidth: { md: 220 } }}
              decimalScale={2}
              fixedDecimalScale={false}
              valueIsNumericString
              onValueChange={(event) => {
                setValue('header.payAmount', event.value, { shouldValidate: true });
              }}
              isAllowed={(event) => {
                const { floatValue } = event;
                const currentVal = Math.round((floatValue ?? 0) * 100) / 100;
                const maxVal = Math.round(Number(values.header?.totalAmountDue || 0) * 100) / 100;
                return currentVal <= maxVal;
              }}
              allowNegative={false}
            />
          </Stack>
          {renderTotal}
        </Grid>
        <Grid item xs={12}>
          <Typography variant="body2" sx={{ color: 'text.secondary' }}>
            Note: {values.header.notes}
          </Typography>
        </Grid>
      </Grid>
    </Box>
  );
}
