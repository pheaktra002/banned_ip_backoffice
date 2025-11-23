import dayjs from 'dayjs';

import { Box } from '@mui/system';
import { Grid, MenuItem } from '@mui/material';
import { DatePicker } from '@mui/x-date-pickers';

import { useCampusLookup } from 'src/api/lookup/use-campus-lookup';

import Required from 'src/components/customize/required';
import { RHFSelect, RHFTextField } from 'src/components/hook-form';

import { ImageFile } from '../types';
import UserImage from '../components/user-image';

/**
 * Props for the BasicInfoFields component
 */
interface BasicInfoFieldsProps {
  dobState: Date | null;
  profileImage?: ImageFile;
  signatureImage?: ImageFile;
  onDateChange: (date: Date | null) => void;
  onProfileChange: (file: File) => void;
  onSignatureChange: (file: File) => void;
}

/**
 * Renders the basic user information fields
 */
export function BasicInfoFields({
  dobState,
  profileImage,
  signatureImage,
  onDateChange,
  onProfileChange,
  onSignatureChange,
}: BasicInfoFieldsProps) {
  const { searchList } = useCampusLookup();

  return (
    <Grid container spacing={2}>
      {/* Hidden ID field */}
      <Grid item xs={12} sx={{ display: 'none' }}>
        <RHFTextField name="id" label="ID" />
      </Grid>

      <Grid item xs={12} sm={6} md={4} lg={3}>
        <RHFTextField name="username" label={<Required title="Username" />} />
      </Grid>

      <Grid item xs={12} sm={6} md={4} lg={3}>
        <RHFTextField name="firstName" label={<Required title="First Name Latin" />} />
      </Grid>

      <Grid item xs={12} sm={6} md={4} lg={3}>
        <RHFTextField name="lastName" label={<Required title="Last Name Latin" />} />
      </Grid>

      <Grid item xs={12} sm={6} md={4} lg={3}>
        <DatePicker
          label="Date of Birth"
          format="MMM DD, YYYY"
          sx={{ width: '100%' }}
          value={dobState ? dayjs(dobState) : null}
          maxDate={dayjs()}
          onChange={(date) => {
            onDateChange(date ? date.toDate() : null);
          }}
          slotProps={{
            textField: { fullWidth: true },
          }}
        />
      </Grid>

      <Grid item xs={12} sm={6} md={4} lg={3}>
        <RHFTextField name="email" type="email" label="Email" />
      </Grid>

      <Grid item xs={12} sm={6} md={4} lg={3}>
        <RHFTextField name="phone" label="Phone number" />
      </Grid>

      <Grid item xs={12} sm={6} md={4} lg={3}>
        <RHFSelect name="gender" label={<Required title="Gender" />}>
          <MenuItem value="M">Male</MenuItem>
          <MenuItem value="F">Female</MenuItem>
        </RHFSelect>
      </Grid>

      <Grid item xs={12} sm={6} md={4} lg={3}>
        <RHFTextField name="cardId" label={<Required title="Card ID" />} />
      </Grid>

      <Grid item xs={12} sm={6} md={4} lg={3}>
        <RHFTextField name="position" label={<Required title="Position" />} />
      </Grid>

      <Grid item xs={12} sm={6} md={4} lg={3}>
        <RHFSelect name="state" label={<Required title="Status" />}>
          <MenuItem value="1">Active</MenuItem>
          <MenuItem value="0">Inactive</MenuItem>
          <MenuItem value="-1">Blocked</MenuItem>
        </RHFSelect>
      </Grid>

      <Grid item xs={12} sm={6} md={4} lg={3}>
        <RHFSelect name="campus" label={<Required title="Campus" />}>
          {searchList.map((campus) => (
            <MenuItem key={campus.value} value={campus.value}>
              {campus.label}
            </MenuItem>
          ))}
        </RHFSelect>
      </Grid>

      <Grid item xs={12}>
        <Grid container spacing={2}>
          <Grid item xs={12} sm={6}>
            <Box
              sx={{
                width: '100%',
                display: 'flex',
                flexDirection: 'column',
                alignItems: 'center',
                padding: 2,
                border: '1px dashed #ccc',
                borderRadius: 1,
                backgroundColor: '#f9f9f9',
              }}
            >
              <UserImage type="profile" image={profileImage} onImageChange={onProfileChange} />
            </Box>
          </Grid>

          <Grid item xs={12} sm={6}>
            <Box
              sx={{
                width: '100%',
                display: 'flex',
                flexDirection: 'column',
                alignItems: 'center',
                padding: 2,
                border: '1px dashed #ccc',
                borderRadius: 1,
                backgroundColor: '#f9f9f9',
              }}
            >
              <UserImage
                type="signature"
                image={signatureImage}
                onImageChange={onSignatureChange}
              />
            </Box>
          </Grid>
        </Grid>
      </Grid>
    </Grid>
  );
}
