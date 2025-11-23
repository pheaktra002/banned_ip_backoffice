export interface OtherDispensaryInvoiceFields {
    id: number;
    createdBy: string | number;
    updatedBy: string | number;
    deletedBy: string | number;
    createdAt: number;
    updatedAt: number;
    deletedAt: string | number;
    invoiceNumber: string;
    campus: string;
    dispensaryType: string;
    medicineType: string;
    remark?: string;
    isDispensed?: boolean;
    dispensedAt?: number;
  }
  
  export type OtherDispensaryInvoiceUpdate = Pick<OtherDispensaryInvoiceFields, 'id' | 'campus' | 'remark' | 'dispensaryType'>;

  export interface OtherDispensaryInvoiceDetailFields {
    id: string;
    createdBy: string | number;
    updatedBy: string | number;
    deletedBy: string | number;
    createdAt: number;
    updatedAt: number;
    deletedAt: string | number;
    medicineDetailStockId: string | number;
    invoiceNumber: string;
    campus: string;
    remark?: string;
    quantity: number;
    medicineId: string;
    medicineName: string;
    medicineType: string;
  }

  export type OtherDispensaryInvoiceDetailUpdate = Partial<OtherDispensaryInvoiceDetailFields>;