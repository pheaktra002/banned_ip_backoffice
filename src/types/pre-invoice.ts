import { IAddressItem } from './address';

// ----------------------------------------------------------------------

export type IInvoiceTableFilterValue = string | string[] | Date | null;

export type IInvoiceTableFilters = {
  patientName: string;
  invoiceStatus: string;
};

// ----------------------------------------------------------------------

export type TPreInvoiceItem = {
  id: string | number;
  invoiceId: string;
  itemName: string;
  unitPrice: number;
  totalPrice: number;
  discount: number;
  quantity: number;
  itemType: string;
  fieldType: null | string;
};

export type TInvoice = {
  id: string;
  sent: number;
  dueDate: Date;
  taxes: number;
  status: string;
  subTotal: number;
  createDate: Date;
  discount: number;
  shipping: number;
  totalAmount: number;
  invoiceNumber: string;
  items: TPreInvoiceItem[];
  invoiceTo: IAddressItem;
  invoiceFrom: IAddressItem;
};

export type TPreInvoiceList = {
  invoiceStatus: string;
  patientId: string | number;
  patientCode: string;
  patientName: string;
  hospital: string;
  division: string;
  campus: string;
  totalItems: number;
  totalAmount: number;
  transactDate: number;
  items: TPreInvoiceItem[];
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

export type TPreInvoiceResponse = {
  data: TPreInvoiceList[];
};

export enum InvoiceStatus {
  UNPAID = 'UNPAID',
  DRAFT = 'DRAFT',
  PARTIAL = 'PARTIAL',
  PAID = 'PAID',
}

export type TPreInvoiceHeader = {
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
};

export type TFormHeader = {
  name: string;
  membershipType: string;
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
  division: string;
  paymentMethod: string;
  notes: string;
};

export type TPreInvoiceDetailResponse = {
  patient: TPreInvoiceHeader;
  currentInvoice: TPreInvoiceList;
  invoiceDetails: TPreInvoiceItem[];
};
