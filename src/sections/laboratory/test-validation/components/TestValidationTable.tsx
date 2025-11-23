import { Card, Table, TableBody, TableContainer } from "@mui/material";

import { ReturnType } from "src/hooks/use-boolean";

import { TableHeadCustom } from "src/components/table";

import RequestResultForm from "../form/validate-form";
import { ListSubResultT } from "../../request-result/types";

type Props = {
  row: [string, ListSubResultT[]][];
  handleReload: () => void;
  isRechecked: ReturnType;
}

export default function TestValidationTable({ row, handleReload, isRechecked }: Props) {
  return <Card>
    <TableContainer>
      <Table>
        <TableHeadCustom
          headLabel={[
            {
              id: 'testName',
              label: 'Test Name',
              width: '18%',
              fontWeight: 'bold',
              paddingY: 1,
            },
            {
              id: 'normalRange',
              label: 'Normal Range',
              width: '12%',
              fontWeight: 'bold',
              paddingY: 1,
            },
            {
              id: 'unit',
              label: 'Unit',
              width: '10%',
              fontWeight: 'bold',
              paddingY: 1,
            },
            {
              id: 'result',
              label: 'Result',
              width: '10%',
              fontWeight: 'bold',
              paddingY: 1,
              align: 'left',
            },
            {
              id: 'isAbnormal',
              label: 'Status',
              width: '10%',
              fontWeight: 'bold',
              paddingY: 1,
              align: 'center',
            },
            {
              id: 'comment',
              label: 'Result Comment',
              fontWeight: 'bold',
              paddingY: 1,
              width: '22%',
            },
            {
              id: 'specimenComment',
              label: 'Specimen Comment',
              fontWeight: 'bold',
              paddingY: 1,
              width: '22%',
            },
            {
              id: 'action',
              label: 'Actions',
              fontWeight: 'bold',
              paddingY: 1,
              width: '10%',
              align: 'center',
            },
          ]}
          sx={{ borderBottom: '1px solid lightGray' }}
        />

        <TableBody>
          {row.map((arrData: [string, ListSubResultT[]], index) => (
            <RequestResultForm
              key={index}
              row={arrData}
              handleReload={handleReload}
              isRechecked={isRechecked}
            />
          ))}
        </TableBody>
      </Table>
    </TableContainer>
  </Card>;
}