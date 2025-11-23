import { endpoints } from "src/utils/axios";

import { useLookup } from "./use-lookup";

export const useClinicLookup = () => {
  const { data, error, isLoading } = useLookup(`${endpoints.clinic.lookup}`);
  const listClinic = Array.isArray(data?.data)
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
  return { listClinic, searchList, error, isLoading };
};