import { Card, List, Divider, CardHeader, CardContent } from '@mui/material';

import { InfoItem } from 'src/sections/management/treatment/components/info-item';

export const PrescriptionInfoCard = ({ visitData }: any) => (
  <Card>
    <CardHeader title="Visit Info Card" />
    <CardContent>
      <Divider />
      <List>
        <InfoItem title="Hospital Name: " value={visitData?.hospitalName} />
        <InfoItem title="Campus Name: " value={visitData?.campus} />
        <InfoItem title="Clinic Name: " value={visitData?.clinicName} />
        <InfoItem title="Doctor Name" value={visitData?.doctorName} />
      </List>
    </CardContent>
  </Card>
);
