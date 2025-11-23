import { useState, useEffect, useCallback } from 'react';

import { ImageCropper } from './image-cropper';
import { RHFUploadAvatar } from '../../hook-form';
import { fData } from '../../../utils/format-number';

type prop = {
  name: string;
  setValue: (name: string, value: File, options?: { shouldValidate: boolean }) => void;
};
type FileWithPreview = File & { preview: string };

export default function CusUploadImage({ name, setValue }: prop) {
  const fileSize = 3145728; // 3MB
  const [imageToCrop, setImageToCrop] = useState<string | null>(null);
  const [file, setFile] = useState<FileWithPreview | string | null>(null);

  const handleDropAvatar = useCallback((acceptedFiles: File[]) => {
    const newFile = acceptedFiles[0];
    if (newFile) {
      const withPreview: FileWithPreview = Object.assign(newFile, {
        preview: URL.createObjectURL(newFile),
      });
      setFile(withPreview);
      setImageToCrop(withPreview.preview);
    }
  }, []);

  const handleCropComplete = useCallback(
    (croppedImage: File) => {
      const previewUrl = URL.createObjectURL(croppedImage);
      const fileWithPreview: FileWithPreview = Object.assign(croppedImage, { preview: previewUrl });

      setValue(name, croppedImage, { shouldValidate: true });
      setFile(fileWithPreview);

      if (imageToCrop) {
        URL.revokeObjectURL(imageToCrop);
        setImageToCrop(null);
      }
    },
    [imageToCrop, name, setValue]
  );

  useEffect(
    () => () => {
      if (file && typeof file !== 'string') {
        URL.revokeObjectURL((file as FileWithPreview).preview);
      }
      if (imageToCrop) {
        URL.revokeObjectURL(imageToCrop);
      }
    },
    [file, imageToCrop]
  );

  const handleCloseCropper = useCallback(() => {
    if (imageToCrop) {
      URL.revokeObjectURL(imageToCrop);
      setImageToCrop(null);
    }
  }, [imageToCrop]);

  return (
    <>
      <RHFUploadAvatar
        maxSize={fileSize}
        validator={(fileData) => {
          if (fileData.size > fileSize) {
            return {
              code: 'file-too-large',
              message: `File is larger than ${fData(fileSize)}`,
            };
          }
          return null;
        }}
        onDrop={(acceptedFiles) => {
          handleDropAvatar(acceptedFiles);
        }}
        name={name}
      />
      {imageToCrop && (
        <ImageCropper
          open={!!imageToCrop}
          onClose={handleCloseCropper}
          imageSrc={imageToCrop}
          onCropComplete={handleCropComplete}
          aspectRatio={1}
        />
      )}
    </>
  );
}
