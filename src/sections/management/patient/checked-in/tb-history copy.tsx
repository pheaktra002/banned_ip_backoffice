// import { useState } from "react";

// import { Card, Checkbox, IconButton, TableBody, TableCell, TableContainer, TableRow, Tooltip } from "@mui/material";
// import { Container } from "@mui/system";

// import { endpoints } from "src/utils/axios";
// import { fromDatabase } from "src/utils/format-time";

// import DatableColumnType from "src/models/datatable-column";
// // eslint-disable-next-line import/no-named-as-default

// import { useSettingsContext } from "src/components/settings";
// import FilterHeader from "src/components/asyn-data-table/filter-header";
// import AsynDataTable from "src/components/asyn-data-table/asyn-data-table";
// import { TableSelectedAction } from "src/components/table";
// import Iconify from "src/components/iconify";
// import Scrollbar from "src/components/scrollbar";
// import Label from "src/components/label";
// import { useBoolean } from "src/hooks/use-boolean";
// import { PatientTypes } from "../types";
// import { usePopover } from "src/components/custom-popover";



// // ----------------------------------------------------------------------


// export default function TbHistory() {
//     const [refreshPage, setRefreshPage] = useState(false);
//     const settings = useSettingsContext();

//     // ----------------------------------------------------------------------

//     const cols: DatableColumnType[] = [
//         {
//             name: 'nameEn', // response name
//             id: 'name_en', // table field name
//             label: 'Name En',
//             searchable: true,
//             orderable: true,
//         },
//         {
//             name: 'nameKh', // response name
//             id: 'name_kh', // table field name
//             label: 'Name Kh',
//             searchable: true,
//             orderable: true,
//         },
//         {
//             name: 'patientCode', // response name
//             id: 'patient_code', // table field name
//             label: 'Code',
//             searchable: false,
//             orderable: true,
//         },
//         {
//             name: 'gender', // response name
//             id: 'gender', // table field name
//             label: 'Gender',
//             searchable: true,
//             orderable: true,
//             datatype: 'select',
//             selectArray: [
//                 { id: 'Female', text: 'Female' },
//                 { id: 'Male', text: 'Male' },
//             ],
//         },
//         {
//             name: 'dob', // response name
//             id: 'dob', // table field name
//             label: 'Date of birth',
//             searchable: true,
//             orderable: true,
//             datatype: 'date',
//             Render: ({ row }: { row: any }) => fromDatabase(row.dob),
//         },
//         {
//             name: 'proCityName', // response name
//             id: 'pro_city_name', // table field name
//             label: 'Location',
//             searchable: false,
//             orderable: true,
//         },
//         {
//             name: 'phone1', // response name
//             id: 'phone1', // table field name
//             label: 'Phone',
//             searchable: true,
//             orderable: true,
//         },
//         {
//             name: 'nationality', // response name
//             id: 'nationality', // table field name
//             label: 'Nationality',
//             searchable: true,
//             orderable: true,
//         }
//     ];

//     // ----------------------------------------------------------------------

//     const dataFiltered = applyFilter({
//         inputData: tableData,
//         comparator: getComparator(table.order, table.orderBy),
//         filters,
//     });

//     return (
//         <TableContainer sx={{ position: 'relative', overflow: 'unset' }}>
//             <Scrollbar>
//                 <TableBody>
//                     {dataFiltered
//                         .slice(
//                             table.page * table.rowsPerPage,
//                             table.page * table.rowsPerPage + table.rowsPerPage
//                         )
//                         .map((row) => (
//                             <UserTableRow
//                                 key={row.id}
//                                 row={row}
//                                 selected={table.selected.includes(row.id)}
//                                 onSelectRow={() => table.onSelectRow(row.id)}
//                                 onDeleteRow={() => handleDeleteRow(row.id)}
//                                 onEditRow={() => handleEditRow(row.id)}
//                             />
//                         ))}

//                     <TableEmptyRows
//                         height={denseHeight}
//                         emptyRows={emptyRows(table.page, table.rowsPerPage, dataFiltered.length)}
//                     />

//                     <TableNoData notFound={notFound} />
//                 </TableBody>
//             </Table>
//         </Scrollbar>
//           </TableContainer >
//     )
// };


// // ----------------------------------------------------------------------

// type Props = {
//     selected: boolean;
//     onEditRow: VoidFunction;
//     row: PatientTypes;
//     onSelectRow: VoidFunction;
//     onDeleteRow: VoidFunction;
// };

// function UserTableRow({
//     row,
//     selected,
//     onEditRow,
//     onSelectRow,
//     onDeleteRow,
// }: Props) {
//     const { name, avatarUrl, company, role, status, email, phoneNumber } = row;

//     const confirm = useBoolean();

//     const quickEdit = useBoolean();

//     const popover = usePopover();

//     return (
//         <>
//             <TableRow hover selected={selected}>
//                 <TableCell sx={{ whiteSpace: 'nowrap' }}>{phoneNumber}</TableCell>

//                 <TableCell sx={{ whiteSpace: 'nowrap' }}>{company}</TableCell>

//                 <TableCell sx={{ whiteSpace: 'nowrap' }}>{role}</TableCell>

//                 <TableCell>
//                     <Label
//                         variant="soft"
//                         color={
//                             (status === 'active' && 'success') ||
//                             (status === 'pending' && 'warning') ||
//                             (status === 'banned' && 'error') ||
//                             'default'
//                         }
//                     >
//                         {status}
//                     </Label>
//                 </TableCell>

//                 <TableCell align="right" sx={{ px: 1, whiteSpace: 'nowrap' }}>
//                     <Tooltip title="Quick Edit" placement="top" arrow>
//                         <IconButton color={quickEdit.value ? 'inherit' : 'default'} onClick={quickEdit.onTrue}>
//                             <Iconify icon="solar:pen-bold" />
//                         </IconButton>
//                     </Tooltip>

//                     <IconButton color={popover.open ? 'inherit' : 'default'} onClick={popover.onOpen}>
//                         <Iconify icon="eva:more-vertical-fill" />
//                     </IconButton>
//                 </TableCell>
//             </TableRow>
//         </>
//     );
// }


// // ----------------------------------------------------------------------

// function applyFilter({
//     inputData,
//     comparator,
//     filters,
//   }: {
//     inputData: any[];
//     comparator: (a: any, b: any) => number;
//     filters: any;
//   }) {
//     const { name, status, role } = filters;
  
//     const stabilizedThis = inputData.map((el, index) => [el, index] as const);
  
//     stabilizedThis.sort((a, b) => {
//       const order = comparator(a[0], b[0]);
//       if (order !== 0) return order;
//       return a[1] - b[1];
//     });
  
//     inputData = stabilizedThis.map((el) => el[0]);
  
//     if (name) {
//       inputData = inputData.filter(
//         (user) => user.name.toLowerCase().indexOf(name.toLowerCase()) !== -1
//       );
//     }
  
//     if (status !== 'all') {
//       inputData = inputData.filter((user) => user.status === status);
//     }
  
//     if (role.length) {
//       inputData = inputData.filter((user) => role.includes(user.role));
//     }
  
//     return inputData;
//   }
  