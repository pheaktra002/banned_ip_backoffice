import { Box, useTheme, Typography } from "@mui/material";

import { useMockedUser } from "src/hooks/use-mocked-user";
import { useAuthenticatedImage } from "src/hooks/use-authenticated-image";

export default function ProfileSignature() {
    const { user } = useMockedUser();
    const theme = useTheme();
    const signatureImageUrl = useAuthenticatedImage(user?.signaturePath);

    return (
        <>
            <Typography variant="h5" mb={2}>Signature</Typography>
            <Box
                sx={{
                    display: 'flex',
                    justifyContent: 'center',
                    alignItems: 'center',
                    p: 2,
                    borderRadius: 1,
                    border: `1px dashed ${theme.palette.divider}`,
                    minHeight: 120,
                    maxWidth: 300,
                }}
            >
                {signatureImageUrl ? (
                    <Box
                        component="img"
                        src={signatureImageUrl}
                        alt="User Signature"
                        sx={{
                            maxWidth: '100%',
                            maxHeight: 100,
                            objectFit: 'contain',
                        }}
                    />
                ) : (
                    <Typography variant="body2" color="text.secondary">
                        No signature available
                    </Typography>
                )}
            </Box>
        </>
    );
}