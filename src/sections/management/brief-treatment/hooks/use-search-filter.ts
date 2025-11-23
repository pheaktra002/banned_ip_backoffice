import { useMemo } from 'react';

import { VisitDTO } from 'src/models/treatment/visit-dto';

interface UseSearchFilterProps {
  data: VisitDTO[];
  searchQuery: string;
  searchFields?: (keyof VisitDTO)[];
}

export function useSearchFilter({
  data,
  searchQuery,
  searchFields = ['patientCode', 'patientName']
}: UseSearchFilterProps) {
  const filteredData = useMemo(() => {
    if (!searchQuery.trim()) {
      return data;
    }

    const query = searchQuery.toLowerCase().trim();

    return data.filter((row: VisitDTO) => searchFields.some(field => {
      const fieldValue = row[field];
      if (typeof fieldValue === 'string') {
        return fieldValue.toLowerCase().includes(query);
      }
      return false;
    }));
  }, [data, searchQuery, searchFields]);

  return filteredData;
} 