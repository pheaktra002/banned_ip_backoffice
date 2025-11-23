export interface DoctorFields {
  id: number;
  createdBy: string | number;
  updatedBy: string | number;
  deletedBy: string | number;
  createdAt: number;
  updatedAt: number;
  deletedAt: string | number;
  card: string;
  name: string;
  description?: string;
}

export type DoctorUpdate = Pick<DoctorFields, 'id' | 'card' | 'name' | 'description'>;