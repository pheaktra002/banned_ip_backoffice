import useSWR from 'swr';
import { useMemo } from 'react';

import { poster, fetcher, endpoints, deleteItem } from 'src/utils/axios';

import { IPatientTable } from '../types/patient';

type prop = { limit: number; offset: number; query?: string };

export function useGetPatientOld({ limit = 10, offset = 0, query }: prop) {
  const URL = `${endpoints.patient.list}?limit=${limit}&offset=${offset}${query ? `&query=${query}` : ''}`;

  const { data, isLoading, error, isValidating, mutate } = useSWR(URL, fetcher);

  const memoizedValue = useMemo(
    () => ({
      patients: (data?.data as IPatientTable[]) || [],
      patientsLoading: isLoading,
      patientsError: error,
      patientsValidating: isValidating,
      patientsEmpty: !isLoading && !data?.data.length,
      totalRecord: data?.totalRecord || 30,
      reloadTable: mutate,
    }),
    [data?.data, data?.totalRecord, error, isLoading, isValidating, mutate]
  );

  return memoizedValue;
}

export function useGetPatient(url: string) {
  const { data, isLoading, error, isValidating, mutate } = useSWR(url, poster);

  const dataResp = data?.data;
  const memoizedValue = useMemo(
    () => ({
      patients: (dataResp?.data as IPatientTable[]) || [],
      patientsLoading: isLoading,
      patientsError: error,
      patientsValidating: isValidating,
      patientsEmpty: !isLoading && !data?.data.length,
      totalRecord: dataResp?.totalRecord || 30,
      reloadTable: mutate,
    }),
    [
      data?.data.length,
      dataResp?.data,
      dataResp?.totalRecord,
      error,
      isLoading,
      isValidating,
      mutate,
    ]
  );

  return memoizedValue;
}

export async function createPatient(eventData: IPatientTable) {
  const url = endpoints.patient.store;
  const data = await poster(url, eventData);
  return data;
}

export async function editPatient(patientId: string, eventData: IPatientTable) {
  const url = endpoints.patient.update(patientId);
  const data = await poster(url, eventData);
  return data;
}

export async function deletePatient(patientId: string) {
  const URL_DELETE = `${endpoints.patient.delete}/${patientId}`;

  await deleteItem(URL_DELETE).then((data) => data);
}
