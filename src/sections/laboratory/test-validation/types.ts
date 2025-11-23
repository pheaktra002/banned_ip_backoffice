import { ListSubResultT } from "../request-result/types";

export interface LaboratoryTestResult {
  id: string;
  createdBy: string;
  updatedBy: string;
  deletedBy: string;
  createdAt: number;
  updatedAt: number;
  deletedAt: number | null;
  patientId: string;
  patientCode: string;
  patientName: string;
  hospitalId: string;
  visitId: string;
  hospitalName: string;
  requestDate: number;
  priority: string;
  requestDoc: string;
  requestDocName: string;
  locationRequest: string;
  allTestRequested: string;
  allTestIds: string;
  receivedDate: number;
  receivedBy: string;
  status: string;
}

export type ValidateResultT<T extends string = string> = {
  [K in T]: Array<ListSubResultT>;
};
