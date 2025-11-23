import uuid from 'react-uuid';

import TableRow from '@mui/material/TableRow';
import TableBody from '@mui/material/TableBody';
import TableCell from '@mui/material/TableCell';
import ListItemText from '@mui/material/ListItemText';

import { TableBodyPropType } from '../types';
import { EmptyOrLoading } from '../empty-or-loading';
import DatableColumnType from '../../../models/data-table-column';

const CustomTableCell = ({ column, row }: { column: DatableColumnType; row: any }) => {
    if (column.Render) {
        return (
            <TableCell align={column.align ? column.align : 'left'}>
                {column.Render({ data: column.id ? row[column.id!] : null, row })}
            </TableCell>
        );
    }

    return (
        <TableCell sx={{ typography: 'body2' }} align={column.align ? column.align : 'left'}>
            <ListItemText
                primary={row[`${column.name}`]}
                primaryTypographyProps={{ typography: 'body2' }}
            />
        </TableCell>
    );
};

export const EnhancedTableBody = ({
    autoIndex,
    loading,
    tableData,
    columns,
    page,
    rowsPerPage,
    isDisabledTbLoading = true,
}: TableBodyPropType) => {
    const visibleColumns = columns.filter(column => column.visible !== false);

    return (
        <TableBody>
            {tableData?.length
                ? tableData?.map((row: any, numKey: number) => (
                    <TableRow hover key={uuid()}>
                        {autoIndex && <TableCell key="autoIndex">{rowsPerPage * page + numKey + 1}</TableCell>}
                        {visibleColumns.map((column: DatableColumnType, colindex: number) => (
                            <CustomTableCell key={`${colindex}${column.name}`} column={column} row={row} />
                        ))}
                    </TableRow>
                ))
                : isDisabledTbLoading && <EmptyOrLoading loading={loading} />}
        </TableBody>
    );
}; 