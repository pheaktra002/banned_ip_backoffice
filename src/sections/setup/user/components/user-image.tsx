import { Box, Button, Avatar } from '@mui/material';
import CloudUploadIcon from '@mui/icons-material/CloudUpload';

import { ImageFile } from '../types';

interface UserImageProps {
    type: 'profile' | 'signature';
    image?: ImageFile;
    onImageChange: (file: File) => void;
}

export default function UserImage({ type, image, onImageChange }: UserImageProps) {
    const isProfile = type === 'profile';

    return (
        <Box sx={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 2 }}>
            {isProfile ? (
                <Avatar
                    src={image?.preview}
                    sx={{ width: 100, height: 100 }}
                />
            ) : (
                <Box
                    component="img"
                    src={image?.preview}
                    sx={{
                        maxWidth: 200,
                        maxHeight: 100,
                        objectFit: 'contain',
                        display: image?.preview ? 'block' : 'none'
                    }}
                />
            )}

            <Button
                component="label"
                variant="outlined"
                startIcon={<CloudUploadIcon />}
                fullWidth
            >
                {`Upload ${isProfile ? 'Profile Image' : 'Signature'}`}
                <input
                    type="file"
                    hidden
                    accept="image/*"
                    onChange={(e) => {
                        const file = e.target.files?.[0];
                        if (file) {
                            onImageChange(file);
                        }
                    }}
                />
            </Button>
        </Box>
    );
} 