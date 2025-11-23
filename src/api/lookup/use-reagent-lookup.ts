import { endpoints } from "src/utils/axios";

import { useLookup } from "./use-lookup";

export const useReagentLookup = () => {
  const { data, error, isLoading } = useLookup(`${endpoints.laboratory.item.lookup}`);
  const listReagent = Array.isArray(data?.data)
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
  return { listReagent, searchList, error, isLoading };
};
