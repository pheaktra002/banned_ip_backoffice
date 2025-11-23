import React from "react";
import * as Yup from "yup";
import { useForm } from "react-hook-form";
import { enqueueSnackbar } from "notistack";
import { yupResolver } from "@hookform/resolvers/yup";

import { Box, Card, Paper, Stack, alpha, Avatar, useTheme, Typography } from "@mui/material";

import { endpoints } from "src/utils/axios";
import { fDateTime } from "src/utils/format-time";

import { submitApi } from "src/api/api-form";
import { useAuthContext } from "src/auth/hooks";
import { useLookup } from "src/api/lookup/use-lookup";

import FormAction from "src/components/customize/form-action";
import FormProvider from "src/components/hook-form/form-provider";
import InputList, { inputListType } from "src/components/customize/input-list";

import { isDraft, StockAdjustmentStatus } from "../types";
import { useStockAdjustmentDetail } from "../detail/StockAdjustmentDetailContext";

const StockAdjustmentSignatures = () => {
  const theme = useTheme();
  const { data, refetch } = useStockAdjustmentDetail();
  const adjustmentId = data?.stockAdjustment?.id;
  const { data: lookupUser } = useLookup(endpoints.user.lookup);
  const { user: currentUser } = useAuthContext();

  const listUser = Array.isArray(lookupUser?.data)
    ? lookupUser.data
      .filter((item: any) => currentUser?.id !== 1 ? item.id !== currentUser?.id : true)
      .map((item: any) => ({ label: item.name, value: item.id }))
    : [];

  const signatures = data?.adjustmentSignatures;
  const items = data?.adjustmentItems;
  const draft = isDraft(data?.stockAdjustment?.status || StockAdjustmentStatus.DRAFT);

  const formInput: inputListType[] = [
    {
      name: 'userId',
      label: 'User',
      type: 'select',
      required: true,
      options: listUser,
      disabled: !draft
    },
  ];

  const EventSchema = Yup.object().shape({
    userId: Yup.string().required('User is required'),
  });

  const methods = useForm({
    resolver: yupResolver(EventSchema),
  });

  const {
    handleSubmit,
    formState: { isSubmitting },
    setValue,
  } = methods;

  const onSubmit = handleSubmit(async (eventData) => {
    const formUrl = endpoints.stockAdjustmentSignature.store;

    if (!items || items.length === 0) {
      enqueueSnackbar('Please add items first', {
        variant: 'warning',
      });
      return;
    }

    try {
      const { data: response } = await submitApi(formUrl, { ...eventData, adjustmentId });

      enqueueSnackbar(response.message, {
        variant: response.success ? 'success' : 'warning',
      });
    } catch {
      enqueueSnackbar('Failed to request approval', {
        variant: 'error',
      });
    }

    refetch();
  });

  return (
    <Card sx={{ p: 3 }}>
      <Typography variant="h6" gutterBottom sx={{ fontSize: '1.1rem', fontWeight: 600 }}>
        Approval Signatures
      </Typography>
      {signatures && signatures.length > 0 ? (
        <Stack spacing={2}>
          {signatures.map((sig, idx) => (
            <Paper
              key={idx}
              elevation={0}
              sx={{
                p: 2,
                bgcolor: `linear-gradient(135deg, ${alpha(theme.palette.success.main, 0.05)} 0%, ${alpha(theme.palette.success.main, 0.02)} 100%)`
              }}
            >
              <Stack direction="row" justifyContent="space-between" alignItems="center">
                <Box sx={{ display: 'flex', alignItems: 'center', mb: 1 }}>
                  <Avatar
                    sx={{ width: 32, height: 32, mr: 1.5, bgcolor: 'success.main', fontSize: '0.875rem' }}
                  >
                    {sig.employeeName?.charAt(0) || 'U'}
                  </Avatar>
                  <Box>
                    <Typography variant="body2" fontWeight={600}>{sig.employeeName || 'Unknown'}</Typography>
                    <Stack direction="row" spacing={1}>
                      <Typography variant="caption" color="text.secondary">{sig.employeePosition || 'Role not specified'}</Typography>
                      <Typography variant="caption" color="text.secondary">-</Typography>
                      <Typography variant="caption" color="text.secondary">{sig.cardId || 'Card ID not specified'}</Typography>
                    </Stack>
                  </Box>
                </Box>
                {sig.signedAt ? (
                  <Typography variant="caption" color="success.main" sx={{ fontWeight: 500 }}>
                    Signed: {fDateTime(sig.signedAt)}
                  </Typography>
                ) : (
                  <Typography variant="caption" color="error.main" sx={{ fontWeight: 500 }}>
                    Not Signed
                  </Typography>
                )}
              </Stack>
            </Paper>
          ))}
        </Stack>
      ) : (
        <FormProvider methods={methods} onSubmit={onSubmit}>
          <FormAction
            onClose={() => { }}
            isSubmitting={isSubmitting}
            hiddenBtnCancel={false}
            submitBtnText="Request Approval"
            hideSubmit={!draft}
          >
            <InputList setValue={setValue} list={formInput} />
          </FormAction>
        </FormProvider>
      )}
    </Card>
  );
};

export default StockAdjustmentSignatures; 