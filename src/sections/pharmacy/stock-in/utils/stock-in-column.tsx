import { fromDatabase } from 'src/utils/format-time';

export const getStockInColumns = () => [
  {
    name: 'expiredDate', // response name
    id: 'expired_date', // table field name
    label: 'Expired Date',
    searchable: true,
    orderable: true,
    Render: ({ row }: { row: any }) => fromDatabase(row.expiredDate),
  },
  {
    name: 'purchaseQuantity',
    id: 'purchase_quantity',
    label: 'Purchase Quantity',
    searchable: true,
    orderable: true,
  },
  {
    name: 'campus', // response name
    id: 'campus', // table field name
    label: 'Campus',
    searchable: true,
    orderable: true,
  },
  {
    name: 'purchaseCost', // response name
    id: 'purchase_cost', // table field name
    label: 'Purchase Cost',
    searchable: false,
    orderable: false,
  },
];
