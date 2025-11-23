import React, { useState } from 'react';

import { Box, Card, Button, Tooltip, Collapse, IconButton, CardHeader } from '@mui/material';

import Iconify from '../../iconify';
import { EnhancedTableToolbarProps } from '../types';

export const EnhancedTableToolbar: React.FC<EnhancedTableToolbarProps> = ({
    FilterComponent,
    filterColumn,
    searchFunction,
    searchValue,
    propSearch,
    setPropSearch,
    btnAction,
    btnText,
}) => {
    const [collapse, setCollapse] = useState<boolean>(true);
    const handleClickFilter = () => {
        setCollapse(!collapse);
    };

    return (
        <Card sx={collapse ? { mb: 3, pb: 1 } : { mb: 3, pb: 2.5 }}>
            <CardHeader
                title="Filter"
                action={
                    <>
                        <Tooltip title={collapse ? 'Close filter' : 'Open filter'} placement="top" arrow>
                            <IconButton
                                color={collapse ? 'error' : 'info'}
                                aria-label="filter"
                                onClick={handleClickFilter}
                            >
                                {collapse ? (
                                    <Iconify icon="mingcute:up-fill" />
                                ) : (
                                    <Iconify icon="mingcute:down-fill" />
                                )}
                            </IconButton>
                        </Tooltip>
                        {btnAction ? (
                            <Button variant="text" size="small" type="button" color="primary" onClick={btnAction}>
                                <Iconify icon="mingcute:add-line" />
                                &nbsp;{btnText || ''}
                            </Button>
                        ) : (
                            ''
                        )}
                    </>
                }
            />

            <Collapse in={collapse} timeout="auto" unmountOnExit>
                <Box sx={{ padding: '0 1rem 1rem 1rem' }}>
                    {FilterComponent && (
                        <FilterComponent
                            filterColumn={filterColumn}
                            searchFunction={searchFunction}
                            searchValue={searchValue}
                            propSearch={propSearch}
                            setPropSearch={setPropSearch}
                        />
                    )}
                </Box>
            </Collapse>
        </Card>
    );
}; 