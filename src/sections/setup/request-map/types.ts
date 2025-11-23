export interface RequestMapFields {
  id: number;
  createdBy: string | number;
  updatedBy: string | number;
  deletedBy: string | number;
  createdAt: number;
  updatedAt: number;
  deletedAt: string | number;
  url: string;
  configAttribute: string;
  httpMethod: string;
  note?: string;
}

export type RequestMapUpdate = Pick<RequestMapFields, 'configAttribute'>;