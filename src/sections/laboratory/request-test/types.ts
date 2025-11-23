export interface LaboratoryRequestFields {
  // External patient fields (optional)
  externalFirstName?: string;
  externalLastName?: string;
  externalAge?: string;
  externalGender?: string;
  id?: number;
  patientId: number;
  patientName: string;
  visitId?: string | null;
  patientCode: string;
  requestDate: Date;
  priority: boolean;
  requestDoc: number | null;
  requestDocName: string | null;
  locationRequest: string | null;
  requestType: number | null;
  hospital: string | null;
  allTestRequested: string | null;
  receivedDate: Date | null;
  receivedBy: number | null;
}

export type LaboratoryRequestUpdate = LaboratoryRequestFields;

export type ListRequestTestT = {
  id: string;
  createdBy: string | null;
  updatedBy: string | null;
  deletedBy: string | null;
  createdAt: number;
  updatedAt: number;
  deletedAt: number;
  patientId: string;
  visitId: string | null;
  patientCode: string;
  requestDate: number;
  priority: string;
  requestDoc: string;
  patientName: string;
  requestDocName: string;
  locationRequest: string;
  requestType: string;
  hospital: string | null;
  status: string;
  allTestRequested: string;
  receivedDate: number;
  receivedBy: string | null;
  isReceived: boolean;
  isCompleted: boolean;
  isValidated: boolean;
  allTestIds: string;
  externalPatientName: string;
  externalPatientGender: string;
  externalPatientDob: string;
  isExternalPatient: Boolean;
};

export enum RequestTestStatus {
  PENDING = 'PENDING',
  RECEIVED = 'RECEIVED',
  PROCESSING = 'PROCESSING',
  COMPLETED = 'COMPLETED',
  VALIDATED = 'VALIDATED',
}