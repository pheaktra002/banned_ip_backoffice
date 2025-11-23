import useSWR from 'swr';
import { useMemo } from 'react';
import { AxiosRequestConfig } from 'axios';

import axiosInstance, { poster, fetcher, deleteItem } from 'src/utils/axios';

import { PATIENTS } from '../_mock';

type prop = { limit?: number; offset?: number; query?: string; url: string };

export function useGetApi({ url, limit = 10, offset = 0, query }: prop) {
  const URL = `${url}?limit=${limit}&offset=${offset}${query ? `&query=${query}` : ''}`;

  const { data, isLoading, error, isValidating, mutate } = useSWR(URL, fetcher);

  const memoizedValue = useMemo(
    () => ({
      dataRaw: data,
      apiData: data?.data || PATIENTS,
      apiDataLoading: isLoading,
      apiDataError: error,
      apiDataValidating: isValidating,
      apiDataEmpty: !isLoading && !data?.data.length,
      totalRecord: data?.totalRecord || 30,
      reloadTable: mutate,
    }),
    [data, error, isLoading, isValidating, mutate]
  );

  return memoizedValue;
}

export async function submitApi(
  formUrl: string,
  eventData: any,
  customConfig?: AxiosRequestConfig
) {
  console.log(formUrl)
  // console.log("submit api data", eventData)
  const config = customConfig || {};
  console.log(config)
  const data = await poster([formUrl, config], eventData);
  return data;
}

export async function deleteApi(url: string) {
  try {
    const res = await deleteItem(url).then((data) => data);
    return res;
  } catch (e) {
    console.log('Error: ', e);
    return { success: false, message: 'This feature is under develop!' };
  }
}

export async function handleUpdate(url: string, eventData: any) {
  const UPDATE_URL = `${url}`;
  const response = await axiosInstance.put(UPDATE_URL, eventData);
  return response;
}
