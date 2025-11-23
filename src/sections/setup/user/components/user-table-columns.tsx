import { Stack, Avatar, MenuItem, Typography, ListItemText } from '@mui/material';

import { useAuthenticatedImage } from 'src/hooks/use-authenticated-image';

import DatableColumnType from 'src/models/data-table-column';

import Label from 'src/components/label';
import Iconify from 'src/components/iconify';
import ActionPopover from 'src/components/customize/action-popover';

import { User, userStatues } from '../types';

interface UserTableColumnProps {
    onEdit: (user: User) => void;
    onDelete: (user: User) => void;
    onPasswordChange: (user: User) => void;
    onNeedToChangePassword: (user: User) => void;
}

export const getUserColumns = ({
    onEdit,
    onDelete,
    onPasswordChange,
    onNeedToChangePassword
}: UserTableColumnProps): DatableColumnType[] => [
        {
            name: 'fullName',
            id: 'fullName',
            label: 'Full name',
            searchable: false,
            orderable: false,
            Render: ({ row }: { row: User }) => {
                const profileImageUrl = useAuthenticatedImage(row.profilePath);
                const fullName = `${row.lastName} ${row.firstName}`;
                return (
                    <Stack direction="row" alignItems="center" spacing={2}>
                        <Avatar alt={fullName} src={profileImageUrl ?? fullName} />
                        <ListItemText
                            primary={`${row.firstName} ${row.lastName}`}
                            secondary={row.email}
                            primaryTypographyProps={{ typography: 'body2' }}
                            secondaryTypographyProps={{
                                component: 'span',
                                color: 'text.disabled',
                            }}
                        />
                    </Stack>
                );
            },
        },
        {
            name: 'firstName',
            id: 'first_name',
            label: 'First Name',
            searchable: true,
            orderable: true,
            datatype: 'string',
            visible: false,
        },
        {
            name: 'lastName',
            id: 'last_name',
            label: 'Last Name',
            searchable: true,
            orderable: true,
            datatype: 'string',
            visible: false,
        },
        {
            name: 'username',
            id: 'username',
            label: 'Username',
            searchable: true,
            orderable: true,
        },
        {
            name: 'email',
            id: 'email',
            label: 'Email',
            searchable: false,
            orderable: false,
            datatype: 'string',
        },
        {
            name: 'position',
            id: 'position',
            label: 'Position',
            searchable: false,
            orderable: false,
            datatype: 'string',
        },
        {
            name: 'authoritySet',
            id: 'authority_set',
            label: 'Role',
            searchable: false,
            orderable: false,
            Render: ({ row }: { row: User }) => (
                <div style={{ display: 'flex', gap: 8, flexWrap: 'wrap' }}>
                    {(row.authoritySet?.length || 0) > 0 ? (
                        row.authoritySet?.map((role: string, index: number) => (
                            <Stack key={index}>
                                <Label sx={{ m: 0.2 }} color="default" variant="soft">
                                    {role}
                                </Label>
                            </Stack>
                        ))
                    ) : (
                        <Typography variant="body2" color="text.secondary">
                            No roles
                        </Typography>
                    )}
                </div>
            ),
        },
        {
            name: 'state',
            id: 'state',
            label: 'Status',
            searchable: false,
            orderable: false,
            Render: ({ row }: { row: User }) => (
                <Label
                    variant="soft"
                    color={
                        (row.state === userStatues.ACTIVE && 'success') ||
                        (row.state === userStatues.BLOCKED && 'error') ||
                        'default'
                    }
                >
                    {
                        row.state === userStatues.ACTIVE && 'Active' ||
                        row.state === userStatues.INACTIVE && 'Inactive' ||
                        'Blocked'
                    }
                </Label>
            ),
        },
        {
            name: 'action',
            id: 'action',
            label: 'Action',
            Render: ({ row }: { row: User }) => (
                <ActionPopover
                    onEdit={() => onEdit(row)}
                    onDelete={() => onDelete(row)}
                >
                    <MenuItem onClick={() => onPasswordChange(row)}>
                        <Iconify icon="solar:key-bold" />
                        Change password
                    </MenuItem>
                    <MenuItem onClick={() => onNeedToChangePassword(row)}>
                        <Iconify icon="solar:lock-keyhole-bold" />
                        Need to change password
                    </MenuItem>
                </ActionPopover>
            ),
        },
    ]; 