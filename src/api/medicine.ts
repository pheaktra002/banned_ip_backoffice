import useSWR from 'swr';
import {useMemo} from 'react';

import {poster, fetcher, endpoints, deleteItem} from 'src/utils/axios';

import {IMedicineTable} from "../types/medicine";

type prop = { limit: number; offset: number ;query?: string; };

export function useGetMedicine({ limit = 10, offset = 0 ,query}: prop) {
  const URL = `${endpoints.medicine.list}?limit=${limit}&offset=${offset}${query?`&query=${query}`:''}`;

  const { data, isLoading, error, isValidating,mutate } = useSWR(URL, fetcher);

  const memoizedValue = useMemo(
    () => ({
      medicines: (data?.data as IMedicineTable[]) || [],
      medicinesLoading: isLoading,
      medicinesError: error,
      medicinesValidating: isValidating,
      medicinesEmpty: !isLoading && !data?.data.length,
      totalRecord: data?.totalRecord || 30,
      reloadTable: mutate,
    }),
    [data?.data, data?.totalRecord, error, isLoading, isValidating, mutate]
  );

  return memoizedValue;
}
export async function createMedicine(eventData: IMedicineTable) {
  const url = endpoints.medicine.store;
  const data = await poster(url, eventData);
  return data;

}

export async function editMedicine(medicineId: string, eventData: IMedicineTable) {
  const url = `${endpoints.medicine.update}/${medicineId}`;
  const data = await poster(url, eventData);
  return data;
}

export async function deleteMedicine(medicineId: string) {
  const URL_DELETE = `${endpoints.medicine.delete}/${medicineId}`;

  await deleteItem(URL_DELETE).then((data) => data);
}
