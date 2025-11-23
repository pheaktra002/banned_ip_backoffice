import React from 'react';
import uuid from 'react-uuid';

import Box from '@mui/material/Box';
import { visuallyHidden } from '@mui/utils';
import TableRow from '@mui/material/TableRow';
import TableCell from '@mui/material/TableCell';
import TableHead from '@mui/material/TableHead';
import TableSortLabel from '@mui/material/TableSortLabel';

import { EnhancedTableProps } from '../types';

export function EnhancedTableHead(props: EnhancedTableProps) {
    const {
        order,
        orderBy,
        onRequestSort,
        columns,
        autoIndex,
    } = props;

    const createSortHandler = (property: string) => (event: React.MouseEvent<unknown>) => {
        onRequestSort(event, property);
    };

    const visibleColumns = columns.filter(column => column.visible !== false);

    return (
        <TableHead>
            <TableRow>
                {autoIndex ? (
                    <TableCell key={uuid()}>
                        <b>#</b>
                    </TableCell>
                ) : (
                    ''
                )}
                {visibleColumns.map((headCell) => (
                    <TableCell
                        key={uuid()}
                        align={headCell.align ? headCell.align : 'left'}
                        sortDirection={orderBy === headCell.id ? order : false}
                    >
                        {headCell.id && headCell.orderable && (
                            <TableSortLabel
                                active={orderBy === headCell.id}
                                direction={orderBy === headCell.id ? order : 'asc'}
                                onClick={createSortHandler(headCell.id!)}
                            >
                                <b>{headCell.label}</b>
                                {orderBy === headCell.id ? (
                                    <Box component="span" sx={visuallyHidden}>
                                        {order === 'desc' ? 'sorted descending' : 'sorted ascending'}
                                    </Box>
                                ) : null}
                            </TableSortLabel>
                        )}

                        {!(headCell.id && headCell.orderable) && <b>{headCell.label}</b>}
                    </TableCell>
                ))}
            </TableRow>
        </TableHead>
    );
} 