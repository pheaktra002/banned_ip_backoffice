import 'react-image-crop/dist/ReactCrop.css';
import React, { useRef, useState, useCallback } from 'react';
import ReactCrop, { Crop, PixelCrop } from 'react-image-crop';

import {
  Box,
  Button,
  Dialog,
  Switch,
  DialogTitle,
  DialogContent,
  DialogActions,
  FormControlLabel,
} from '@mui/material';

type ImageCropperProps = {
  open: boolean;
  onClose: () => void;
  imageSrc: string;
  onCropComplete: (croppedImage: File) => void;
  aspectRatio?: number;
};

function cropToPixelCrop(crop: Crop, imageWidth: number, imageHeight: number): PixelCrop {
  if (crop.unit === '%') {
    return {
      x: (crop.x / 100) * imageWidth,
      y: (crop.y / 100) * imageHeight,
      width: (crop.width / 100) * imageWidth,
      height: (crop.height / 100) * imageHeight,
      unit: 'px',
    };
  }
  return {
    x: crop.x,
    y: crop.y,
    width: crop.width,
    height: crop.height,
    unit: 'px',
  };
}

function clampCropToImage(crop: PixelCrop, imageWidth: number, imageHeight: number): PixelCrop {
  const x = Math.max(0, crop.x);
  const y = Math.max(0, crop.y);
  let { width, height } = crop;

  if (x + width > imageWidth) {
    width = imageWidth - x;
  }
  if (y + height > imageHeight) {
    height = imageHeight - y;
  }

  return {
    x,
    y,
    width,
    height,
    unit: 'px',
  };
}

function getCroppedImage(image: HTMLImageElement, crop: PixelCrop): Promise<Blob> {
  const canvas = document.createElement('canvas');
  const scaleX = image.naturalWidth / image.width;
  const scaleY = image.naturalHeight / image.height;

  const ctx = canvas.getContext('2d');

  const pixelX = crop.x * scaleX;
  const pixelY = crop.y * scaleY;
  const pixelWidth = crop.width * scaleX;
  const pixelHeight = crop.height * scaleY;

  canvas.width = pixelWidth;
  canvas.height = pixelHeight;

  ctx?.drawImage(image, pixelX, pixelY, pixelWidth, pixelHeight, 0, 0, pixelWidth, pixelHeight);

  return new Promise((resolve, reject) => {
    canvas.toBlob((blob) => {
      if (!blob) {
        reject(new Error('Canvas is empty'));
        return;
      }
      resolve(blob);
    }, 'image/jpeg');
  });
}

export const ImageCropper: React.FC<ImageCropperProps> = ({
  open,
  onClose,
  imageSrc,
  onCropComplete,
  aspectRatio = 1,
}) => {
  const [crop, setCrop] = useState<Crop>();
  const [completedCrop, setCompletedCrop] = useState<PixelCrop | null>(null);
  const [isLoading, setIsLoading] = useState(false);
  const [useAspectRatio, setUseAspectRatio] = useState(false);
  const imgRef = useRef<HTMLImageElement>(null);

  const handleImageLoad = (e: React.SyntheticEvent<HTMLImageElement>) => {
    // Start crop at 10% padding from each side
    const initialCrop: Crop = {
      unit: '%',
      x: 10,
      y: 10,
      width: 80,
      height: 80,
    };

    setCrop(initialCrop);
  };

  const handleCrop = useCallback(async () => {
    if (!imgRef.current || !completedCrop) return;

    const pixelCrop = cropToPixelCrop(
      completedCrop,
      imgRef.current.naturalWidth,
      imgRef.current.naturalHeight
    );

    const clampedCrop = clampCropToImage(
      pixelCrop,
      imgRef.current.naturalWidth,
      imgRef.current.naturalHeight
    );

    setIsLoading(true);
    try {
      const blob = await getCroppedImage(imgRef.current, clampedCrop);
      const file = new File([blob], 'cropped-image.jpg', { type: 'image/jpeg' });
      onCropComplete(file);
      onClose();
    } catch (error) {
      console.error('Error cropping image:', error);
    } finally {
      setIsLoading(false);
    }
  }, [completedCrop, onClose, onCropComplete]);

  return (
    <Dialog open={open} onClose={onClose} maxWidth="md" fullWidth>
      <DialogTitle>
        <Box display="flex" justifyContent="space-between" alignItems="center">
          Crop Image
          <FormControlLabel
            control={
              <Switch
                checked={useAspectRatio}
                onChange={(e) => setUseAspectRatio(e.target.checked)}
              />
            }
            label="Lock Aspect Ratio"
          />
        </Box>
      </DialogTitle>

      <DialogContent>
        <Box
          sx={{
            width: '100%',
            height: '60vh',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            background: '#f5f5f5',
            borderRadius: 1,
            overflow: 'hidden',
          }}
        >
          <ReactCrop
            crop={crop}
            onChange={setCrop}
            onComplete={(c) => {
              if (c.width && c.height) {
                setCompletedCrop(c as PixelCrop);
              }
            }}
            aspect={useAspectRatio ? aspectRatio : undefined}
            ruleOfThirds
          >
            <img
              ref={imgRef}
              src={imageSrc}
              onLoad={handleImageLoad}
              alt="Crop me"
              style={{ maxWidth: '100%', maxHeight: '100%' }}
            />
          </ReactCrop>
        </Box>
      </DialogContent>

      <DialogActions>
        <Button onClick={onClose}>Cancel</Button>
        <Button
          color="primary"
          onClick={handleCrop}
          variant="contained"
          disabled={!completedCrop || isLoading}
        >
          {isLoading ? 'Cropping...' : 'Crop Image'}
        </Button>
      </DialogActions>
    </Dialog>
  );
};
