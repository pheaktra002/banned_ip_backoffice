export interface Supplier {
  id: number|null;
  name?: string;
  address?: string;
  contactName?: string;
  contactPhone?: string;
}

export const blankSupplier: Supplier = {
  id: null,
  name: "",
  address: "",
  contactName: "",
  contactPhone: "",
};
