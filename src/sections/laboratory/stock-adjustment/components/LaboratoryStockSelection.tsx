import { Card } from "@mui/material";

import { endpoints } from "src/utils/axios";

import { propertyType } from "src/models/data-table/search-prop";

import FilterHeader from "src/components/async-data-table/filter-header";
import AsyncDataTable from "src/components/async-data-table/async-data-table";
import { createStockColumns } from "src/components/prescription/config/stock-columns.config";

type Props = {
  onSelectStock: (stock: any) => void;
  campus: string;
}

const LaboratoryStockSelection = ({ onSelectStock, campus }: Props) => {
  const stockCols = createStockColumns({
    handleSelectStock: onSelectStock,
  });

  const stockDefaultFilterProp: propertyType[] = [
    {
      propName: 'mds.campus',
      value: campus,
      type: 'string',
    },
  ] as propertyType[];

  return <Card sx={{ p: 3 }}>
    <AsyncDataTable
      dataUrl={endpoints.listStock.detail.laboratoryStock}
      columns={stockCols}
      FilterComponent={FilterHeader}
      defaultFilterVals={stockDefaultFilterProp}
      autoIndex
      refreshPage={false}
      orderByDef="mds.expired_date"
      orderDef="asc"
    />
  </Card>;
};

export default LaboratoryStockSelection;