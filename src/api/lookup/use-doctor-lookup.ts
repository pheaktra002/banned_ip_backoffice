import { endpoints } from "src/utils/axios";

import { useLookup } from "./use-lookup";

export const useDoctorLookup = () => {
  const { data, error, isLoading } = useLookup(`${endpoints.doctor.lookup}`);
  const listDoctor = Array.isArray(data?.data)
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
  return { listDoctor, searchList, error, isLoading };
};