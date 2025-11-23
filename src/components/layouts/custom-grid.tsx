
import { Grid } from '@mui/material';

const CustomGrid = (props: any) => {
  const componentProp = { ...props, children: undefined };
  return (
      <Grid
        {...componentProp}
      >
        <div>
          {/* eslint-disable-next-line react/destructuring-assignment */}
          {props.children}
        </div>
      </Grid>
  );
};

export default CustomGrid;
