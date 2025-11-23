import { styled, IconButton } from '@mui/material';

const RoundIconButtonContainer = styled(IconButton)(({ theme }) => ({
  // @ts-ignore
  backgroundColor: `${theme.palette.appBar.container}!important`,
}));

export default RoundIconButtonContainer;
