import { endpoints } from "src/utils/axios";

import { useLookup } from "./use-lookup";

export const useMedicineLookup = () => {
  const { data, error, isLoading } = useLookup(`${endpoints.medicine.lookup}`);
  const listMedicine = Array.isArray(data?.data)
    ? data.data.map(
      (item: any) => (
        {
          value: item.id,
          label: item.name
        }))
    : [];

  const searchList = Array.isArray(data?.data)
    ? data.data.map(
      (item: any) => (
        {
          value: item.name,
          label: item.name
        }))
    : [];
  return { listMedicine, searchList, error, isLoading };
};