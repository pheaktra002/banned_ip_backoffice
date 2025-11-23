import { IBgColor } from 'src/types/bg';

import { IDetailStockFields } from '../list-stock/types';

export interface TransferStockDetailState {
    refreshPage: boolean;
    currentData: any;
    stockData: IDetailStockFields | undefined;
    message: string;
    snackBarBg: IBgColor;
}

export interface TransferStockModalHandlers {
    onAddToTransfer: (formData: any) => void;
    onDelete: () => void;
    onMarkTransfer: () => void;
    onSelectStock: (row: any) => void;
}

export interface TransferFormData {
    quantity: number;
    fromCampus: string;
    toCampus: string;
}

export type TransferListData = {
    id: string;
    transferNumber: string;
    fromCampus: string;
    toCampus: string;
    isTransfered: boolean;
    remark: string;
    createdBy: string;
    updatedBy: string;
    deletedBy: string;
    createdAt: string;
    updatedAt: string;
    deletedAt: string;
}

export type TransferDetailItem = {
    id: string;
    createdBy: number;
    updatedBy: number | null;
    deletedBy: number | null;
    createdAt: number;
    updatedAt: number | null;
    deletedAt: number | null;
    transferListId: string;
    medicineDetailStockId: string;
    quantity: number;
    itemName: string | null;
    strength: string | null;
    medicineForm: string | null;
}