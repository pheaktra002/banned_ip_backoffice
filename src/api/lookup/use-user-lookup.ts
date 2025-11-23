import { endpoints } from "src/utils/axios";

import { useLookup } from "./use-lookup";


export const useUserLookup = () => {
  const { data, error, isLoading } = useLookup(endpoints.user.lookup);
  const listUser = Array.isArray(data?.data)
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
  return { listUser, searchList, error, isLoading };
};