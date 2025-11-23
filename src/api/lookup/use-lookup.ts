import useSWR from "swr";

import { fetcher } from "src/utils/axios";

import { ResponseData, ApiLookUpTypes } from "src/auth/types";

export const useLookup = (url: string) => {
  const { data, error, isLoading } = useSWR<ResponseData<ApiLookUpTypes>>(url, fetcher);

  return { data, error, isLoading };
};
