import { Grid } from "@mui/material";

import { generalSubmitForm } from "src/constants/constant-function";

import FormAction from "src/components/customize/form-action";
import FormProvider from "src/components/hook-form/form-provider";

import { IFormSubmit } from "src/types/form-submit";
import { ItemType, isPharmacy, ItemTypeValue } from "src/types/item-type";

import { useMedicineForm } from "../hooks/useMedicineForm";
import { transformMedicineData } from "../utils/medicine-transformer";
import { MedicineDosageFields } from "../components/medicine-dosage-fields";
import { MedicineFormBasicFields } from "../components/medicine-form-basic-fields";
import { MedicineUsageInformation } from "../components/medicine-usage-information";
import MedicineFormPharmacyFields from "../components/medicine-form-pharmacy-fields";

interface MedicineFormProps extends IFormSubmit {
  medicineType?: ItemTypeValue;
}

export default function MedicineForm({
  currentEvent,
  onDone,
  onClose,
  onError,
  formUrl,
  medicineType = ItemType.PHARMACY,
}: MedicineFormProps) {
  const { methods, lookupLists, isLaboratory, addSaveAndMore } = useMedicineForm(
    currentEvent,
    medicineType
  );

  const {
    handleSubmit,
    formState: { isSubmitting },
    getValues,
    setValue,
  } = methods;

  const onSubmit = handleSubmit(async (eventData) => {
    const dataMedicine = transformMedicineData(eventData, medicineType, isLaboratory);
    const id = currentEvent ? currentEvent.id : null;
    dataMedicine.id = id;

    await generalSubmitForm({
      id,
      formUrl,
      onClose,
      onError,
      addSaveAndMore,
      setValue,
      getValues,
      onDone,
      eventData: dataMedicine,
    });
  });

  return (
    <FormProvider methods={methods} onSubmit={onSubmit}>
      <FormAction onClose={onClose} isSubmitting={isSubmitting}>
        {isPharmacy(medicineType) ? (
          <Grid container spacing={3} direction="row" wrap="nowrap">
            <Grid item xs={12} md={4}>
              <MedicineFormBasicFields
                medicineType={medicineType}
                listClassification={lookupLists.classification}
              />
            </Grid>
            <Grid item xs={12} md={4}>
              <MedicineFormPharmacyFields
                listGeneric={lookupLists.generic}
                listComposition={lookupLists.composition}
              />
              <MedicineDosageFields />
            </Grid>
            <Grid item xs={12} md={4}>
              <MedicineUsageInformation />
            </Grid>
          </Grid>
        ) : (
          <Grid container spacing={3}>
            <Grid item xs={12}>
              <MedicineFormBasicFields
                medicineType={medicineType}
                listClassification={lookupLists.classification}
              />
            </Grid>
          </Grid>
        )}
      </FormAction>
    </FormProvider>
  );
}