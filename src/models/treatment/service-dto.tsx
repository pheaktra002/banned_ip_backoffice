export interface ServiceDTO {
  id: String;
  code: string;
  serviceName: string;
  priceUsd?: number;
  priceRiel?: number;
  categoryId?: string;
  totalUsd?: number;
  quantity?: number;
  categoryName?: string;
  updatedBy: number | null;
  deletedBy: number | null;
  createdAt: number | null;
  updatedAt: number | null;
  deletedAt: number | null;
}
