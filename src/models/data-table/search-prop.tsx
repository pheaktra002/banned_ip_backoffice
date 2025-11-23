import DatableColumnType from '../data-table-column';

export type propertyType = {
  propName: string;
  value: string | Date | 'select' | null | boolean;
  type: string;
};

export type SearchProps = {
  filterColumn?: DatableColumnType[];
  searchFunction: Function;
  searchValue: string;
  propSearch: propertyType[] | [];
  setPropSearch: Function;
};
