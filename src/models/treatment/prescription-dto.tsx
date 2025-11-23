export interface PrescriptionDTO {
  id: String;
  number: string;
  dispensed: boolean;
  prescriptionDetails: PrescriptionDetailDTO[] | [];
}

export interface PrescriptionDetailDTO {
  id: String;
  prescriptionId: string;
  stockId: string;
  medicineId?: string;
  campus?: string;
  medicineName?: string;
  unitPrice?: number;
  quantity?: number;
  takeMorning?: number;
  takeAfternoon?: number;
  takeEvening?: number;
  takeNight?: number;
  isDispensed?: boolean;
  isPaid?: boolean;
  beforeMeal?: boolean;
  afterMeal?: boolean;
  withMeal?: boolean;
  untilFinish?: boolean;
  takeWhenNeed?: boolean;
  note?: string;
  updatedBy: number | null;
  deletedBy: number | null;
  createdAt: number | null;
  updatedAt: number | null;
  deletedAt: number | null;
}
