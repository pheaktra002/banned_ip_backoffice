import { Grid, Typography } from "@mui/material";

import { useMockedUser } from "src/hooks/use-mocked-user";

export default function ProfileInformation() {
    const { user } = useMockedUser();
    const getGenderText = () => {
        if (user?.gender === 'male') return 'Male';
        if (user?.gender === 'female') return 'Female';
        return 'Not provided';
    };

    return (
        <Grid item xs={12} sm={8} md={9}>
            <Grid container spacing={2}>
                <Grid item xs={12} sm={6}>
                    <Typography variant="subtitle2" color="text.secondary">Full Name</Typography>
                    <Typography variant="body1">
                        {`${user?.firstName || ''} ${user?.lastName || ''}`}
                    </Typography>
                </Grid>

                <Grid item xs={12} sm={6}>
                    <Typography variant="subtitle2" color="text.secondary">Email</Typography>
                    <Typography variant="body1">{user?.email || 'Not provided'}</Typography>
                </Grid>

                <Grid item xs={12} sm={6}>
                    <Typography variant="subtitle2" color="text.secondary">Phone</Typography>
                    <Typography variant="body1">{user?.phone || 'Not provided'}</Typography>
                </Grid>

                <Grid item xs={12} sm={6}>
                    <Typography variant="subtitle2" color="text.secondary">Card ID</Typography>
                    <Typography variant="body1">{user?.cardId || 'Not provided'}</Typography>
                </Grid>

                <Grid item xs={12} sm={6}>
                    <Typography variant="subtitle2" color="text.secondary">Gender</Typography>
                    <Typography variant="body1">{getGenderText()}</Typography>
                </Grid>

                <Grid item xs={12} sm={6}>
                    <Typography variant="subtitle2" color="text.secondary">Date of Birth</Typography>
                    <Typography variant="body1">
                        {user?.dob
                            ? new Date(user.dob).toLocaleDateString('en-US', {
                                month: 'long',
                                day: 'numeric',
                                year: 'numeric'
                            })
                            : 'Not provided'}
                    </Typography>
                </Grid>
            </Grid>
        </Grid>
    );
}
