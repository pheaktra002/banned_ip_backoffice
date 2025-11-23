import { Card, Grid, Stack, Button, Divider, Typography } from '@mui/material';

import { useBoolean } from 'src/hooks/use-boolean';

import { useAuthContext } from 'src/auth/hooks';

import MyModal from 'src/components/customize/my-modal';
import MyContainer from 'src/components/customize/my-container';

import UserForm from 'src/sections/setup/user/form/user-form';
import PasswordChangeForm from 'src/sections/setup/user/form/password-change-form';

import ProfileImage from './components/profile-image';
import ProfileSignature from './components/profile-signature';
import ProfileInformation from './components/profile-information';

export default function ProfileIndex() {
    const { user, refreshUser } = useAuthContext();

    const editProfile = useBoolean();
    const changePassword = useBoolean();

    const handleSuccess = async () => {
        await refreshUser();
        editProfile.onFalse();
        changePassword.onFalse();
    };

    const handleError = (error: string) => {
        console.error('Error:', error);
    };

    return (
        <MyContainer title="User Profile">
            <Grid container spacing={3}>
                <Grid item xs={12}>
                    <Card sx={{ p: 3 }}>
                        <Stack direction="row" justifyContent="space-between" alignItems="center" mb={3}>
                            <Typography variant="h5">My Profile</Typography>
                            <Stack direction="row" spacing={1}>
                                <Button
                                    variant="outlined"
                                    color="primary"
                                    onClick={editProfile.onTrue}
                                >
                                    Edit Profile
                                </Button>
                                <Button
                                    variant="outlined"
                                    color="warning"
                                    onClick={changePassword.onTrue}
                                >
                                    Change Password
                                </Button>
                            </Stack>
                        </Stack>

                        <Grid container spacing={2}>
                            {/* Profile Image with refresh key */}
                            <ProfileImage />

                            {/* User Information */}
                            <ProfileInformation />
                        </Grid>

                        <Divider sx={{ my: 3 }} />

                        {/* Signature Section with refresh key */}
                        <ProfileSignature />
                    </Card>
                </Grid>
            </Grid>

            {/* Edit Profile Modal */}
            <MyModal
                width="md"
                hookBoolean={editProfile}
                formName="Edit Profile"
            >
                <UserForm
                    currentEvent={{
                        ...user,
                        id: user?.id || 0,
                        gender: user?.gender || '',
                        state: user?.state || 1,
                        username: user?.username || '',
                        firstName: user?.firstName || '',
                        lastName: user?.lastName || '',
                        campus: user?.campus || ''
                    }}
                    onDone={handleSuccess}
                    onClose={editProfile.onFalse}
                    onError={handleError}
                    roles={user?.roleList || []}
                    hideSentitive
                />
            </MyModal>

            {/* Change Password Modal */}
            <MyModal
                width="sm"
                hookBoolean={changePassword}
                formName="Change Password"
            >
                <PasswordChangeForm
                    userId={user?.id}
                    username={user?.username}
                    onDone={handleSuccess}
                    onClose={changePassword.onFalse}
                    onError={handleError}
                />
            </MyModal>
        </MyContainer>
    );
}
