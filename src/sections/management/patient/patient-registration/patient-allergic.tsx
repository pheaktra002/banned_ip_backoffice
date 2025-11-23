import { useEffect } from 'react';
import { useFieldArray, useFormContext } from 'react-hook-form';

import { Box } from '@mui/system';
import Card from '@mui/material/Card';
import { Tooltip } from '@mui/material';
import IconButton from '@mui/material/IconButton';

import { RHFTextField } from 'src/components/hook-form';

import Iconify from '../../../../components/iconify';

// type Props = {
//   allergies: string[];
// };

export default function PatientAllergic() {
  const { control } = useFormContext();

  // Change to use simple strings in the array
  const { fields, append, remove } = useFieldArray({
    control,
    name: 'allergies',
  });

  const handleAddContact = () => {
    // Append an empty string instead of an empty object
    append('');
  };

  useEffect(() => {
    if (fields.length === 0) {
      handleAddContact();
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [fields]);

  return (
    <>
      {fields.map((field, index) => (
        <Card key={field.id}>
          <Box display="flex" p={1}>
            <RHFTextField
              // Update the field name to refer directly to the array item
              name={`allergies[${index}]`}
              label={`Allergic ${index + 1}`}
              sx={{ mr: '5px' }}
            />
            {index === 0 ? (
              <Tooltip title="Quick Add" placement="top" arrow>
                <IconButton sx={{ px: '15px' }} color="success" onClick={() => handleAddContact()}>
                  <Iconify icon="eva:plus-outline" />
                </IconButton>
              </Tooltip>
            ) : (
              <Tooltip title="Quick Remove" placement="top" arrow>
                <IconButton sx={{ px: '15px' }} color="error" onClick={() => remove(index)}>
                  <Iconify icon="eva:close-outline" />
                </IconButton>
              </Tooltip>
            )}
          </Box>
        </Card>
      ))}
    </>
  );
}
