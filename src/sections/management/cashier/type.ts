import { TPatient } from "../patient/types";

export type TInvoice = {
  patientId: string;
  patientCode: string;
  patientName: string;
  transactDate: number;
  totalAmountDue: number | string | null;
  totalItems: number | null;
};

export type TInvoiceResponse = {
  data: TInvoice[];
};

export type TInvoiceDetailResponse = {
  patient: {};
  invoiceDetails: never[];
};

export type IFormSubmit = {
  currentEvent: TInvoice;
  listInvoiceDetail: TInvoiceDetail;
  onDone?: VoidFunction;
  onClose: VoidFunction;
  onError?: (msg: string) => void;
  formUrl: string;
};

export type TInvoiceDetail = {
  patient: TPatient;
  invoiceDetails: any | [];
};
