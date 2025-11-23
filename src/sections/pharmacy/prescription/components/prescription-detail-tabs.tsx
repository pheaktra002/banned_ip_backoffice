
import { TabList, TabPanel, TabContext } from "@mui/lab";
import { Box, Tab, Card, CardContent } from "@mui/material";

import PrescriptionDetailList from "./prescription-detail-list";


interface PrescriptionDetailTabsProps {
    activeTab: string;
    onChange: (event: React.SyntheticEvent, newValue: string) => void;
}

export function PrescriptionDetailTabs({ activeTab, onChange }: PrescriptionDetailTabsProps) {
    const tabs = [
        {
            value: 't0',
            label: 'Patient Medicine',
            component: (
                <PrescriptionDetailList
                    title="Prescription Detail List"
                    tableLabels={[
                        { id: 'medicineName', label: 'Medicine Name' },
                        { id: 'takeMorning', label: 'M' },
                        { id: 'takeAfterNoon', label: 'A' },
                        { id: 'takeEvening', label: 'E' },
                        { id: 'takeNight', label: 'N' },
                        { id: 'quantity', label: 'Quantity' },
                        { id: 'campus', label: 'Campus' },
                        { id: 'isDispensed', label: 'Status' },
                        { id: 'isPaid', label: 'Is Paid' },
                        { id: 'note', label: 'Note' },
                    ]}
                />
            ),
        },
    ];

    return (
        <Card>
            <CardContent>
                <TabContext value={activeTab}>
                    <Box sx={{ borderBottom: 1, borderColor: 'divider', mb: 2 }}>
                        <TabList onChange={onChange} aria-label="treatment management tabs">
                            {tabs.map((tab) => (
                                <Tab key={tab.value} label={tab.label} value={tab.value} />
                            ))}
                        </TabList>
                    </Box>

                    {tabs.map((tab) => (
                        <TabPanel key={tab.value} value={tab.value} sx={{ px: 0, py: 1 }}>
                            {tab.component}
                        </TabPanel>
                    ))}
                </TabContext>
            </CardContent>
        </Card>
    );
}
