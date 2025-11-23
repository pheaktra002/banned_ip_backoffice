export interface CompositionFields {
    id: number;
    createdBy: string | number;
    updatedBy: string | number;
    deletedBy: string | number;
    createdAt: number;
    updatedAt: number;
    deletedAt: string | number;
    name: string;
  }
  
  export type CompositionUpdate = Pick<CompositionFields, 'id' | 'name'>;