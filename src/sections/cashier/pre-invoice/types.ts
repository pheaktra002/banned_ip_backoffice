import { ApiLookUpTypesAutoComplete } from 'src/auth/types';

// ----------------------------------------------------------------------

export interface TPreInvoiceItem {
  id: string;
  invoiceId: string | null;
  itemName: string | ApiLookUpTypesAutoComplete | null;
  itemType: string;
  quantity: number;
  discountAmount: number;
  unitPrice: number;
  totalPrice: number;
  isAddOn: boolean;
  fieldType: 'select' | null;
  fieldId?: string; // React Hook Form's internal field ID for removal
  [key: string]: any;
}

export interface GroupedItem {
  title: string;
  list: TPreInvoiceItem[];
}

