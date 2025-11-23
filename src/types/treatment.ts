
// export type TTreatmentDetail = TVisitListTable;

export type TFollowUpList = {
  id: string;
  createdBy: string;
  updatedBy: string;
  deletedBy: string;
  createdAt: number;
  updatedAt: number;
  deletedAt: number;
  patientId: string;
  treatmentId: string;
  visitId: string;
  doctorId: string;
  followUpDate: number;
  note: string;
  doctorName: string;
};

export type TTreatmentDiagnosisList = {
  id: string;
  createdBy: string | null;
  updatedBy: string | null;
  deletedBy: string | null;
  createdAt: number | null;
  updatedAt: number | null;
  deletedAt: number | null;
  diagnosisCode: string;
  diagnosisName: string;
  diagnosisGroup: string;
  description: string;
};

export type TPrescriptionList = {
  id: string | undefined;
  number: string;
  prescriptionDetails: TPrescriptionDetail[];
};

export type TPrescriptionDetail = {
  id: string | undefined;
  prescriptionId: string;
  medicineId: string;
  stockId: string;
  campus: string;
  itemName: string;
  medicineName:string;
  medicineForm:string;
  strength:string;
  note: string;
  unitCost: string;
  unitPrice: string;
  quantity: string;
  takeMorning: number;
  takeAfternoon: number;
  takeEvening: number;
  takeNight: number;
  beforeMeal: boolean;
  afterMeal: boolean;
  untilFinish: boolean;
  withMeal: boolean;
  takeWhenNeed: boolean;
  usage: string;
  isPaid: boolean;
  isDispensed: boolean;
  isDispensedOutside: boolean;
};

export type TPatientVitalSign = {
  id: string | undefined;
  visitId: string,
  patientId: string,
  weight: number,
  height: number,
  bmi: number,
  bpLeft: string,
  bpRight: string,
  pulse: string,
  rr: string,
  sao2: string,
  temperature: string,
  chiefComplaint: string,
  createdAt: number;
};

export type TTreatmentService = {
  id: string;
  createdBy: string;
  updatedBy: string;
  deletedBy: string;
  createdAt: number;
  updatedAt: number;
  deletedAt: number;
  code: string;
  serviceName: string;
  priceUsd: string;
  priceRiel: string;
  categoryId: string;
  categoryName: string;
  quantity: string;
  totalUsd: string;
};

export type TTreatmentServiceInsert = {
  visitId: string;
  serviceId: string;
  quantity: number;
  totalUsd: number;
};

export type TTreatmentServiceUpdate = {
  id: string;
  visitId: string;
  serviceId: string;
  quantity: number;
  totalUsd: number;
};

