import DatableColumnType from 'src/models/data-table-column';

/**
 * ActionType allows specifying which actions to show in the popover
 */
export type ActionType = {
  add?: boolean;
  edit?: boolean;
  delete?: boolean;
};

export const getMedicineCols = (): DatableColumnType[] => [
  {
    name: 'itemCode',
    id: 'item_code',
    label: 'Item Code',
    searchable: true,
    orderable: false,
  },
  {
    name: 'strength',
    id: 'strength',
    label: 'Strength',
    searchable: false,
    orderable: false,
  },
  {
    name: 'minStock',
    id: 'minStock',
    label: 'Min Stock',
    searchable: false,
    orderable: false,
  },
];
