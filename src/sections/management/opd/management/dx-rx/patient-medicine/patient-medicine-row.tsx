import { enqueueSnackbar } from "notistack";

import { Chip, TableRow, MenuItem, TableCell, IconButton } from "@mui/material";

import { useBoolean } from "src/hooks/use-boolean";

import { endpoints } from "src/utils/axios";

import { deleteApi } from "src/api/api-form";

import Iconify from "src/components/iconify";
import CustomPopover, { usePopover } from "src/components/custom-popover";
import CusConfirmDialog from "src/components/customize/cus-confirm-dialog";

import { TPrescriptionDetail } from "src/types/treatment";

import DispenseOutsideCheckbox from "./components/dispense-outside-checkbox";

type PatientMedicineRowProps = {
  row: TPrescriptionDetail;
  prescriptionId: string;
  handleRefresh: () => void;
  handleEditMedicine: (medicineData: any) => void;
};

export function PatientMedicineRow({
  row,
  prescriptionId,
  handleRefresh,
  handleEditMedicine,
}: PatientMedicineRowProps) {
  const popover = usePopover();
  const deleteForm = useBoolean();

  const handleDelete = async () => {
    try {
      const response = await deleteApi(`${endpoints.prescription.detail.delete}/${row.id}`);

      enqueueSnackbar(
        response?.message,
        { variant: response?.success ? 'success' : 'error' }
      );

    } catch (e) {
      enqueueSnackbar(e, { variant: 'error' });
    }

    deleteForm.onFalse();
    handleRefresh();
  };

  const handleEdit = () => {
    handleEditMedicine(row);
    popover.onClose();
  };

  return (
    <>
      <TableRow>
        <TableCell>{row.itemName} {row.strength} </TableCell>
        <TableCell>{row.medicineForm} </TableCell>
        <TableCell>{row.campus}</TableCell>
        <TableCell>{row.takeMorning}</TableCell>
        <TableCell>{row.takeAfternoon}</TableCell>
        <TableCell>{row.takeEvening}</TableCell>
        <TableCell>{row.takeNight}</TableCell>
        <TableCell>{row.quantity}</TableCell>
        <TableCell>
          <Chip
            label={<span style={{ fontWeight: 'bold' }}>{row.isDispensed ? 'Dispensed' : 'Not Dispensed'}</span>}
            size="small"
            variant="soft"
            color={row.isDispensed ? 'success' : 'error'}
            sx={{ pointerEvents: 'none' }}
          />
        </TableCell>
        <TableCell>
          {prescriptionId && row.id && (
            <DispenseOutsideCheckbox
              row={row}
              onRefresh={handleRefresh}
            />
          )}
        </TableCell>
        <TableCell>{row.note}</TableCell>

        {!row.isDispensed && (
          <TableCell align="left" sx={{ pr: 1 }}>
            <IconButton color={popover.open ? 'inherit' : 'default'} onClick={popover.onOpen}>
              <Iconify icon="eva:more-vertical-fill" />
            </IconButton>
          </TableCell>
        )}
      </TableRow>

      {!row.isDispensed && (
        <CustomPopover
          open={popover.open}
          onClose={popover.onClose}
          arrow="right-top"
          sx={{ width: 160 }}
        >
          <MenuItem onClick={handleEdit}>
            <Iconify icon="solar:pen-bold" />
            Edit
          </MenuItem>
          <MenuItem onClick={deleteForm.onTrue} sx={{ color: 'error.main' }}>
            <Iconify icon="solar:trash-bin-trash-bold" />
            Delete
          </MenuItem>
        </CustomPopover>
      )}

      <CusConfirmDialog
        open={deleteForm}
        onClose={deleteForm.onFalse}
        onConfirm={handleDelete}
        title="Delete Medicine"
        message="Are you sure you want to delete this medicine?"
      />
    </>
  );
}
