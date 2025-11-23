import * as React from 'react';
import {useCallback} from "react";

import Button from "@mui/material/Button";

import {deleteApi} from "../../api/api-form";
import {ConfirmDialog} from "../custom-dialog";

interface ReturnType {
  value: boolean;
  onTrue: () => void;
  onFalse: () => void;
  onToggle: () => void;
  setValue: React.Dispatch<React.SetStateAction<boolean>>;
}

type props = {
  hookBoolean: ReturnType;
  content: any;
  id: string | string[];
  url: string;
  onDone: VoidFunction;
};


export default function ConfirmModal({
                                       id,
                                       onDone,
                                       url,
                                       content,
                                       hookBoolean,
                                     }: props) {

  const handleDeleteRow = useCallback(
    async () => {
      try {

        if (Array.isArray(id)) {

          id.map(async (rowId, index) => {
            await deleteApi(`${url}/${rowId.toString()}`);
            if(id.length===index+1)  onDone()
          });
        } else {
          await deleteApi(`${url}/${id}`)
          onDone()
        }

      } catch (error) {
        console.error(error);
      }
    },
    [id, onDone, url]
  );

  return (
    <ConfirmDialog
      open={hookBoolean.value}
      onClose={hookBoolean.onFalse}
      title="Delete"
      content={content}
      action={
        <Button
          variant="contained"
          color="error"
          onClick={() => {
            handleDeleteRow();
            hookBoolean.onFalse();
          }}
        >
          Delete
        </Button>
      }
    />
  );
}
