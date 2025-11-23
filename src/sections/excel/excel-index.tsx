import React, { useState } from 'react';

import { Box, Grid } from '@mui/material';

import { paths } from 'src/routes/paths';

import NoCardContainer from 'src/components/customize/no-card-container';

import { useExcelSections } from './data/excel-sections';
import { initializeFilterData } from './utils/filter-utils';
import { useExcelDownload } from './hooks/use-excel-download';
import ExcelSectionCard from './components/excel-section-card';
import ExcelFilterModal from './components/excel-filter-modal';
import type { ReportType, ExcelSection } from './types/filter-types';

// Updated to handle dynamic filters
interface DynamicFilterData {
  [key: string]: any;
}

// Keep old interface for backward compatibility
interface FilterData {
  startDate: Date | null;
  endDate: Date | null;
}

const ExcelIndex = () => {
  const [openModal, setOpenModal] = useState(false);
  const [selectedSection, setSelectedSection] = useState<ExcelSection | null>(null);
  const [selectedReport, setSelectedReport] = useState<ReportType | null>(null);
  const [filterData, setFilterData] = useState<DynamicFilterData | FilterData>({});
  const excelSections = useExcelSections();

  const { isDownloading, downloadExcel } = useExcelDownload();

  const handleOpenModal = (section: ExcelSection, report: ReportType) => {
    setSelectedSection(section);
    setSelectedReport(report);

    // Initialize filter data based on report configuration
    if (report.filters) {
      // New dynamic approach - use utility function
      setFilterData(initializeFilterData(report.filters));
    } else {
      // Legacy approach for backward compatibility
      setFilterData({
        startDate: null,
        endDate: null,
      });
    }

    setOpenModal(true);
  };

  const handleCloseModal = () => {
    setOpenModal(false);
    setSelectedSection(null);
    setSelectedReport(null);
    setFilterData({});
  };

  const handleDownload = async () => {
    if (!selectedSection || !selectedReport) return;

    console.log('filterData', filterData);

    const success = await downloadExcel(selectedSection, selectedReport, filterData);
    if (success) {
      handleCloseModal();
    }
  };

  const handleFilterChange = (newFilterData: DynamicFilterData | FilterData) => {
    setFilterData(newFilterData);
  };

  return (
    <NoCardContainer title="Excel Reports" path={paths.report.excel}>
      <Box>
        {/* Excel Sections Grid */}
        <Grid container spacing={3}>
          {excelSections.map((section) => (
            <Grid item xs={12} sm={6} md={4} key={section.id}>
              <ExcelSectionCard section={section} onReportSelect={handleOpenModal} />
            </Grid>
          ))}
        </Grid>

        {/* Filter Modal */}
        <ExcelFilterModal
          open={openModal}
          selectedSection={selectedSection}
          selectedReport={selectedReport}
          filterData={filterData}
          isDownloading={isDownloading}
          onClose={handleCloseModal}
          onFilterChange={handleFilterChange}
          onDownload={handleDownload}
        />
      </Box>
    </NoCardContainer>
  );
};

export default ExcelIndex;
