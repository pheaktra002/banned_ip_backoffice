import useSWR from 'swr';
import {useMemo} from 'react';

import {poster, fetcher, endpoints, deleteItem} from 'src/utils/axios';

import {IDiagnosisTable} from "../types/diagnosis";

type prop = { limit: number; offset: number ;query?: string; };

export function useGetDiagnosis({ limit = 10, offset = 0 ,query}: prop) {
  const URL = `${endpoints.diagnosis.list}?limit=${limit}&offset=${offset}${query?`&query=${query}`:''}`;

  const { data, isLoading, error, isValidating,mutate } = useSWR(URL, fetcher);

  const memoizedValue = useMemo(
    () => ({
      diagnosis: (data?.data as IDiagnosisTable[]) || [],
      diagnosisLoading: isLoading,
      diagnosisError: error,
      diagnosisValidating: isValidating,
      diagnosisEmpty: !isLoading && !data?.data.length,
      totalRecord: data?.totalRecord || 30,
      reloadTable: mutate,
    }),
    [data?.data, data?.totalRecord, error, isLoading, isValidating, mutate]
  );

  return memoizedValue;
}
export async function createDiagnosis(eventData: IDiagnosisTable) {
  const url = endpoints.diagnosis.store;
  const data = await poster(url, eventData);
  return data;

}

export async function editDiagnosis(diagnosisId: string, eventData: IDiagnosisTable) {
  const url = `${endpoints.diagnosis.update}/${diagnosisId}`;
  const data = await poster(url, eventData);
  return data;
}

export async function deleteDiagnosis(diagnosisId: string) {
  const URL_DELETE = `${endpoints.diagnosis.delete}/${diagnosisId}`;

  await deleteItem(URL_DELETE).then((data) => data);
}
