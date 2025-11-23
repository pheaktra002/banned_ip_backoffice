import { endpoints } from "src/utils/axios";

import { useLookup } from "./use-lookup";

export const useCampusLookup = () => {
  const { data, error, isLoading } = useLookup(endpoints.campus.lookup);
  const listCampus = Array.isArray(data?.data)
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
  return { listCampus, searchList, error, isLoading };
};