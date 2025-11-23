import { useState } from 'react';
import { enqueueSnackbar } from 'notistack';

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

import MembershipTypeForm from './form/membership-type-form';



const MembershipTypeIndex = () => {
    const [refreshPage, setRefreshPage] = useState(false);
    const openForm = useBoolean();
    const deleteForm = useBoolean();
    const PageName = 'Membership Type';
    const [currentData, setCurrentData] = useState<any>(null);

    const cols: DatableColumnType[] = [
        {
            name: 'typeName', 
            id: 'type_name', 
            label: 'Membership Type',
            searchable: true,
            orderable: false,
        },
        {
            name: 'description', 
            id: 'description', 
            label: 'Description',
            searchable: false,
            orderable: false,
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
    }

    const handleDelete = async () => {
        const url = endpoints.membership.type.delete(currentData.id);

        const { success, message } = await deleteApi(url);

        enqueueSnackbar(message, { variant: success ? 'success' : 'error' });
        deleteForm.onFalse();

        handleOnDone();
    }

    return (
        <>
            <MyContainer
                title={PageName}
                path={paths.setup.membership.type.root}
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
                    dataUrl={`${endpoints.membership.type.list}`}
                    columns={cols}
                    autoIndex
                    FilterComponent={FilterHeader}
                    refreshPage={refreshPage}
                />
            </MyContainer>

            <MyModal hookBoolean={openForm} formName={`${currentData ? 'Edit' : 'New'} ${PageName}`}>
                <MembershipTypeForm
                    currentEvent={currentData}
                    onClose={openForm.onFalse}
                    onDone={handleOnDone}
                    formUrl=''
                />
            </MyModal>

            <DeleteModal
                onDelete={handleDelete}
                boolHook={deleteForm}
                btnText={currentData?.typeName}
            />
        </>
    );
};

export default MembershipTypeIndex;
