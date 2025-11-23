import { Box, Grid, useTheme, Typography } from "@mui/material";

import { useMockedUser } from "src/hooks/use-mocked-user";
import { useAuthenticatedImage } from "src/hooks/use-authenticated-image";

export default function ProfileImage() {
    const { user } = useMockedUser();
    const theme = useTheme();
    const profileImageUrl = useAuthenticatedImage(user?.profilePath);

    return (
        <Grid item xs={12} sm={4} md={3} sx={{ textAlign: 'center' }}>
            <Box
                component="img"
                src={profileImageUrl || ''}
                alt={user?.username || 'User Profile'}
                sx={{
                    width: 150,
                    height: 150,
                    borderRadius: '50%',
                    objectFit: 'cover',
                    border: `1px solid ${theme.palette.divider}`,
                    mb: 2,
                }}
            />
            <Typography variant="subtitle1">{user?.username}</Typography>
            <Typography variant="body2" color="text.secondary">
                {user?.position}
            </Typography>
        </Grid>
    )
}