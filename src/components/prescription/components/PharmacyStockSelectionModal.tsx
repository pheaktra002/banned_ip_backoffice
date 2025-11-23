import { Card, Container, Typography } from '@mui/material';

import { ReturnType } from 'src/hooks/use-boolean';

import { PatientDTO } from 'src/models/treatment/patient-dto';
import { PatientVitalSignDTO } from 'src/models/treatment/vital-sign-dto';

import MyModal from 'src/components/customize/my-modal';
import { useSettingsContext } from 'src/components/settings';

import PharmacyStockSelection from './PharmacyStockSelection';

type Props = {
  isOpen: ReturnType;
  visitId: string;
  onSelectStock: (stock: any) => void;
  patient?: PatientDTO;
  vitalSign?: PatientVitalSignDTO;
};

export default function PharmacyStockSelectionModal({ isOpen, visitId, onSelectStock, patient, vitalSign }: Props) {
  const settings = useSettingsContext();

  return (
    <MyModal width="lg" hookBoolean={isOpen}>
      <Container maxWidth={settings.themeStretch ? false : 'lg'}>
        {(patient?.nameEn || vitalSign?.height || vitalSign?.weight) && (
          <Typography sx={{ mb: 2 }} variant="h6">
            {[
              patient?.nameEn,
              vitalSign?.height && `Height: ${vitalSign.height}`,
              vitalSign?.weight && `Weight: ${vitalSign.weight}`,
            ]
              .filter(Boolean)
              .join(' | ')}
          </Typography>
        )}
        <Card>
          <PharmacyStockSelection visitId={visitId} onSelectStock={onSelectStock} />
        </Card>
      </Container>
    </MyModal>
  );
}


