
import {Grid} from "@mui/material";
import Typography from "@mui/material/Typography";

import { ICTItem} from "../../../../types/reasult-test";
import CompleteTestSubItem from "./complete-test-sub-item";


export default function CompleteTestItem({item,indexX,indexY}: { item: ICTItem,indexX:number,indexY:number }) {

  return (
    <Grid item xs={12}>
      <Grid container spacing={2}>
        <Grid item xs={12} sx={{mt:2}}>
          <Typography variant="subtitle1">{item.title}</Typography>
        </Grid>
        {item.children.map((row, cindex) => <CompleteTestSubItem indexX={indexX} indexY={indexY} indexZ={cindex} key={cindex} item={row}/>)}
      </Grid>
    </Grid>
  );
}



