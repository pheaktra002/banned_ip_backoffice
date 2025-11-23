import { ReactNode } from 'react';

import { Grid } from '@mui/material';

import { COLOR_FLAT } from 'src/constants/constant-var';

interface FormFieldsetProps {
    children: ReactNode;
    fullWidth?: boolean;
}

/**
 * A styled fieldset component for form sections
 */
export default function FormFieldset({ children, fullWidth = true }: FormFieldsetProps) {
    return (
        <Grid container>
            <Grid item xs={12} {...(fullWidth ? {} : { md: 6 })}>
                <fieldset
                    style={{
                        borderRadius: '10px',
                        border: `1px solid ${COLOR_FLAT.border}`,
                        padding: '30px',
                    }}
                >
                    {children}
                </fieldset>
            </Grid>
        </Grid>
    );
} 