import DatableColumnType from 'src/models/data-table-column';
import { propertyType } from 'src/models/data-table/search-prop';

export interface EnhancedTableProps {
    numSelected: number;
    onRequestSort: (event: React.MouseEvent<unknown>, property: string) => void;
    order: 'asc' | 'desc';
    orderBy: string;
    rowCount: number;
    autoIndex?: boolean;
    columns: DatableColumnType[];
}

export interface EnhancedTableToolbarProps {
    FilterComponent?: React.ComponentType<any>;
    filterColumn?: DatableColumnType[];
    searchFunction: Function;
    searchValue: string;
    propSearch: object[];
    setPropSearch: Function;
    btnAction?: VoidFunction;
    btnText?: string;
}

export interface TableBodyPropType {
    loading: boolean;
    tableData: any;
    columns: DatableColumnType[];
    page: number;
    rowsPerPage: number;
    autoIndex: boolean;
    isDisabledTbLoading?: boolean;
}

export interface AsyncDataTablePropsType {
    dataUrl: string;
    columns: DatableColumnType[];
    label?: string;
    hideFilter?: boolean;
    hideHeader?: boolean;
    FilterComponent?: React.ComponentType<any>;
    refreshPage: boolean;
    debounceTime?: number;
    orderByDef?: string;
    orderDef?: 'asc' | 'desc';
    autoIndex?: boolean;
    mockData?: any;
    btnAction?: VoidFunction;
    btnText?: string;
    isDisabledTbLoading?: boolean;
    defaultFilterProp?: propertyType[];
    defaultFilterVals?: propertyType[];
    fetchSize?: number;
    onFilterChange?: (filters: propertyType[]) => void;
} 