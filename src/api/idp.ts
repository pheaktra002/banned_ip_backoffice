import useSWR from 'swr';
import {useMemo} from 'react';

import {poster, fetcher, endpoints, deleteItem} from 'src/utils/axios';

import {IIDPTable} from "../types/idp";

type prop = { limit: number; offset: number ;query?: string; };

export function useGetIDP({ limit = 10, offset = 0 ,query}: prop) {
  const URL = `${endpoints.idp.list}?limit=${limit}&offset=${offset}${query?`&query=${query}`:''}`;

  const { data, isLoading, error, isValidating,mutate } = useSWR(URL, fetcher);

  const memoizedValue = useMemo(
    () => ({
      idps: (data?.data as IIDPTable[]) || [],
      idpsLoading: isLoading,
      idpsError: error,
      idpsValidating: isValidating,
      idpsEmpty: !isLoading && !data?.data.length,
      totalRecord: data?.totalRecord || 30,
      reloadTable: mutate,
    }),
    [data?.data, data?.totalRecord, error, isLoading, isValidating, mutate]
  );

  return memoizedValue;
}
export async function createIDP(eventData: IIDPTable) {
  const url = endpoints.idp.store;
  const data = await poster(url, eventData);
  return data;

}

export async function editIDP(idpId: string, eventData: IIDPTable) {
  const url = `${endpoints.idp.update}/${idpId}`;
  const data = await poster(url, eventData);
  return data;
}

export async function deleteIDP(idpId: string) {
  const URL_DELETE = `${endpoints.idp.delete}/${idpId}`;

  await deleteItem(URL_DELETE).then((data) => data);
}
