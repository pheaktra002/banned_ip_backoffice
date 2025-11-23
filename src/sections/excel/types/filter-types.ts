export type FilterType = 'date' | 'select' | 'text' | 'number';

export interface FilterOption {
  value: string;
  label: string;
}

export interface FilterConfig {
  id: string;
  label: string;
  type: FilterType;
  required?: boolean;
  placeholder?: string;
  options?: FilterOption[]; // For select type
  defaultValue?: any;
  paramName: string; // The parameter name to send to the API
}

export interface ReportType {
  id: string;
  name: string;
  description: string;
  endpoint?: string;
  filters?: FilterConfig[]; // Optional filter configurations
}

export interface ExcelSection {
  id: string;
  title: string;
  description: string;
  icon: React.ReactNode;
  color: string;
  reports: ReportType[];
} 