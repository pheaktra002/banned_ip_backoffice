import * as React from 'react';

import MenuItem from '@mui/material/MenuItem';
import IconButton from '@mui/material/IconButton';

import Iconify from '../iconify';
import CustomPopover, { usePopover } from '../custom-popover';

export default function ActionPopover({
  children,
  onAdd,
  onEdit,
  onShow,
  onDelete,
}: {
  children?: any;
  onAdd?: VoidFunction;
  onEdit?: VoidFunction;
  onShow?: VoidFunction;
  onDelete?: VoidFunction;
}) {
  const popover = usePopover();

  return (
    <>
      <IconButton color={popover.open ? 'inherit' : 'default'} onClick={popover.onOpen}>
        <Iconify icon="eva:more-vertical-fill" />
      </IconButton>
      <CustomPopover
        open={popover.open}
        onClose={popover.onClose}
        arrow="right-center"
        sx={{ width: 300 }}
      >
        {children}

        {onAdd && (
          <MenuItem onClick={onAdd}>
            <Iconify icon="solar:pen-bold" />
            Add
          </MenuItem>
        )}

        {onShow && (
          <MenuItem onClick={onShow}>
            <Iconify icon="solar:eye-bold" />
            Show
          </MenuItem>
        )}

        {onEdit && (
          <MenuItem onClick={onEdit}>
            <Iconify icon="solar:pen-bold" />
            Edit
          </MenuItem>
        )}
        {onDelete && (
          <MenuItem onClick={onDelete}>
            <Iconify sx={{ color: 'error.main' }} icon="solar:trash-bin-trash-bold" />
            Delete
          </MenuItem>
        )}
      </CustomPopover>
    </>
  );
}
