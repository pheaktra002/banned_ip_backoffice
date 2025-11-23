import { FilterType, FilterOption, FilterConfig } from '../types/filter-types';

export const createFilter = (
  id: string,
  label: string,
  type: FilterType,
  paramName: string,
  options?: {
    required?: boolean;
    placeholder?: string;
    options?: FilterOption[];
    defaultValue?: any;
  }
): FilterConfig => ({
  id,
  label,
  type,
  paramName,
  required: options?.required,
  placeholder: options?.placeholder,
  options: options?.options,
  defaultValue: options?.defaultValue,
});

// Common filter configurations
export const commonFilters = {
  startDate: createFilter('startDate', 'Start Date', 'date', 'startDate', {
    placeholder: 'Select start date',
    required: true,
  }),

  endDate: createFilter('endDate', 'End Date', 'date', 'endDate', {
    placeholder: 'Select end date',
    required: true,
  }),

  campus: (campusOptions: FilterOption[]) =>
    createFilter('campus', 'Campus', 'select', 'campus', {
      options: campusOptions,
      defaultValue: 'All',
      placeholder: 'Select campus',
    }),
  transferType: (transferOption: FilterOption[]) =>
    createFilter('inOut', 'Transfer Type', 'select', 'inOut', {
      options: transferOption,
      defaultValue: 'OUT',
      placeholder: 'Select transfer type',
    }),

  status: (statusOptions: FilterOption[]) =>
    createFilter('status', 'Status', 'select', 'status', {
      options: statusOptions,
      placeholder: 'Select status',
    }),

  patientId: createFilter('patientId', 'Patient ID', 'text', 'patientId', {
    placeholder: 'Enter patient ID',
  }),

  doctorId: createFilter('doctorId', 'Doctor ID', 'text', 'doctorId', {
    placeholder: 'Enter doctor ID',
  }),

  minAmount: createFilter('minAmount', 'Minimum Amount', 'number', 'minAmount', {
    placeholder: 'Enter minimum amount',
  }),

  maxAmount: createFilter('maxAmount', 'Maximum Amount', 'number', 'maxAmount', {
    placeholder: 'Enter maximum amount',
  }),

  drugName: (drugNameOptions: FilterOption[]) =>
    createFilter('drugName', 'Drug Name', 'select', 'drugName', {
      options: drugNameOptions,
      placeholder: 'Select drug name',
    }),
  reagentName: (reagentNameOptions: FilterOption[]) =>
    createFilter('reagentName', 'Reagent Name', 'select', 'reagentName', {
      options: reagentNameOptions,
      placeholder: 'Select reagent name',
    }),
};

// Initialize filter data based on filter configurations
export const initializeFilterData = (filters?: FilterConfig[]): Record<string, any> => {
  if (!filters) return {};

  const initialData: Record<string, any> = {};

  filters.forEach((filterConfig) => {
    if (filterConfig.defaultValue !== undefined) {
      initialData[filterConfig.id] = filterConfig.defaultValue;
    } else {
      // Set appropriate default values based on filter type
      switch (filterConfig.type) {
        case 'date':
          initialData[filterConfig.id] = null;
          break;
        case 'select':
          initialData[filterConfig.id] = filterConfig.options?.[0]?.value || '';
          break;
        case 'text':
          initialData[filterConfig.id] = '';
          break;
        case 'number':
          initialData[filterConfig.id] = '';
          break;
        default:
          initialData[filterConfig.id] = null;
      }
    }
  });

  return initialData;
};

// Validate required filters
export const validateFilters = (
  filterData: Record<string, any>,
  filters?: FilterConfig[]
): { isValid: boolean; missingFields: string[] } => {
  if (!filters) return { isValid: true, missingFields: [] };

  const missingFields: string[] = [];

  filters.forEach((filterConfig) => {
    if (filterConfig.required) {
      const value = filterData[filterConfig.id];
      if (value === null || value === undefined || value === '') {
        missingFields.push(filterConfig.label);
      }
    }
  });

  return {
    isValid: missingFields.length === 0,
    missingFields,
  };
};
