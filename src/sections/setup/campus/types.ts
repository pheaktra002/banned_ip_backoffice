export interface CampusFields {
    id: number;
    createdBy: string | number;
    updatedBy: string | number;
    deletedBy: string | number;
    createdAt: number;
    updatedAt: number;
    deletedAt: string | number;
    name: string;
    address?: string;
  }
  
  export type CampusUpdate = Pick<CampusFields, 'id' | 'name' | 'address'>;