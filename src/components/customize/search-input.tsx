import * as React from 'react';

import {Grid, Paper} from "@mui/material";
import InputBase from "@mui/material/InputBase";
import IconButton from "@mui/material/IconButton";

import Iconify from "../iconify";

type prop = {
  onSearch:(text:string)=>void
}

export default function SearchInput({onSearch}:prop) {
  // eslint-disable-next-line react/destructuring-assignment

  return (
    <Grid container spacing={2}>
      <Grid item xs={12} sm={7} md={9}>&nbsp;</Grid>
      <Grid item xs={12} sm={5} md={3}>
        <Paper
          component="form"
          sx={{ p: '2px 4px', display: 'flex', alignItems: 'center'}}
        >
          <InputBase
            sx={{ ml: 1, flex: 1 }}
            placeholder="Type here to Search..."
            inputProps={{ 'aria-label': 'search...' }}
            onChange={(e)=>onSearch(e.target.value)}
          />
          <IconButton color="primary" sx={{ p: '10px' }} aria-label="directions">
            <Iconify icon="eva:search-fill" />
          </IconButton>
        </Paper>
      </Grid>
    </Grid>

  );
}
