import useSWR from 'swr';
import {useMemo} from 'react';

import {poster, fetcher, endpoints, deleteItem} from 'src/utils/axios';

import {IUserTable} from "../types/user";

type prop = { limit: number; offset: number ;query?: string; };

export function useGetUser({ limit = 10, offset = 0 ,query}: prop) {
  const URL = `${endpoints.user.list}?limit=${limit}&offset=${offset}${query?`&query=${query}`:''}`;

  const { data, isLoading, error, isValidating,mutate } = useSWR(URL, fetcher);

  const memoizedValue = useMemo(
    () => ({
      users: (data?.data as IUserTable[]) || [],
      usersLoading: isLoading,
      usersError: error,
      usersValidating: isValidating,
      usersEmpty: !isLoading && !data?.data.length,
      totalRecord: data?.totalRecord || 30,
      reloadTable: mutate,
    }),
    [data?.data, data?.totalRecord, error, isLoading, isValidating, mutate]
  );

  return memoizedValue;
}
export async function createUser(eventData: IUserTable) {
  const url = endpoints.user.store;
  const data = await poster(url, eventData);
  return data;

}

export async function editUser(userId: string, eventData: IUserTable) {
  const url = `${endpoints.user.update}/${userId}`;
  const data = await poster(url, eventData);
  return data;
}

export async function deleteUser(userId: string) {
  const URL_DELETE = `${endpoints.user.delete}/${userId}`;

  await deleteItem(URL_DELETE).then((data) => data);
}
