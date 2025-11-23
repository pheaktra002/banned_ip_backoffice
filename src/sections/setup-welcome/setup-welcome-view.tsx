import Box from "@mui/material/Box";
import { Grid } from "@mui/material";
import { alpha } from "@mui/material/styles";
import Container from '@mui/material/Container';
import Typography from "@mui/material/Typography";

import { useMockedUser } from 'src/hooks/use-mocked-user';

import { NavGroupProps } from 'src/components/nav-section';
import { useSettingsContext } from 'src/components/settings';

import { useNavData } from "../../layouts/dashboard/config-navigation";
import NavList from "../../components/nav-section/horizontal/nav-list";

export default function SetupWelcomeView() {
  const settings = useSettingsContext();
  const { user } = useMockedUser();
  const { data, filterNavigationByRole } = useNavData();

  const currentRole = user?.authoritySet?.[0];
  const filteredNavData = currentRole ? filterNavigationByRole(currentRole) : data;

  // Find the setup section
  const setupSection = filteredNavData.find(section => section.subheader === 'Setup');

  if (!setupSection) {
    return null;
  }

  return (
    <Container maxWidth={settings.themeStretch ? false : 'xl'}>
      <Typography variant="h6">Setup</Typography>

      <Box
        sx={{
          mt: 5,
          width: 1,
          p: 10,
          borderRadius: 2,
          bgcolor: (theme) => alpha(theme.palette.grey[500], 0.04),
          border: (theme) => `dashed 1px ${theme.palette.divider}`,
          textAlign: 'center',
        }}
      >
        <Group items={setupSection.items} slotProps={{ currentRole }} />
      </Box>
    </Container>
  );
}

function Group({ items, slotProps }: NavGroupProps) {
  return (
    <Grid container spacing={10}>
      {items.map((list) => (
        <Grid item xs={4} sm={3} key={list.title}>
          <NavList data={list} depth={1} slotProps={slotProps} />
        </Grid>
      ))}
    </Grid>
  );
}
