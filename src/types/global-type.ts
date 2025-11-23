export type UseGetSWRReturns<T> = {
  dataRaw: T[];
  isLoading: boolean;
  error: unknown;
  isValidating: boolean;
  isEmpty: boolean;
  totalRecord: number;
  reloadTable: () => void;
};

export type TListDataTableSearchProps = {
  filterText: string | number | null;
  searchProp: any[];
  page: number;
  size: number;
  sortBy: string;
  ordinal: string;
};

export type TUseGetLookUpSWR = {
  id: string | number;
  name: string;
};
