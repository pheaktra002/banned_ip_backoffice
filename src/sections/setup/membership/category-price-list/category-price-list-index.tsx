import { useState } from 'react';
import { enqueueSnackbar } from 'notistack';

import { Stack } from '@mui/system';
import { Chip, Typography } from '@mui/material';

import { paths } from 'src/routes/paths';

import { useBoolean } from 'src/hooks/use-boolean';

import { endpoints } from 'src/utils/axios';

import { deleteApi } from 'src/api/api-form';
import DatableColumnType from 'src/models/data-table-column';

import MyModal from 'src/components/customize/my-modal';
import ActionBtn from 'src/components/customize/action-btn';
import MyContainer from 'src/components/customize/my-container';
import DeleteModal from 'src/components/customize/delete-modal';
import ActionPopover from 'src/components/customize/action-popover';
import FilterHeader from 'src/components/async-data-table/filter-header';
import AsyncDataTable from 'src/components/async-data-table/async-data-table';

import CategoryPriceListForm from './form/category-price-list-form';

const CategoryPriceListIndex = () => {
  const [refreshPage, setRefreshPage] = useState(false);
  const openForm = useBoolean();
  const deleteForm = useBoolean();
  const PageName = 'Category Price List';
  const [currentData, setCurrentData] = useState<any>(null);

  const cols: DatableColumnType[] = [
    {
      name: 'categoryName',
      id: 'category_name',
      label: 'Category Name',
      searchable: true,
      orderable: false,
    },
    {
      name: 'membershipPrices',
      id: 'membership_prices',
      label: 'Membership Discount',
      searchable: false,
      orderable: false,
      Render: ({ row }: { row: any }) => {
        const pricesData = row.membershipPrices;

        if (Array.isArray(pricesData) && pricesData.length > 0) {
          return (
            <Stack direction="row" spacing={1} flexWrap="wrap">
              {pricesData.map((priceInfo: any, index: number) => {
                if (
                  priceInfo &&
                  typeof priceInfo.membershipName !== 'undefined' &&
                  typeof priceInfo.price !== 'undefined'
                ) {
                  return (
                    <Chip
                      key={index}
                      label={
                        <span
                          style={{ fontWeight: 'bold' }}
                        >{`${priceInfo.membershipName}: ${priceInfo.discount}%`}</span>
                      }
                      color="primary"
                      size="small"
                      variant="soft"
                      sx={{
                        pointerEvents: 'none',
                      }}
                    />
                  );
                }
                return (
                  <Chip key={index} label="Invalid price entry" color="error" variant="soft" />
                );
              })}
            </Stack>
          );
        }

        if (pricesData && typeof pricesData === 'object' && !Array.isArray(pricesData)) {
          const { membershipName, price } = pricesData;
          if (typeof membershipName !== 'undefined' && typeof price !== 'undefined') {
            return <Chip label={`${membershipName}: $${price}`} color="primary" variant="soft" />;
          }
          return (
            <Typography color="error" variant="body2">
              Invalid price data
            </Typography>
          );
        }

        return (
          <Typography variant="body2" color="text.secondary">
            N/A
          </Typography>
        );
      },
    },
    {
      name: 'action',
      id: 'action',
      label: 'Action',
      Render: ({ row }: { row: any }) => (
        <ActionPopover
          onEdit={() => {
            openForm.onTrue();
            setCurrentData(row);
          }}
          onDelete={() => {
            deleteForm.onTrue();
            setCurrentData(row);
          }}
        />
      ),
    },
  ];

  const handleOnDone = () => {
    setRefreshPage(!refreshPage);
    openForm.onFalse();
  };

  const handleDelete = async () => {
    const url = endpoints.membership.categoryPriceList.delete(currentData.id);

    const { success, message } = await deleteApi(url);

    enqueueSnackbar(message, { variant: success ? 'success' : 'error' });
    deleteForm.onFalse();

    handleOnDone();
  };

  return (
    <>
      <MyContainer
        title={PageName}
        path={paths.setup.membership.categoryPriceList.root}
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
        <AsyncDataTable
          dataUrl={`${endpoints.membership.categoryPriceList.list}`}
          columns={cols}
          autoIndex
          FilterComponent={FilterHeader}
          refreshPage={refreshPage}
        />
      </MyContainer>

      <MyModal
        width="md"
        hookBoolean={openForm}
        formName={`${currentData ? 'Edit' : 'New'} ${PageName}`}
      >
        <CategoryPriceListForm
          currentEvent={currentData}
          onClose={openForm.onFalse}
          onDone={handleOnDone}
          formUrl=""
        />
      </MyModal>

      <DeleteModal
        onDelete={handleDelete}
        boolHook={deleteForm}
        btnText={currentData?.categoryName}
      />
    </>
  );
};

export default CategoryPriceListIndex;
