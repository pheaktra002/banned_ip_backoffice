import React, { useState } from 'react';

import {
    Group,
    ExpandLess,
    ExpandMore,
    Description,
    CalendarMonth,
} from '@mui/icons-material';
import {
    Box,
    Card,
    Chip,
    List,
    Stack,
    alpha,
    Badge,
    Button,
    ListItem,
    Collapse,
    Typography,
    CardContent,
    ListItemText,
    ListItemButton,
} from '@mui/material';

interface ReportType {
    id: string;
    name: string;
    description: string;
    endpoint?: string;
    lastGenerated?: string;
}

interface ExcelSection {
    id: string;
    title: string;
    description: string;
    icon: React.ReactNode;
    color: string;
    reports: ReportType[];
    collaborators?: string[]; // Added for collaborators
}

interface ExcelSectionCardProps {
    section: ExcelSection;
    onReportSelect: (section: ExcelSection, report: ReportType) => void;
}

const ExcelSectionCard: React.FC<ExcelSectionCardProps> = ({
    section,
    onReportSelect,
}) => {
    const [expanded, setExpanded] = useState(false);

    const handleToggle = () => {
        setExpanded(!expanded);
    };

    return (
        <Card
            sx={{
                height: 'fit-content',
                transition: 'all 0.3s ease-in-out',
                cursor: 'pointer',
                '&:hover': {
                    transform: 'translateY(-4px)',
                    boxShadow: 4,
                },
                position: 'relative',
                overflow: 'visible',
            }}
        >
            <Box
                sx={{
                    position: 'absolute',
                    top: -20,
                    right: 20,
                    width: 60,
                    height: 60,
                    borderRadius: '50%',
                    backgroundColor: section.color,
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    color: 'white',
                    boxShadow: 2,
                }}
            >
                {section.icon}
            </Box>

            <CardContent sx={{ pt: 4, pb: 1 }}>
                <Typography variant="h6" gutterBottom sx={{ fontWeight: 600 }}>
                    {section.title}
                </Typography>

                <Typography
                    variant="body2"
                    color="text.secondary"
                    sx={{ mb: 2, minHeight: 40 }}
                >
                    {section.description}
                </Typography>

                <Stack direction="row" spacing={1} sx={{ mb: 2 }}>
                    <Chip
                        size="small"
                        label={`${section.reports.length} reports`}
                        sx={{
                            backgroundColor: alpha(section.color, 0.1),
                            color: section.color,
                        }}
                    />
                    <Chip
                        size="small"
                        icon={<CalendarMonth sx={{ fontSize: 16 }} />}
                        label="Available"
                        variant="outlined"
                    />
                    {section.collaborators && (
                        <Chip
                            size="small"
                            icon={<Group sx={{ fontSize: 16 }} />}
                            label={`${section.collaborators.length} Collaborators`}
                            variant="outlined"
                            sx={{
                                borderColor: section.color,
                                color: section.color,
                                '&:hover': {
                                    backgroundColor: alpha(section.color, 0.1),
                                },
                            }}
                        />
                    )}
                </Stack>

                <Button
                    variant="outlined"
                    fullWidth
                    startIcon={expanded ? <ExpandLess /> : <ExpandMore />}
                    onClick={handleToggle}
                    sx={{
                        borderColor: section.color,
                        color: section.color,
                        '&:hover': {
                            borderColor: section.color,
                            backgroundColor: alpha(section.color, 0.1),
                        },
                    }}
                >
                    {expanded ? 'Hide Reports' : 'View Reports'}
                </Button>

                <Collapse in={expanded} timeout="auto" unmountOnExit>
                    <List dense sx={{ mt: 1 }}>
                        {section.reports.map((report) => (
                            <ListItem key={report.id} disablePadding>
                                <ListItemButton
                                    onClick={() => onReportSelect(section, report)}
                                    sx={{
                                        borderRadius: 1,
                                        mb: 0.5,
                                        '&:hover': {
                                            backgroundColor: alpha(section.color, 0.1),
                                        },
                                    }}
                                >
                                    <Description
                                        sx={{
                                            color: section.color,
                                            fontSize: 18,
                                            mr: 1.5
                                        }}
                                    />
                                    <ListItemText
                                        primary={
                                            <Typography variant="subtitle2" sx={{ fontWeight: 500 }}>
                                                {report.name}
                                            </Typography>
                                        }
                                        secondary={
                                            <Typography variant="caption" color="text.secondary">
                                                {report.description}
                                            </Typography>
                                        }
                                    />
                                    <Badge
                                        color="success"
                                        variant="dot"
                                        sx={{
                                            '& .MuiBadge-dot': {
                                                backgroundColor: section.color
                                            }
                                        }}
                                    />
                                </ListItemButton>
                            </ListItem>
                        ))}

                        {section.collaborators && section.collaborators.length > 0 && (
                            <ListItem disablePadding>
                                <Typography
                                    variant="caption"
                                    color="text.secondary"
                                    sx={{ mt: 2, ml: 2 }}
                                >
                                    Collaborators:{' '}
                                    <strong>
                                        {section.collaborators.join(', ')}
                                    </strong>
                                </Typography>
                            </ListItem>
                        )}
                    </List>
                </Collapse>
            </CardContent>
        </Card>
    );
};

export default ExcelSectionCard;
