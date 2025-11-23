import { Button, styled } from '@mui/material';

const MyButton = styled(Button)(({ theme }) => ({
  // @ts-ignore
  backgroundColor: `${theme.palette.appBar.container}!important`,
}));

export default MyButton;
