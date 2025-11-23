import { useNavigate } from "react-router-dom";

import { Button, TableRow, TableCell, ListItemText } from "@mui/material";

import { paths } from "src/routes/paths";

import { fTime, fromDatabase } from "src/utils/format-time";

import { VisitDTO } from "src/models/treatment/visit-dto";

export default function BriefTreatmentTableRow({ visit }: { visit: VisitDTO }) {
    const navigate = useNavigate();

    const handleSelectVisit = (visitId: number) => {
        navigate(paths.management.briefTreatment.details(visitId));
    };

    return (
        <TableRow key={visit.id}>
            <TableCell>{visit.queueNumber}</TableCell>
            <TableCell>{visit.patientCode}</TableCell>
            <TableCell>{visit.patientName}</TableCell>
            <TableCell>{visit.gender}</TableCell>
            <TableCell>{visit.age}</TableCell>
            <TableCell>{visit.hospitalName}</TableCell>
            <TableCell>{visit.campus}</TableCell>
            <TableCell>{visit.doctorName}</TableCell>
            <TableCell>{visit.chiefComplaint}</TableCell>
            <TableCell>{visit.reasonForVisit}</TableCell>
            <TableCell>
                <ListItemText
                    primary={fromDatabase(visit.checkInDate)}
                    secondary={fTime(visit.checkInDate)}
                    primaryTypographyProps={{ typography: 'body2', noWrap: true }}
                    secondaryTypographyProps={{
                        mt: 0.5,
                        component: 'span',
                        typography: 'caption',
                    }}
                />
            </TableCell>
            <TableCell>
                <Button
                    size="small"
                    color="inherit"
                    variant="contained"
                    onClick={() => handleSelectVisit(visit.id)}
                >
                    Select
                </Button>
            </TableCell>
        </TableRow>
    );
}