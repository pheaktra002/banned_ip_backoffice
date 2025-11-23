import useSWR from 'swr';
import { useMemo } from 'react';

import { poster } from 'src/utils/axios';

import { UseGetSWRReturns } from 'src/types/global-type';

export function useGetDataTableSWR(getUrl: string, filterProps: any): UseGetSWRReturns<any[]> {
  const { data, isLoading, error, isValidating, mutate } = useSWR(getUrl, (url: string) =>
    poster(url, filterProps)
  );

  const memoizedValue = useMemo(
    () => ({
      dataRaw: (data?.data?.content?.flat() as any[]) || [],
      totalRecord: data?.data?.size || 0,
      isLoading,
      error,
      isValidating,
      isEmpty: !isLoading && !data?.data?.content?.length,
      reloadTable: mutate,
    }),
    [data, error, isLoading, isValidating, mutate]
  );

  return {
    ...memoizedValue,
  };
}
