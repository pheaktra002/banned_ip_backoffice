import React from 'react';

import { paths } from 'src/routes/paths';

import { endpoints } from 'src/utils/axios';

import ActionBtn from 'src/components/customize/action-btn';
import MyContainer from 'src/components/customize/my-container';
import FilterHeader from 'src/components/async-data-table/filter-header';
import AsyncDataTable from 'src/components/async-data-table/async-data-table';

import { useExport } from './use-export';
import { useGetColumns } from './columns';
import { useFilters } from './use-stock-summary-filters';

const StockSummaryIndex: React.FC = () => {
  const PAGE_NAME = 'Stock Transaction Report';
  const { filters, handleFilterChange } = useFilters();
  const { handleExport } = useExport();

  return (
    <MyContainer
      title={PAGE_NAME}
      path={paths.report.stockTransaction}
      action={
        <ActionBtn
          title="Export Excel"
          onClick={() => handleExport(filters)}
          sIcon="mingcute:download-line"
        />
      }
    >
      <AsyncDataTable
        dataUrl={endpoints.report.stockSummary.list}
        columns={useGetColumns()}
        autoIndex
        refreshPage={false}
        FilterComponent={FilterHeader}
        orderByDef="start_date"
        onFilterChange={handleFilterChange}
      />
    </MyContainer>
  );
};

export default StockSummaryIndex;
