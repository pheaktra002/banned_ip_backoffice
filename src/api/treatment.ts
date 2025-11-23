import useSWR from "swr";

import { fetcher } from "src/utils/axios";

import { ResponseData } from "src/auth/types";

export const useGetSWR = <T = any>(url: string | null) => {
  const { data, error, isLoading, mutate } = useSWR<ResponseData<T>>(url, fetcher);

  return { data, error, isLoading, mutate };
};
