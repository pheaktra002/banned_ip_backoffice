import { useState } from 'react';
import { enqueueSnackbar } from 'notistack';

import { Tab, Box, Tabs } from '@mui/material';

import { paths } from 'src/routes/paths';

import { useBoolean } from 'src/hooks/use-boolean';

import { endpoints } from 'src/utils/axios';

import { deleteApi } from 'src/api/api-form';

import MyModal from 'src/components/customize/my-modal';
import ActionBtn from 'src/components/customize/action-btn';
import MyContainer from 'src/components/customize/my-container';
import DeleteModal from 'src/components/customize/delete-modal';

import ServicePriceList from './tabs/service-price-list';
import PharmacyPriceList from './tabs/pharmacy-price-list';
import ItemPriceListForm from './form/item-price-list-form';
import LaboratoryPriceList from './tabs/laboratory-price-list';

const ItemPriceListIndex = () => {
  const [refreshPage, setRefreshPage] = useState(false);
  const openForm = useBoolean();
  const deleteForm = useBoolean();
  const PageName = 'Item Price List';
  const [currentData, setCurrentData] = useState<any>(null);
  const [currentTab, setCurrentTab] = useState(0);

  const handleTabChange = (_event: React.SyntheticEvent, newValue: number) => {
    setCurrentTab(newValue);
  };

  const handleOnDone = () => {
    setRefreshPage(!refreshPage);
    openForm.onFalse();
  }

  const handleDelete = async () => {
    const url = endpoints.membership.itemPriceList.delete(currentData.id);

    const { success, message } = await deleteApi(url);

    enqueueSnackbar(message, { variant: success ? 'success' : 'error' });
    deleteForm.onFalse();

    handleOnDone();
  }

  const TABS = [
    { label: 'Pharmacy', component: <PharmacyPriceList openForm={openForm} deleteForm={deleteForm} setCurrentData={setCurrentData} refreshPage={refreshPage} /> },
    { label: 'Laboratory', component: <LaboratoryPriceList openForm={openForm} deleteForm={deleteForm} setCurrentData={setCurrentData} refreshPage={refreshPage} /> },
    { label: 'Service', component: <ServicePriceList openForm={openForm} deleteForm={deleteForm} setCurrentData={setCurrentData} refreshPage={refreshPage} /> },
  ];

  return (
    <>
      <MyContainer
        title={PageName}
        path={paths.setup.membership.itemPriceList.root}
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
      >
        <Box sx={{ borderBottom: 1, borderColor: 'divider' }}>
          <Tabs value={currentTab} onChange={handleTabChange} aria-label="item price list tabs">
            {TABS.map((tab) => (
              <Tab label={tab.label} key={tab.label} />
            ))}
          </Tabs>
        </Box>

        {TABS.map((tab, index) => (
          currentTab === index && (
            <Box key={tab.label} sx={{ pt: 2 }}>
              {tab.component}
            </Box>
          )
        ))}
      </MyContainer>

      <MyModal
        width='md'
        hookBoolean={openForm}
        formName={`${currentData ? 'Edit' : 'New'} ${PageName}`}
      >
        <ItemPriceListForm
          currentEvent={currentData}
          onClose={openForm.onFalse}
          onDone={handleOnDone}
          formUrl=''
        />
      </MyModal>

      <DeleteModal
        onDelete={handleDelete}
        boolHook={deleteForm}
        btnText={currentData?.itemName}
      />
    </>
  );
};

export default ItemPriceListIndex;
