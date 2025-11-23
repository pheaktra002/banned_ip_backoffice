import { useState, useEffect } from 'react';

import { Tab, Tabs } from '@mui/material';

import axiosInstance, { endpoints } from 'src/utils/axios';

import { useWebSocket } from 'src/providers/web-socket-provider';

import MyContainer from 'src/components/customize/my-container';

import { useSearchFilter } from './hooks';
import { a11yProps, SearchInput, CustomTabPanel, BriefTreatmentTable } from './components';

export default function BriefTreatmentIndex() {
  const [tableData, setTableData] = useState<any[]>([]);
  const [tab, setTab] = useState(0);
  const [searchQuery, setSearchQuery] = useState('');
  const { connected, client, subscribe } = useWebSocket();

  const filteredTableData = useSearchFilter({
    data: tableData,
    searchQuery,
    searchFields: ['patientCode', 'patientName']
  });

  const fetchData = (isTreated: boolean) => {
    axiosInstance.get(`${endpoints.visit.getVisitToday}?isTreated=${isTreated}`).then((res) => {
      setTableData(res.data.data);
    });
  };

  useEffect(() => {
    // Fetch data based on current tab (tab 0 = waiting list (false), tab 1 = treated (true))
    fetchData(tab === 1);
  }, [tab]);

  useEffect(() => {
    if (connected && client) {
      const unsubscribe = subscribe(endpoints.visit.listenSocket, (message) => {
        console.log('WebSocket message received:', message);
        const visitData = message?.data || message;
        setTableData(Array.isArray(visitData) ? visitData : []);
      });

      return () => {
        unsubscribe();
      };
    }

    return undefined;
  }, [connected, client, subscribe]);

  const handleTabChange = (event: React.SyntheticEvent, tabValue: number) => {
    setTab(tabValue);
  };

  const handleSearchChange = (event: React.ChangeEvent<HTMLInputElement>) => {
    setSearchQuery(event.target.value);
  };

  return (
    <MyContainer title="Brief Treatment">
      <SearchInput
        value={searchQuery}
        onChange={handleSearchChange}
        placeholder="Search by patient code or patient name..."
      />

      <Tabs value={tab} onChange={handleTabChange} aria-label="basic tabs example">
        <Tab label="Waiting List" {...a11yProps(0)} />
        <Tab label="Treated" {...a11yProps(1)} />
      </Tabs>

      <CustomTabPanel value={tab} index={0}>
        <BriefTreatmentTable
          data={filteredTableData}
          searchQuery={searchQuery}
          currentTab={tab}
        />
      </CustomTabPanel>

      <CustomTabPanel value={tab} index={1}>
        <BriefTreatmentTable
          data={filteredTableData}
          searchQuery={searchQuery}
          currentTab={tab}
        />
      </CustomTabPanel>
    </MyContainer>
  );
}
