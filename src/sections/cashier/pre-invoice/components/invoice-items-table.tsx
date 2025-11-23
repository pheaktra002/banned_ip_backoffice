import {
  Box,
  Table,
  TableRow,
  TableBody,
  TableCell,
  TableHead,
  Typography,
  TableContainer,
} from '@mui/material';

import { ApiLookUpTypesAutoComplete } from 'src/auth/types';

import Scrollbar from 'src/components/scrollbar';

import InvoiceItemRow from './invoice-item-row';
import { GroupedItem, TPreInvoiceItem } from '../types';

// ----------------------------------------------------------------------

interface InvoiceItemsTableProps {
  groupedItems: GroupedItem[];
  items: TPreInvoiceItem[];
  itemIndexMap: Map<string, number>;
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

export default function InvoiceItemsTable({
  groupedItems,
  items,
  itemIndexMap,
  listService,
  onSelectService,
  onChangeQuantity,
  onChangeDiscount,
  onRemove,
}: InvoiceItemsTableProps) {
  return (
    <TableContainer>
      <Scrollbar>
        <Table sx={{ minWidth: 960, tableLayout: 'fixed' }}>
          <TableHead>
            <TableRow>
              <TableCell sx={{ width: '50%', typography: 'subtitle2', fontWeight: 'bold' }}>
                Items
              </TableCell>
              <TableCell sx={{ width: '15%', fontWeight: 'bold' }}>Qty</TableCell>
              <TableCell sx={{ width: '15%', fontWeight: 'bold' }} align="right">
                Unit Price($)
              </TableCell>
              <TableCell sx={{ width: '20%', fontWeight: 'bold' }} align="center">
                Discount($)
              </TableCell>
              <TableCell sx={{ width: '10%', fontWeight: 'bold' }}>Total($)</TableCell>
            </TableRow>
          </TableHead>

          <TableBody>
            <TableRow>
              <TableCell style={{ paddingBottom: 0, paddingTop: 0 }} colSpan={6}>
                {groupedItems.map((item: GroupedItem) => (
                  <Box key={item.title} sx={{ my: 2, p: 2 }}>
                    <Typography
                      variant="h6"
                      sx={{ mb: 1.5, color: 'text.main', fontWeight: 'medium' }}
                    >
                      {item.title || ''}
                    </Typography>

                    <Table
                      size="small"
                      aria-label={`purchases-${item.title}`}
                      sx={{
                        width: '100%',
                        tableLayout: 'fixed',
                        '& td, & th': { borderColor: 'grey.200' },
                      }}
                    >
                      <TableBody>
                        {item.list.map((subItem: TPreInvoiceItem) => {
                          const fieldIdToUse = subItem.fieldId;

                          if (!fieldIdToUse) return null;

                          const globalItemIndex = itemIndexMap.get(fieldIdToUse);

                          if (globalItemIndex === undefined) return null;

                          const currentItem = items[globalItemIndex] || subItem;
                          const subItemIndex = item.list.findIndex((i) => i.fieldId === subItem.fieldId);

                          return (
                            <InvoiceItemRow
                              key={fieldIdToUse}
                              subItemIndex={subItemIndex}
                              globalItemIndex={globalItemIndex}
                              currentItem={currentItem}
                              items={items}
                              listService={listService}
                              onSelectService={onSelectService}
                              onChangeQuantity={onChangeQuantity}
                              onChangeDiscount={onChangeDiscount}
                              onRemove={onRemove}
                            />
                          );
                        })}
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
}

