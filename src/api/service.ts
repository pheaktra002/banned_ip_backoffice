import useSWR from 'swr';
import {useMemo} from 'react';

import {poster, fetcher, endpoints, deleteItem} from 'src/utils/axios';

import {IServiceTable} from "../types/service";

type prop = { limit: number; offset: number ;query?: string; };

export function useGetService({ limit = 10, offset = 0 ,query}: prop) {
  const URL = `${endpoints.service.list}?limit=${limit}&offset=${offset}${query?`&query=${query}`:''}`;

  const { data, isLoading, error, isValidating,mutate } = useSWR(URL, fetcher);

  const memoizedValue = useMemo(
    () => ({
      services: (data?.data as IServiceTable[]) || [],
      servicesLoading: isLoading,
      servicesError: error,
      servicesValidating: isValidating,
      servicesEmpty: !isLoading && !data?.data.length,
      totalRecord: data?.totalRecord || 30,
      reloadTable: mutate,
    }),
    [data?.data, data?.totalRecord, error, isLoading, isValidating, mutate]
  );

  return memoizedValue;
}
export async function createService(eventData: IServiceTable) {
  const url = endpoints.service.store;
  const data = await poster(url, eventData);
  return data;

}

export async function editService(serviceId: string, eventData: IServiceTable) {
  const url = `${endpoints.service.update}/${serviceId}`;
  const data = await poster(url, eventData);
  return data;
}

export async function deleteService(serviceId: string) {
  const URL_DELETE = `${endpoints.service.delete}/${serviceId}`;

  await deleteItem(URL_DELETE).then((data) => data);
}
