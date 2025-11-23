import { alpha, useTheme } from '@mui/material/styles';
import { Card, Chip, Stack, Divider, Typography, CardContent } from '@mui/material';

interface TransferInfoCardProps {
  transferListData?: {
    transferNumber?: string;
    isTransfered?: boolean;
    fromCampus?: string;
    toCampus?: string;
    remark?: string;
  } | null;
}

const TransferInfoCard = ({ transferListData }: TransferInfoCardProps) => {
  const theme = useTheme();

  // Early return if no data
  if (!transferListData) {
    return (
      <Card
        sx={{
          mb: 3,
          boxShadow: theme.customShadows.z4,
          bgcolor: alpha(theme.palette.primary.lighter, 0.2),
        }}
      >
        <CardContent>
          <Typography variant="subtitle1" sx={{ mb: 2, color: theme.palette.primary.darker }}>
            Transfer Information
          </Typography>
          <Typography variant="body2" color="text.secondary">
            No transfer information available
          </Typography>
        </CardContent>
      </Card>
    );
  }

  const { transferNumber, isTransfered = false, fromCampus, toCampus, remark } = transferListData;

  return (
    <Card
      sx={{
        mb: 3,
        boxShadow: theme.customShadows.z4,
        bgcolor: alpha(theme.palette.primary.lighter, 0.2),
        width: { xs: '100%', sm: 400, md: 450 },
        maxWidth: '100%',
        minWidth: { sm: 300 },
      }}
    >
      <CardContent>
        <Typography variant="subtitle1" sx={{ mb: 2, color: theme.palette.primary.darker }}>
          Transfer Information
        </Typography>
        <Stack spacing={1}>
          <Stack direction="row" justifyContent="space-between">
            <Typography variant="body2" sx={{ color: 'text.secondary' }}>
              Transfer Number:
            </Typography>
            <Typography variant="body2" sx={{ fontWeight: 500 }}>
              {transferNumber || 'N/A'}
            </Typography>
          </Stack>
          <Divider />

          <Stack direction="row" justifyContent="space-between">
            <Typography variant="body2" sx={{ color: 'text.secondary' }}>
              From Campus:
            </Typography>
            <Typography variant="body2" sx={{ fontWeight: 500 }}>
              {fromCampus || 'N/A'}
            </Typography>
          </Stack>
          <Divider />

          <Stack direction="row" justifyContent="space-between">
            <Typography variant="body2" sx={{ color: 'text.secondary' }}>
              To Campus:
            </Typography>
            <Typography variant="body2" sx={{ fontWeight: 500 }}>
              {toCampus || 'N/A'}
            </Typography>
          </Stack>
          <Divider />

          <Stack direction="row" justifyContent="space-between" alignItems="center">
            <Typography variant="body2" sx={{ color: 'text.secondary' }}>
              Status:
            </Typography>
            <Chip
              label={<span style={{ fontWeight: 'bold' }}>{isTransfered ? 'Transferred' : 'Pending'}</span>}
              color={isTransfered ? 'success' : 'warning'}
              size="small"
              variant="soft"
              sx={{ pointerEvents: 'none', fontWeight: 500 }}
            />
          </Stack>
          {remark && (
            <>
              <Divider />
              <Stack direction="row" justifyContent="space-between" alignItems="flex-start">
                <Typography variant="body2" sx={{ color: 'text.secondary' }}>
                  Remark:
                </Typography>
                <Typography variant="body2" sx={{ fontWeight: 400 }}>
                  {remark}
                </Typography>
              </Stack>
            </>
          )}
        </Stack>
      </CardContent>
    </Card>
  );
};

export default TransferInfoCard;
