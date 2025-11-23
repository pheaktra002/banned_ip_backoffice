export interface DiagnosisDTO {
  id: string;
  diagnosisCode: string;
  diagnosisName: string;
  diagnosisGroup?: string;
  description?: string;
  updatedBy: number | null;
  deletedBy: number | null;
  createdAt: number | null;
  updatedAt: number | null;
  deletedAt: number | null;
}
