import React from "react";

import { Button, ButtonProps } from "@mui/material";


interface RoundIconButtonContainerProp extends ButtonProps {
  handleClick?: (event: React.MouseEvent<HTMLButtonElement>) => void;
}

const RoundIconButtonForm: React.FC<RoundIconButtonContainerProp> = ({
  handleClick,
  children,
  ...props
}) => (
  <Button
    onClick={handleClick}
    startIcon={children}
    {...props}
  >
    Clear
  </Button>
);

// Explicitly define default props to avoid missing prop issues
RoundIconButtonForm.defaultProps = {
  handleClick: undefined,
};

export default RoundIconButtonForm;
