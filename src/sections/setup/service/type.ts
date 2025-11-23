export type TInsertFieldService = {
  id?: string;
  code: string;
  serviceName: string;
  categoryId: string | { id: string; categoryName: string } | null; // Allow object or string
};

export interface CategoryLookUpTypes {
  id: string;
  categoryName: string;
}
