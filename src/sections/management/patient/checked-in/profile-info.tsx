import { Box, Stack } from "@mui/system";
import { Avatar, Typography } from "@mui/material";

import { TPatientInfo, TProfileInfoProps } from "../types";

export default function ProfileInfo({ patient }: TProfileInfoProps<TPatientInfo>) {
    return (
        <Stack direction="row" sx={{ pb: 3 }}>
            <Avatar
                alt={patient.name}
                src={patient.avatarUrl}
                sx={{ width: 48, height: 48, mr: 2 }} />

            <Stack spacing={0.5} alignItems="flex-start" sx={{ typography: 'body2' }}>
                <Typography variant="subtitle2">{patient.name}</Typography>

                <Box sx={{ color: 'text.secondary' }}>{patient.email}</Box>

                <Box>
                    Patient Code:
                    <Box component="span" sx={{ color: 'text.seconder', ml: 0.25 }}>
                        {patient.patientCode}
                    </Box>
                </Box>
            </Stack>
        </Stack>
    )
};

