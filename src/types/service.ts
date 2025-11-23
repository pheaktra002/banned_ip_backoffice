export type IServiceTable = {
  id: string;
  title: string;
  titleKh: string;
  state: number;
};

export type TServiceLookUp = {
  id: string | number;
  createdBy: string | number;
  updatedBy: string | number;
  deletedBy: string | number;
  createdAt: number;
  updatedAt: number;
  deletedAt: number;
  code: string;
  serviceName: string;
  priceUsd: number;
  priceRiel: number;
  categoryId: string | number;
  totalUsd: number;
  quantity: number;
  categoryName: string;
};
