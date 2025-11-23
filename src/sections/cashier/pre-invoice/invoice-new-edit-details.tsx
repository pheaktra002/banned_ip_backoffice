import uuid from 'react-uuid';
import { useMemo, useEffect, useCallback } from 'react';
import { useWatch, useFieldArray, useFormContext } from 'react-hook-form';

import Box from '@mui/material/Box';
import Stack from '@mui/material/Stack';
import Button from '@mui/material/Button';
import Divider from '@mui/material/Divider';
import Typography from '@mui/material/Typography';

import { endpoints } from 'src/utils/axios';

import { useLookup } from 'src/api/lookup/use-lookup';
import { ApiServiceLookUp, ApiLookUpTypesAutoComplete } from 'src/auth/types';

import Iconify from 'src/components/iconify';
import { RHFTextField } from 'src/components/hook-form';

import { ItemType } from 'src/types/item-type';
import { TServiceLookUp } from 'src/types/service';

import { GroupedItem, TPreInvoiceItem } from './types';
import InvoiceItemsTable from './components/invoice-items-table';
import InvoiceTotalDisplay from './components/invoice-total-display';
import InvoicePaymentFields from './components/invoice-payment-fields';
import { useInvoiceCalculations } from './hooks/use-invoice-calculations';

// ----------------------------------------------------------------------

interface InvoiceNewEditDetailsProps {
  membership: string;
}

// ----------------------------------------------------------------------

