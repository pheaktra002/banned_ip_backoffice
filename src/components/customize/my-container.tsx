import * as React from 'react';

import Card from '@mui/material/Card';
import { CardContent } from '@mui/material';
import Container from '@mui/material/Container';

import { IBgColor } from '../../types/bg';
import { paths } from '../../routes/paths';
import { useSettingsContext } from '../settings';
import MySnackbar from '../mySnackbar/mySnackbar';
import CustomBreadcrumbs from '../custom-breadcrumbs';

interface ReturnType {
  value: boolean;
  onTrue: () => void;
  onFalse: () => void;
  onToggle: () => void;
  setValue: React.Dispatch<React.SetStateAction<boolean>>;
}
type props = {
  path?: string;
  title?: string;
  snackBar?: ReturnType;
  snackBarText?: string;
  children: React.ReactNode;
  action?: React.ReactNode;
  snackBarBg?: IBgColor;
};

export default function MyContainer({
  snackBar,
  snackBarText,
  children,
  action,
  title,
  path,
  snackBarBg,
}: props) {
  const settings = useSettingsContext();
  return (
    <>
      {snackBar ? (
        <MySnackbar
          bg={snackBarBg || 'success'}
          showSnack={snackBar.value}
          onClose={snackBar.onFalse}
          value={snackBarText}
        />
      ) : (
        ''
      )}

      <Container maxWidth={settings.themeStretch ? false : 'lg'}>
        <CustomBreadcrumbs
          heading={title}
          links={[
            {
              name: 'Home',
              href: paths.management.root,
            },
            {
              name: title,
              href: path,
            },
          ]}
          sx={{
            mb: { xs: 3, md: 5 },
          }}
          action={action}
        />

        <Card>
          <CardContent>{children}</CardContent>
        </Card>
      </Container>
    </>
  );
}
