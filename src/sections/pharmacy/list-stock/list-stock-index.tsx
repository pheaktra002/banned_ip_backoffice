import { useState } from 'react';
import { useNavigate } from 'react-router-dom';

import { paths } from 'src/routes/paths';

import { useBoolean } from 'src/hooks/use-boolean';

import { endpoints } from 'src/utils/axios';

import { deleteApi } from 'src/api/api-form';
import { useLookup } from 'src/api/lookup/use-lookup';
import { generalDoneSubmit, generalHandleError } from 'src/constants/constant-function';

import ActionBtn from 'src/components/customize/action-btn';
import DeleteModal from 'src/components/customize/delete-modal';
import MyContainer from 'src/components/customize/my-container';

import { IBgColor } from 'src/types/bg';
import { ItemType, isPharmacy, ItemTypeValue } from 'src/types/item-type';

import { IListStockFields } from './types';
import ListStockForm from './components/list-stock-form';
import ListStockTable from './components/list-stock-table';

interface ListStockIndexProps {
  stockListType?: ItemTypeValue;
}

const ListStockIndex = ({ stockListType = ItemType.PHARMACY }: ListStockIndexProps) => {
  const PageName = 'Invoice List';
  const [refreshPage, setRefreshPage] = useState(false);
  const snackBar = useBoolean(false);
  const [snackBarBg, setSnackBarBg] = useState<IBgColor>('success');
  const openForm = useBoolean();
  const deleteForm = useBoolean();
  const [currentData, setCurrentData] = useState<IListStockFields | null>(null);
  const [message, setMessage] = useState<string>('');
  const navigate = useNavigate();

  const { data: lookupSupplier } = useLookup(`${endpoints.supplier.lookup}`);
  const listSupplier = Array.isArray(lookupSupplier?.data) ? lookupSupplier.data : [];

  const handleDelete = async () => {
    try {
      if (!currentData?.id) {
        handleError('No ID found.');
        return;
      }

      const response = await deleteApi(`${endpoints.listStock.delete(currentData?.id)}`);

      if (response?.success) {
        generalDoneSubmit({
          setSnackBarBg,
          fullMessage: 'Deleted successfully',
          setRefreshPage,
          setMessage,
          setCurrentData,
          snackBar,
          currentData,
          PageName,
        });
      } else {
        handleError(response?.message);
      }
    } catch (e) {
      handleError(e);
    }
    deleteForm.onFalse();
  };

  const doneSubmit = (stockListId: string, fullMessage = '') => {
    generalDoneSubmit({
      setSnackBarBg,
      fullMessage,
      setRefreshPage,
      setMessage,
      setCurrentData,
      snackBar,
      currentData,
      PageName,
    });

    if (isPharmacy(stockListType)) {
      navigate(`${paths.pharmacy.listStock.detail(stockListId)}`);
    } else {
      navigate(`${paths.laboratory.listStock.detail(stockListId)}`);
    }
  };

  const handleError = (text: string) => {
    generalHandleError({ setMessage, setSnackBarBg, snackBar, text });
  };

  const handleOpenDelete = (data: IListStockFields) => {
    deleteForm.onTrue();
    setCurrentData(data);
  };

  const handleNavigateToDetail = (row: IListStockFields) => {
    if (isPharmacy(stockListType)) {
      navigate(`${paths.pharmacy.listStock.detail(row.id)}`);
    } else {
      navigate(`${paths.laboratory.listStock.detail(row.id)}`);
    }
  };


  return (
    <>
      <MyContainer
        title={PageName}
        path={
          isPharmacy(stockListType)
            ? `${paths.pharmacy.listStock.root}`
            : `${paths.laboratory.listStock.root}`
        }
        action={
          <ActionBtn
            title={`New ${PageName}`}
            onClick={() => {
              openForm.onTrue();
              setCurrentData(null);
            }}
            sIcon="mingcute:add-line"
          />
        }
        snackBar={snackBar}
        snackBarText={message}
        snackBarBg={snackBarBg}
      >
        <ListStockTable
          stockListType={stockListType}
          refreshPage={refreshPage}
          onNavigateToDetail={handleNavigateToDetail}
          onOpenDelete={handleOpenDelete}
        />
      </MyContainer>

      <ListStockForm
        openForm={openForm}
        currentData={currentData}
        stockListType={stockListType}
        onSuccess={doneSubmit}
        onError={handleError}
        listSupplier={listSupplier}
        pageName={PageName}
      />

      <DeleteModal onDelete={handleDelete} boolHook={deleteForm} btnText={currentData?.stockNumber || ''} />
    </>
  );
};

export default ListStockIndex;
