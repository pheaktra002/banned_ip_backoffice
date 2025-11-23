export interface PatientVitalSignDTO {
  id: string;
  createdBy: string;
  updatedBy: string | null;
  deletedBy: string | null;
  createdAt: number;
  updatedAt: number | null;
  deletedAt: number | null;
  visitId: string;
  patientId: string;
  weight: number;
  height: number;
  bmi: number;
  bpLeft: string;
  bpRight: string;
  pulse: string;
  rr: string;
  sao2: string;
  temperature: string;
  chiefComplaint: string;
  dynamicField: any;
}
