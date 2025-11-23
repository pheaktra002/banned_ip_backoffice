import { FunctionComponent } from 'react';

export type SelectArray = {
  id: string;
  text: string;
};

type DatableColumnType = {
  name?: string;
  id?: string;
  label: string;
  align?: 'right' | 'left' | 'center';
  datatype?: 'string' | 'date' | 'select';
  selectArray?: SelectArray[];
  padding?: 'none' | 'normal';
  searchable?: boolean | false;
  orderable?: boolean | false;
  visible?: boolean | false;
  isSorted?: boolean;
  Render?: FunctionComponent<{ data: any; row: any }>;
};

export default DatableColumnType;
