import { endpoints } from "src/utils/axios";

import { useGetSWR } from "src/api/treatment";

interface UseMainValueListOptions {
  valueKey?: string;
  labelKey?: string;
}

export interface MainValueListItem {
  value: string;
  label: string;
  rawValue?: string | null; // The 'value' field from database
  abbreviation?: string;
}

export function useMainValueList(type: string, options?: UseMainValueListOptions): MainValueListItem[] {
  const { valueKey = "nameEn", labelKey = "nameEn" } = options || {};

  const { data: response } = useGetSWR(
    `${endpoints.mainValue.byType}?type=${type}`
  );

  const list = (response?.data || []).map((item: any) => ({
    value: item[valueKey],
    label: item[labelKey],
    rawValue: item.value || null, // Include the raw 'value' field from DB
    abbreviation: item.abbreviation,
  }));

  return list;
}
