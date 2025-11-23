// ----------------------------------------------------------------------

export type IInvoiceTableFilterValue = string | string[] | Date | null;

export type IInvoiceTableFilters = {
  patientName: string;
  invoiceStatus: string;
  transactDate: Date | number;
};

// ----------------------------------------------------------------------

export type TInvoiceItem = {
  invoiceId: string | number;
  patientId: string | number;
  patientCode: string;
  patientName: string;
  itemId: string | number;
  itemName: string;
  itemType: string;
  quantity: number;
  unitPrice: number;
  totalPrice: number;
  transactDate: number;
  fieldType: string | null;
  id?: string | number;
  discountAmount: number;
  finalPrice: number;
};

export type TInvoiceList = {
  id: string | number;
  createdBy: string;
  updatedBy: string;
  deletedBy: string;
  createdAt: number;
  updatedAt: number;
  deletedAt: number;
  invoiceNumber: string;
  invoiceStatus: string;
  patientId: string;
  patientCode: string;
  patientName: string;
  hospital: string;
  division: string;
  campus: string;
  transactDate: number;
  totalItems: number;
  totalAmount: number | 0;
  totalAmountDue: number;
  totalAmountPaid: number;
  discountAmount: number;
  discountPercentage: number;
  notes: string;
  items: TInvoiceItem[];
  payAmount: number;
  paymentMethod: string;
};

export type TInvoiceDetail = {
  invoiceId: string;
  patientId: string;
  patientCode: string;
  patientName: string;
  itemId: string;
  itemName: string;
  itemType: string;
  quantity: number;
  unitPrice: number;
  totalPrice: number;
  transactDate: number;
};

export type TInvoiceResponse = {
  data: TInvoiceList[];
};

export enum InvoiceStatus {
  UNPAID = 'UNPAID',
  DRAFT = 'DRAFT',
  PARTIAL = 'PARTIAL',
  PAID = 'PAID',
}

export type TInvoiceHeader = {
  allergies: Object;
  birthCommune: string;
  birthCommuneName: string;
  birthDistrict: string;
  birthDistrictName: string;
  birthProCity: string;
  birthProCityName: string;
  birthVillage: string;
  birthVillageName: string;
  campus: string;
  children: number;
  commune: string;
  communeName: string;
  createdAt: number;
  createdBy: string | number;
  deletedAt: string | number;
  deletedBy: string | number;
  discountAmount: number;
  discountPercentage: string | number;
  district: string;
  districtName: string;
  division: string;
  dob: number;
  email: string;
  gender: string;
  hospital: string;
  houseNumber: string;
  id: string | number;
  invoiceNumber: string;
  invoiceStatus: string;
  maritalStatus: string;
  nameEn: string;
  nameKh: string;
  nationality: string;
  notes: string;
  occupation: string;
  patientCode: string;
  patientId: string | number;
  patientName: string;
  phone1: string;
  phone2: string;
  proCity: string;
  proCityName: string;
  streetNumber: string;
  totalAmount: number;
  totalAmountDue: number;
  totalAmountPaid: number;
  totalItems: number;
  transactDate: number | string;
  updatedAt: number;
  updatedBy: string | number;
  village: string;
  villageName: string;
  payAmount: number;
  membershipType: string;
  paymentMethod: string;
};

export type TFormHeader = {
  name: string;
  fullAddress: string;
  age: string | number;
  phoneNumber: string | number;
  status: InvoiceStatus | string;
  patientCode: string;
  invoiceNumber: string;
  totalAmount: number;
  totalAmountDue: number;
  totalAmountPaid: number;
  totalItems: number;
  transactDate: number | string;
  discountAmount: number;
  payAmount: number;
  // division: string;
  membershipType: string;
  paymentMethod: string;
};

export type TInvoiceDetailFormat = {
  invoiceHeader: TInvoiceHeader;
  currentInvoice: TInvoiceList;
  invoiceDetails: TInvoiceItem[];
  invoicePaymentHistory: TInvoicePaidHistory[];
};

export type TInvoicePaidHistory = {
  id: string | number;
  amountPaid: number;
  createdAt: number;
  createdBy: string;
  invoiceId: string | number;
  paymentDate: number;
};

export type TInvoiceDetailResponse = {
  invoiceHeader: TInvoiceHeader;
  invoiceDetails: TInvoiceItem[];
  currentInvoice: TInvoiceList;
  invoicePaymentHistory: TInvoicePaidHistory[];
};

export type TInvoiceTableFilters = {
  status: string;
  start: number;
  length: number;
  searchValue: string;
  orderColumn: string;
  ordinal: string;
};
