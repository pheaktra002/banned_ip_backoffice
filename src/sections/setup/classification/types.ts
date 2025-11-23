export interface ClassificationFields {
    id: number;
    createdBy: string | number;
    updatedBy: string | number;
    deletedBy: string | number;
    createdAt: number;
    updatedAt: number;
    deletedAt: string | number;
    name: string;
  }
  
  export type ClassificationUpdate = Pick<ClassificationFields, 'id' | 'name'>;