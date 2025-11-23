import useSWR from 'swr';
import {useMemo} from 'react';

import {poster, fetcher, endpoints, deleteItem} from 'src/utils/axios';

import {IGenericTable} from "../types/generic";

type prop = { limit: number; offset: number ;query?: string; };

export function useGetGeneric({ limit = 10, offset = 0 ,query}: prop) {
  const URL = `${endpoints.generic.list}?limit=${limit}&offset=${offset}${query?`&query=${query}`:''}`;

  const { data, isLoading, error, isValidating,mutate } = useSWR(URL, fetcher);

  const memoizedValue = useMemo(
    () => ({
      generics: (data?.data as IGenericTable[]) || [],
      genericsLoading: isLoading,
      genericsError: error,
      genericsValidating: isValidating,
      genericsEmpty: !isLoading && !data?.data.length,
      totalRecord: data?.totalRecord || 30,
      reloadTable: mutate,
    }),
    [data?.data, data?.totalRecord, error, isLoading, isValidating, mutate]
  );

  return memoizedValue;
}
export async function createGeneric(eventData: IGenericTable) {
  const url = endpoints.generic.store;
  const data = await poster(url, eventData);
  return data;

}

export async function editGeneric(genericId: string, eventData: IGenericTable) {
  const url = `${endpoints.generic.update}/${genericId}`;
  const data = await poster(url, eventData);
  return data;
}

export async function deleteGeneric(genericId: string) {
  const URL_DELETE = `${endpoints.generic.delete}/${genericId}`;

  await deleteItem(URL_DELETE).then((data) => data);
}