export default function InvoiceNewEditDetails({ membership }: InvoiceNewEditDetailsProps) {
  const { data: lookupService } = useLookup(`${endpoints.service.membershipLookup(membership)}`);

  const tmpListService = useMemo(
    () => (Array.isArray(lookupService?.data) ? lookupService.data : []),
    [lookupService?.data]
  );

  const listService = useMemo(
    () =>
      tmpListService.map((item: ApiServiceLookUp) => ({
        id: String(item.id),
        value: item.name,
        unitPrice: item.unitPrice,
      })),
    [tmpListService]
  );

  const { control, setValue, watch, trigger } = useFormContext();

  const { fields, append, remove } = useFieldArray({
    control,
    name: 'items',
  });

  // Use useWatch for better reactivity with field arrays
  const watchedItems = useWatch({ control, name: 'items' });
  const watchedDiscountAmount = useWatch({ control, name: 'header.discountAmount' });
  const watchedPayAmount = useWatch({ control, name: 'header.payAmount' });
  const watchedPaymentMethod = useWatch({ control, name: 'header.paymentMethod' });

  // Memoize the items array to avoid creating new array references
  const items = useMemo(() => watchedItems || [], [watchedItems]);
  const discountAmount = watchedDiscountAmount || 0;
  const payAmount = watchedPayAmount || 0;
  const paymentMethod = watchedPaymentMethod || '';

  // Use custom hook for calculations
  const { subTotal, amountDue, isFreePaymentMethod } = useInvoiceCalculations({
    items,
    discountAmount,
    payAmount,
    paymentMethod,
  });

  // Add new item handler
  const handleAddItem = useCallback(() => {
    const newItem: TPreInvoiceItem = {
      id: uuid(),
      invoiceId: null,
      itemName: null,
      quantity: 1,
      unitPrice: 0,
      discountAmount: 0,
      totalPrice: 0,
      fieldType: 'select',
      isAddOn: true,
      itemType: ItemType.SERVICE,
    };
    append(newItem);
  }, [append]);

  const handleRemove = useCallback(
    (fieldId: string) => {
      const index = fields.findIndex((field) => field.id === fieldId);
      if (index !== -1) {
        remove(index);
      }
    },
    [remove, fields]
  );

  // Grouping function
  const groupByItemType = useCallback((invoiceItems: TPreInvoiceItem[]): GroupedItem[] => {
    const grouped = invoiceItems.reduce(
      (acc, item) => {
        const { itemType } = item;
        acc[itemType] = acc[itemType] || { title: itemType, list: [] };
        acc[itemType].list.push(item);
        return acc;
      },
      {} as { [key: string]: GroupedItem }
    );

    return Object.values(grouped);
  }, []);

  // Calculate global indices for grouped items
  // Map fields to items with React Hook Form field IDs for proper removal
  const itemsWithFieldIds = useMemo(() => {
    if (!items || items.length === 0) return [];

    return fields.map((field, index) => {
      const item = items[index];
      if (!item) {
        console.warn(`Item at index ${index} is undefined`);
        return null;
      }
      return {
        ...item,
        fieldId: field.id, // React Hook Form's internal field ID
      };
    }).filter(Boolean) as TPreInvoiceItem[];
  }, [fields, items]);

  const groupedItems = useMemo(
    () => groupByItemType(itemsWithFieldIds as unknown as TPreInvoiceItem[]),
    [itemsWithFieldIds, groupByItemType]
  );

  const itemIndexMap = useMemo(() => {
    const map = new Map<string, number>();
    itemsWithFieldIds.forEach((item, originalIndex) => {
      // Use fieldId (React Hook Form's ID) as the key
      if (item.fieldId) {
        map.set(item.fieldId, originalIndex);
      }
    });
    return map;
  }, [itemsWithFieldIds]);

  const handleSelectService = useCallback(
    (
      index: number,
      newValue:
        | NonNullable<string | ApiLookUpTypesAutoComplete>
        | (string | ApiLookUpTypesAutoComplete)[]
        | null
    ) => {
      if (!newValue || Array.isArray(newValue)) {
        setValue(`items[${index}].itemName`, null, { shouldValidate: true });
        setValue(`items[${index}].unitPrice`, 0, { shouldValidate: true });
        setValue(`items[${index}].totalPrice`, 0, { shouldValidate: true });
        trigger([
          `items[${index}].itemName`,
          `items[${index}].unitPrice`,
          `items[${index}].totalPrice`,
        ]);
        return;
      }

      const selectedOption =
        typeof newValue === 'string' ? listService.find((opt) => opt.value === newValue) : newValue;

      if (selectedOption?.id) {
        setValue(`items[${index}].itemName`, selectedOption, { shouldValidate: true });
        // Set the item id to the service id
        setValue(`items[${index}].id`, selectedOption.id, { shouldValidate: true });

        const selectedService = tmpListService.find(
          (service: TServiceLookUp) => service.id === selectedOption.id
        );
        if (!selectedService) {
          console.warn(`Service with ID ${selectedOption.id} not found in tmpListService`);
          setValue(`items[${index}].unitPrice`, 0, { shouldValidate: true });
          setValue(`items[${index}].totalPrice`, 0, { shouldValidate: true });
          trigger([`items[${index}].unitPrice`, `items[${index}].totalPrice`]);
          return;
        }

        const unitPrice = selectedService.unitPrice || 0;
        const quantity = watch(`items[${index}].quantity`) || 1;

        setValue(`items[${index}].unitPrice`, unitPrice, { shouldValidate: true });
        setValue(`items[${index}].totalPrice`, quantity * unitPrice, { shouldValidate: true });
        trigger([
          `items[${index}].id`,
          `items[${index}].itemName`,
          `items[${index}].unitPrice`,
          `items[${index}].totalPrice`,
        ]);
      }
    },
    [listService, setValue, trigger, watch, tmpListService]
  );

  // Handle quantity change
  const handleChangeQuantity = useCallback(
    (quantity: number, index: number) => {
      const unitPrice = watch(`items[${index}].unitPrice`) || 0;
      const itemDiscount = watch(`items[${index}].discountAmount`) || 0;
      const totalPrice = quantity * unitPrice - itemDiscount;
      setValue(`items[${index}].quantity`, quantity, { shouldValidate: true });
      setValue(`items[${index}].totalPrice`, totalPrice, { shouldValidate: true });
      trigger([`items[${index}].quantity`, `items[${index}].totalPrice`]);
    },
    [setValue, watch, trigger]
  );

  // Handle discount change
  const handleChangeDiscount = useCallback(
    (discountValue: number, index: number) => {
      if (!Number.isNaN(discountValue)) {
        const quantity = watch(`items[${index}].quantity`) || 1;
        const unitPrice = watch(`items[${index}].unitPrice`) || 0;
        const newTotalPrice = quantity * unitPrice - discountValue;
        setValue(`items[${index}].discountAmount`, discountValue, { shouldValidate: true });
        setValue(`items[${index}].totalPrice`, newTotalPrice, { shouldValidate: true });
        trigger([`items[${index}].discountAmount`, `items[${index}].totalPrice`]);
      }
    },
    [setValue, watch, trigger]
  );

  // Optimize useEffect to prevent infinite loops
  // Create a stable dependency key based on item values that affect totalPrice
  const itemDependencyKey = useMemo(
    () =>
      items
        .map((item: TPreInvoiceItem) => `${item.quantity}-${item.unitPrice}-${item.discountAmount || 0}`)
        .join('|'),
    [items]
  );

  // Calculate and update totalPrice for all items
  useEffect(() => {
    if (!items || items.length === 0) return;

    let hasChanges = false;
    const updates: Array<{ index: number; value: number }> = [];

    items.forEach((item: TPreInvoiceItem, index: number) => {
      // Ensure we have valid numbers
      const quantity = Number(item.quantity) || 0;
      const unitPrice = Number(item.unitPrice) || 0;
      const itemDiscount = Number(item.discountAmount) || 0;

      const expectedTotalPrice = quantity * unitPrice - itemDiscount;
      const currentTotalPrice = Number(item.totalPrice) || 0;

      // Update if there's a difference OR if current totalPrice is 0 but should be calculated
      if (currentTotalPrice !== expectedTotalPrice || (currentTotalPrice === 0 && quantity > 0 && unitPrice > 0)) {
        hasChanges = true;
        updates.push({ index, value: expectedTotalPrice });
      }
    });

    if (hasChanges) {
      updates.forEach(({ index, value }) => {
        setValue(`items[${index}].totalPrice`, value, { shouldValidate: false });
      });
    }
  }, [itemDependencyKey, items, setValue]);

  // Sync discount and payAmount when payment method changes to "Free of Charge"
  useEffect(() => {
    if (isFreePaymentMethod()) {
      // Set discount to subtotal and payAmount to 0 for "Free of Charge"
      // Use exact amount without rounding
      setValue('header.discountAmount', subTotal, { shouldValidate: true });
      setValue('header.payAmount', 0, { shouldValidate: true });
    }
  }, [paymentMethod, subTotal, isFreePaymentMethod, setValue]);

  return (
    <Box sx={{ p: 3 }}>
      <Typography variant="h6" sx={{ color: 'text.disabled', mb: 3 }}>
        Details:
      </Typography>

      <Stack divider={<Divider flexItem sx={{ borderStyle: 'dashed' }} />} spacing={3}>
        <InvoiceItemsTable
          groupedItems={groupedItems}
          items={items}
          itemIndexMap={itemIndexMap}
          listService={listService}
          onSelectService={handleSelectService}
          onChangeQuantity={handleChangeQuantity}
          onChangeDiscount={handleChangeDiscount}
          onRemove={handleRemove}
        />
      </Stack>

      <Divider sx={{ my: 3, borderStyle: 'dashed' }} />

      <Stack
        spacing={3}
        direction={{ xs: 'column', md: 'row' }}
        alignItems={{ xs: 'flex-end', md: 'center' }}
      >
        <Stack
          spacing={{ xs: 2, md: 3 }}
          direction="column"
          justifyContent="flex-start"
          sx={{ width: { xs: '100%', md: '50%' } }}
        >
          <Button
            color="primary"
            startIcon={<Iconify icon="mingcute:add-line" />}
            onClick={handleAddItem}
            sx={{ flexShrink: 0, width: 'fit-content' }}
            variant="outlined"
          >
            Add Item
          </Button>
          <RHFTextField
            name="header.notes"
            label="Remark"
            multiline
            rows={4}
            fullWidth
            sx={{ flexGrow: 1 }}
            rules={{
              maxLength: {
                value: 200,
                message: 'Remark must be less than 200 characters',
              },
            }}
          />
        </Stack>

        <Stack
          spacing={2}
          justifyContent="flex-end"
          direction={{ xs: 'column', md: 'row' }}
          sx={{ width: { xs: '100%', md: '50%' } }}
        >
          <InvoicePaymentFields
            subTotal={subTotal}
            isFreePaymentMethod={isFreePaymentMethod}
          />
        </Stack>
      </Stack>

      <InvoiceTotalDisplay subTotal={subTotal} amountDue={amountDue} />
    </Box>
  );
}
