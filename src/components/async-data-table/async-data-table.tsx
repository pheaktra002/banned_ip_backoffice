import { m } from 'framer-motion';
import React, { useRef, useState, useEffect } from 'react';

import Table from '@mui/material/Table';
import Paper from '@mui/material/Paper';
import TableContainer from '@mui/material/TableContainer';
import TablePagination from '@mui/material/TablePagination';

import Scrollbar from '../scrollbar';
import useHttp from '../../hooks/http';
import { AsyncDataTablePropsType } from './types';
import { EnhancedTableHead } from './components/TableHead';
import { EnhancedTableBody } from './components/TableBody';
import { EnhancedTableToolbar } from './components/TableToolbar';

const AsyncDataTable = ({
    dataUrl,
    columns,
    FilterComponent,
    refreshPage = false,
    autoIndex,
    orderByDef = 'created_at',
    orderDef = 'desc',
    debounceTime = 500,
    btnAction,
    btnText,
    hideFilter,
    hideHeader,
    isDisabledTbLoading,
    defaultFilterProp = [],
    defaultFilterVals = [],
    fetchSize,
    onFilterChange,
}: AsyncDataTablePropsType) => {
    const [order, setOrder] = useState<'asc' | 'desc'>(orderDef);
    const [orderBy, setOrderBy] = useState(orderByDef);
    const [selected] = useState<readonly number[]>([]);
    const [page, setPage] = useState(0);
    const [rowsPerPage, setRowsPerPage] = useState(fetchSize ?? 10);
    const [search, setSearch] = useState('');
    const [propSearch, setPropSearch] = useState(defaultFilterProp);
    const [isFetching, setIsFetching] = useState(false);

    // Keep track of previous search values to detect changes
    const prevSearchRef = useRef(search);
    const prevPropSearchRef = useRef(propSearch);

    const { loading: tableLoading, data: requestData, sendRequest } = useHttp();

    const tableData = requestData?.content || requestData;
    const totalFilter = requestData?.totalElements || requestData?.length;

    useEffect(() => {
        if (onFilterChange) {
            onFilterChange([...propSearch]);
        }
        // eslint-disable-next-line react-hooks/exhaustive-deps
    }, [propSearch]);

    // Fetch data with controlled timing
    const fetchData = async () => {
        if (isFetching) return;

        setIsFetching(true);
        try {
            // Check if search parameters have changed
            const searchChanged = prevSearchRef.current !== search;
            const propSearchChanged = JSON.stringify(prevPropSearchRef.current) !== JSON.stringify(propSearch);

            // If search parameters changed, use page 0; otherwise use current page
            const pageToUse = (searchChanged || propSearchChanged) ? 0 : page;

            // Update refs for next comparison
            prevSearchRef.current = search;
            prevPropSearchRef.current = propSearch;

            // Reset page state if we're using page 0 due to search changes
            if (pageToUse === 0 && page !== 0) {
                setPage(0);
            }

            // Always include defaultFilterVals in searchProp
            const combinedSearchProp = [...defaultFilterVals, ...propSearch];

            const postData = {
                filterText: search || null,
                searchProp: combinedSearchProp.length > 0 ? combinedSearchProp : null,
                page: pageToUse,
                size: rowsPerPage,
                sortBy: orderBy,
                ordinal: order,
            };

            await sendRequest(dataUrl, 'POST', postData);
        } finally {
            setIsFetching(false);
        }
    };

    useEffect(() => {
        // The debounce has already been applied in the FilterHeader component
        // This effect now focuses on fetching data when dependencies change
        fetchData();
        // eslint-disable-next-line react-hooks/exhaustive-deps
    }, [dataUrl, rowsPerPage, page, search, orderBy, order, propSearch, refreshPage]);

    const handleRequestSort = (event: React.MouseEvent<unknown>, property: string) => {
        setOrder((preOrder) => (preOrder === 'asc' ? 'desc' : 'asc'));
        setOrderBy(property);
    };

    const handleChangePage = (event: unknown, newPage: number) => {
        setPage(newPage);
    };

    const handleChangeRowsPerPage = (event: React.ChangeEvent<HTMLInputElement>) => {
        setRowsPerPage(parseInt(event.target.value, 10));
        setPage(0);
    };

    const filterColumn = columns.filter((e) => e.searchable === true);

    return (
        <Paper>
            {!hideFilter && (
                <EnhancedTableToolbar
                    FilterComponent={FilterComponent}
                    filterColumn={filterColumn}
                    propSearch={propSearch}
                    setPropSearch={setPropSearch}
                    searchFunction={setSearch}
                    searchValue={search}
                    btnAction={btnAction}
                    btnText={btnText}
                />
            )}

            <m.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ duration: 0.5 }}>
                <TableContainer sx={{ position: 'relative', overflow: 'unset' }}>
                    <Scrollbar>
                        <Table sx={{ width: '100%' }} aria-labelledby="tableTitle" size="small">
                            {!hideHeader && (
                                <EnhancedTableHead
                                    numSelected={selected.length}
                                    order={order}
                                    orderBy={orderBy}
                                    autoIndex={autoIndex}
                                    onRequestSort={handleRequestSort}
                                    rowCount={tableData?.records?.length || 0}
                                    columns={columns}
                                />
                            )}

                            <EnhancedTableBody
                                autoIndex={autoIndex || false}
                                loading={tableLoading}
                                tableData={tableData}
                                columns={columns}
                                page={page}
                                rowsPerPage={rowsPerPage}
                                isDisabledTbLoading={isDisabledTbLoading}
                            />
                        </Table>
                    </Scrollbar>
                </TableContainer>

                <TablePagination
                    rowsPerPageOptions={[5, 10, 25, 50]}
                    component="div"
                    count={totalFilter ?? 0}
                    rowsPerPage={rowsPerPage}
                    page={page}
                    onPageChange={handleChangePage}
                    onRowsPerPageChange={handleChangeRowsPerPage}
                />
            </m.div>
        </Paper>
    );
};

export default AsyncDataTable; 