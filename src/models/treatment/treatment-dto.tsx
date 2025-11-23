export interface TreatmentDTO {
  id: string;
  visitId: string;
  chiefComplaint: string;
  progressNote: string;
  subjective: string;
  objective: string;
  assessment: string;
  plan: string;
  createdBy: string;
  updatedBy: string;
  deletedBy: string;
  createdAt: number | null;
  updatedAt: number | null;
  deletedAt: number | null;
}

export const TreatmentDTOInit: TreatmentDTO = {
  id: '',
  visitId: '',
  chiefComplaint: '',
  progressNote: '',
  subjective: '',
  objective: '',
  assessment: '',
  plan: '',
  createdBy: '',
  updatedBy: '',
  deletedBy: '',
  createdAt: 0,
  updatedAt: 0,
  deletedAt: 0,
};
