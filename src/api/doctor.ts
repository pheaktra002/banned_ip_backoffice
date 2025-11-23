import useSWR from 'swr';
import {useMemo} from 'react';

import {poster, fetcher, endpoints, deleteItem} from 'src/utils/axios';

import {IDoctorTable} from "../types/doctor";

type prop = { limit: number; offset: number ;query?: string; };

export function useGetDoctor({ limit = 10, offset = 0 ,query}: prop) {
  const URL = `${endpoints.doctor.list}?limit=${limit}&offset=${offset}${query?`&query=${query}`:''}`;

  const { data, isLoading, error, isValidating,mutate } = useSWR(URL, fetcher);

  const memoizedValue = useMemo(
    () => ({
      doctors: (data?.data as IDoctorTable[]) || [],
      doctorsLoading: isLoading,
      doctorsError: error,
      doctorsValidating: isValidating,
      doctorsEmpty: !isLoading && !data?.data.length,
      totalRecord: data?.totalRecord || 30,
      reloadTable: mutate,
    }),
    [data?.data, data?.totalRecord, error, isLoading, isValidating, mutate]
  );

  return memoizedValue;
}
export async function createDoctor(eventData: IDoctorTable) {
  const url = endpoints.doctor.store;
  const data = await poster(url, eventData);
  return data;

}

export async function editDoctor(doctorId: string, eventData: IDoctorTable) {
  const url = `${endpoints.doctor.update}/${doctorId}`;
  const data = await poster(url, eventData);
  return data;
}

export async function deleteDoctor(doctorId: string) {
  const URL_DELETE = `${endpoints.doctor.delete}/${doctorId}`;

  await deleteItem(URL_DELETE).then((data) => data);
}
