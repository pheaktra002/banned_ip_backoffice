

import Required from 'src/components/customize/required';
import { RHFAutocomplete } from 'src/components/hook-form';

import { Role } from '../types';
/**
 * Props for the RoleField component
 */
interface RoleFieldProps {
    roles: Role[];
}

/**
 * Renders the role selection field
 */
export function RoleField({ roles }: RoleFieldProps) {
    return (
        <RHFAutocomplete
            name="roleList"
            label={<Required title="User Role" />}
            placeholder="Choose Role"
            fullWidth
            options={roles}
            multiple
            getOptionLabel={(option: any) => option.authority}
            isOptionEqualToValue={(option: any, value: any) => option.id === value.id}
        />
    );
} 