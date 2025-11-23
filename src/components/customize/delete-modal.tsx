import * as React from 'react';

import Box from '@mui/material/Box';

import Iconify from '../iconify';
import { ReturnType } from '../../hooks/use-boolean';
import MyConfirmDialog from '../custom-dialog/my-confirm-dialog';

type prop = {
  title?: string;
  content?: React.ReactNode;
  onDelete: VoidFunction;
  boolHook: ReturnType;
  btnText: string;
};

export default function DeleteModal({ onDelete, boolHook, btnText, title, content }: prop) {
  const deleteItem = btnText ?? '';
  return (
    <MyConfirmDialog
      clickAction={onDelete}
      open={boolHook.value}
      title={
        <Box sx={{ display: 'flex', alignItems: 'center' }}>
          <Iconify icon="meteocons:code-orange-fill" width="3em" height="3em" />{' '}
          {title || 'Attention'}
        </Box>
      }
      content={content || `Are you sure you want to delete ${deleteItem}?`}
      onClose={boolHook.onFalse}
      confirmColor='error'
      confirmText={
        <>
          Delete <Iconify icon="solar:trash-bin-minimalistic-line-duotone" />
        </>
      }
    />
  );
}
