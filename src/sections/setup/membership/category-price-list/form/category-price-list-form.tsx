import { useSnackbar } from 'notistack';
import { useForm } from 'react-hook-form';
import { yupResolver } from '@hookform/resolvers/yup';

import { endpoints } from 'src/utils/axios';

import { useLookup } from 'src/api/lookup/use-lookup';
import { submitApi, handleUpdate } from 'src/api/api-form';
import { ResponseData, ApiLookUpTypes } from 'src/auth/types';

import FormProvider from 'src/components/hook-form';
import FormAction from 'src/components/customize/form-action';
import InputList, { inputListType } from 'src/components/customize/input-list';

import { ItemType } from 'src/types/item-type';
import { IFormSubmit } from 'src/types/form-submit';

import { defaultMembershipPrice } from '../../types';
import { CategoryPriceListSchema } from './validation-schema';
import MembershipPriceFields from './membership-price-fields';

export default function CategoryPriceListForm({ currentEvent, onDone, onClose }: IFormSubmit) {
  const { enqueueSnackbar } = useSnackbar();
  const { data: lookupResponse } = useLookup(`${endpoints.membership.type.lookup}`);

  // Cast the response data to array and provide a fallback empty array
  const membershipTypes = Array.isArray(lookupResponse?.data)
    ? (lookupResponse?.data as ApiLookUpTypes[])
    : [];

  const formInput: inputListType[] = [
    {
      name: 'categoryName',
      label: 'Category Name',
      type: 'select',
      required: true,
      options: [
        {
          label: ItemType.PHARMACY,
          value: ItemType.PHARMACY,
        },
        {
          label: ItemType.LABORATORY,
          value: ItemType.LABORATORY,
        },
        {
          label: ItemType.SERVICE,
          value: ItemType.SERVICE,
        },
      ],
    },
    { name: 'description', label: 'Description', type: 'text' },
  ];

  // Handle initial values for the form
  const initialMembershipPrices = currentEvent?.membershipPrices?.length
    ? currentEvent.membershipPrices
    : [defaultMembershipPrice];

  const methods = useForm({
    resolver: yupResolver(CategoryPriceListSchema),
    defaultValues: {
      categoryName: currentEvent?.categoryName || '',
      description: currentEvent?.description || '',
      membershipPrices: initialMembershipPrices,
    },
  });

  const {
    handleSubmit,
    formState: { isSubmitting, errors },
    setValue,
    control,
  } = methods;

  const onSubmit = handleSubmit(async (formData) => {
    try {
      let response;

      const dataToSubmit = {
        categoryName: formData.categoryName,
        description: formData.description || null,
        membershipPrices: formData.membershipPrices?.map((item: any) => ({
          membershipId: item.membershipId || null,
          membershipName: item.membershipName,
          discount: Number(item.discount),
        })),
      };

      const isUpdate = Boolean(currentEvent?.id);

      const formUrl = isUpdate
        ? endpoints.membership.categoryPriceList.update(currentEvent.id)
        : endpoints.membership.categoryPriceList.create;

      if (isUpdate) {
        response = await handleUpdate(formUrl, dataToSubmit);
      } else {
        response = await submitApi(formUrl, dataToSubmit);
      }

      const { success, message } = response.data as ResponseData<any>;

      enqueueSnackbar(message, { variant: success ? 'success' : 'error' });

      onDone?.();
    } catch (e) {
      enqueueSnackbar(`Submit category price list got error: ${e}`, { variant: 'error' });
    }
  });

  return (
    <FormProvider methods={methods} onSubmit={onSubmit}>
      <FormAction onClose={onClose} isSubmitting={isSubmitting}>
        <InputList setValue={setValue} list={formInput} />

        <MembershipPriceFields
          control={control}
          errors={errors}
          setValue={setValue}
          membershipTypes={membershipTypes}
        />
      </FormAction>
    </FormProvider>
  );
}
