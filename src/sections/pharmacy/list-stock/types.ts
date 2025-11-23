export interface IListStockFields {
  id: number;
  createdBy: string | number;
  updatedBy: string | number;
  deletedBy: string | number;
  createdAt: number;
  updatedAt: number;
  deletedAt: string | number;
  clinic: string;
  stockNumber: string;
  isTransfered: boolean;
  supplierId: string;
  inStockDate: Date;
  detailStocks: IDetailStockFields[];
  invoiceNumber: string;
  campus: string;
  supplier: string;
  isStockIn: boolean;
}

export type ListStockUpdate = Pick<IListStockFields, 'id' | 'clinic'>;

export interface IDetailStockFields {
  id: number;
  campus: string;
  createdAt: number;
  createdBy: string | number;
  deletedAt: number
  deletedBy: string | number;
  expiredDate: number;
  listStockId: string;
  itemId: string;
  itemName: string;
  purchaseCost: number;
  purchaseQuantity: number;
  retailCost: number;
  stockInHand: number;
  updatedAt: number;
  updatedBy: string | number;
  medicine: any;
}
