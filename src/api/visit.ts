import useSWR from 'swr';
import { useMemo } from 'react';

import { poster, fetcher, endpoints } from 'src/utils/axios';

import { TInsertFieldCheckedIn } from 'src/sections/management/patient/types';

import { IVisitTable } from "../types/visit";

type prop = { limit: number; offset: number; query?: string; };

export function useGetVisit({ limit = 10, offset = 0, query }: prop) {
  const URL = `${endpoints.visit.list}?limit=${limit}&offset=${offset}${query ? `&query=${query}` : ''}`;

  const { data, isLoading, error, isValidating, mutate } = useSWR(URL, fetcher);

  const memoizedValue = useMemo(
    () => ({
      visits: (data?.data as IVisitTable[]) || [],
      visitsLoading: isLoading,
      visitsError: error,
      visitsValidating: isValidating,
      visitsEmpty: !isLoading && !data?.data.length,
      totalRecord: data?.totalRecord || 30,
      reloadTable: mutate,
    }),
    [data?.data, data?.totalRecord, error, isLoading, isValidating, mutate]
  );

  return memoizedValue;
}
export async function createVisit(eventData: TInsertFieldCheckedIn) {
  const url = endpoints.visit.store;
  const data = await poster(url, eventData);
  return data;

}

export async function editVisit(visitId: string, eventData: IVisitTable) {
  const url = `${endpoints.visit.update}/${visitId}`;
  const data = await poster(url, eventData);
  return data;
}