
import React from "react";

import Divider from "@mui/material/Divider";
import Typography from "@mui/material/Typography";




type prop = {title:string,children:React.ReactNode}

export default function TitleLine({children,title}:prop ) {
  return (
    <>
      <Typography variant="subtitle1">{title}</Typography>
      <Divider/>
      {children}
    </>
  );
}
