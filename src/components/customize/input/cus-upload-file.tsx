import * as React from 'react';
import {useCallback} from "react";

import {RHFUploadFile} from "../../hook-form/rhf-upload-file";

type prop = {
  name: string;
  setValue: any;

};
export default function CusUploadFile({ name,setValue }: prop) {
  const handleRemoveFile = useCallback((nameStr:string) => () => {
      setValue(nameStr, null);
    },
    [setValue]
  );

  const handleDropAvatar = useCallback((acceptedFiles: File[], nameStr: string) => {
    const newFile = acceptedFiles[0];
    if (newFile) {
      setValue(nameStr,
        Object.assign(newFile, {
          preview: URL.createObjectURL(newFile),
        })
      );
    }
  }, [setValue]);

  return (<RHFUploadFile onDrop={(e) => { handleDropAvatar(e, name)}} name={name} onDelete={handleRemoveFile(name)}/>);
}
