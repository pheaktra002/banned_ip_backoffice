export interface StockAdjustmentResponse {
  stockAdjustment: StockAdjustmentFields;
  adjustmentItems: StockAdjustmentItem[];
  adjustmentSignatures: StockAdjustmentSignature[];
}

export interface StockAdjustmentFields {
  id?: string;
  reason: string;
  unit: string;
  status: StockAdjustmentStatus;
  campus: string;
  requestedBy: string;
  rejectedBy?: string;
  requestedAt?: string;
}

export interface StockAdjustmentItem {
  id: string;
  adjustmentId: number;
  itemId: number;
  itemName: string;
  stockInHandSnapshot: number;
  stockId: number;
  adjustmentType: StockAdjustmentType;
  quantity: number;
}

export interface StockAdjustmentSignature {
  id: string;
  adjustmentId: number;
  cardId: string;
  employeeName: string;
  employeePosition: string;
  signedAt: string;
  isSigned: boolean;
  ordinal: number;
}


export interface StockAdjustmentUpdate {
  id: string;
  reason: string;
  campus: string;
}

export enum StockAdjustmentStatus {
  DRAFT = 'DRAFT',
  REQUESTED = 'REQUESTED',
  PROCESSING = 'PROCESSING',
  APPROVED = 'APPROVED',
  REJECTED = 'REJECTED',
}

export enum StockAdjustmentUnit {
  PHARMACY = 'PHARMACY',
  LABORATORY = 'LABORATORY',
}

export enum StockAdjustmentType {
  INCREASE = 'INCREASE',
  DECREASE = 'DECREASE',
}

export const isIncrease = (type: StockAdjustmentType) => type === StockAdjustmentType.INCREASE;
export const isDraft = (status: StockAdjustmentStatus) => status === StockAdjustmentStatus.DRAFT;
export const isApproved = (status: StockAdjustmentStatus) => status === StockAdjustmentStatus.APPROVED;
export const isRejected = (status: StockAdjustmentStatus) => status === StockAdjustmentStatus.REJECTED;
export const isProcessing = (status: StockAdjustmentStatus) => status === StockAdjustmentStatus.PROCESSING;
export const isRequested = (status: StockAdjustmentStatus) => status === StockAdjustmentStatus.REQUESTED;