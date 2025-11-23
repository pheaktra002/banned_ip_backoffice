import useSWR from 'swr';
import {useMemo} from 'react';

import {poster, fetcher, endpoints, deleteItem} from 'src/utils/axios';

import {ICashierTable} from "../types/cashier";

type prop = { limit: number; offset: number ;query?: string; };

export function useGetCashier({ limit = 10, offset = 0 ,query}: prop) {
  const URL = `${endpoints.cashier.list}?limit=${limit}&offset=${offset}${query?`&query=${query}`:''}`;

  const { data, isLoading, error, isValidating,mutate } = useSWR(URL, fetcher);

  const memoizedValue = useMemo(
    () => ({
      cashiers: (data?.data as ICashierTable[]) || [],
      cashiersLoading: isLoading,
      cashiersError: error,
      cashiersValidating: isValidating,
      cashiersEmpty: !isLoading && !data?.data.length,
      totalRecord: data?.totalRecord || 30,
      reloadTable: mutate,
    }),
    [data?.data, data?.totalRecord, error, isLoading, isValidating, mutate]
  );

  return memoizedValue;
}
export async function createCashier(eventData: ICashierTable) {
  const url = endpoints.cashier.store;
  const data = await poster(url, eventData);
  return data;

}

export async function editCashier(cashierId: string, eventData: ICashierTable) {
  const url = `${endpoints.cashier.update}/${cashierId}`;
  const data = await poster(url, eventData);
  return data;
}

export async function deleteCashier(cashierId: string) {
  const URL_DELETE = `${endpoints.cashier.delete}/${cashierId}`;

  await deleteItem(URL_DELETE).then((data) => data);
}
