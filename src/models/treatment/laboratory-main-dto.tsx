export interface LaboratoryRequestMainDTO {
  id: number;
  patientId: string;
  patientCode: string;
  patientName?: string;
  hospitalId: string;
  visitId?: string;
  hospitalName?: string;
  requestDate: string | Date;
  priority?: string;
  requestDoc?: string;
  requestDocName: string;
  locationRequest?: string;
  allTestRequested?: string;
  allTestIds?: string;
  receivedDate?: string | Date;
  receivedBy?: number;
  status?: string;
  createdBy: number;
  updatedBy: number | null;
  deletedBy: number | null;
  createdAt: number | null;
  updatedAt: number | null;
  deletedAt: number | null;
}
