export interface FollowUpDTO {
  id: String;
  patientId: string;
  visitId: string;
  doctorId: string;
  followUpDate: number | null;
  doctorName: string;
  note?: string;
  updatedBy: number | null;
  deletedBy: number | null;
  createdAt: number | null;
  updatedAt: number | null;
  deletedAt: number | null;
}
