
import {Grid} from "@mui/material";
import Typography from "@mui/material/Typography";

import CompleteTestItem from "./complete-test-item";
import {ICompleteTest} from "../../../../types/reasult-test";


export default function CompleteTestSubject({item,indexX}: { item: ICompleteTest,indexX:number }) {

  return (
    <Grid item xs={12} >
      <Grid container>
        <Grid item xs={12} sx={{textAlign:'center',mt:5}}>
          <Typography variant="h3" >
            {item.title}
          </Typography>
        </Grid>
        <Grid item xs={12}>
          {item.children.map((row,cindex)=><CompleteTestItem indexX={indexX} indexY={cindex} key={cindex} item={row}/>)}
        </Grid>
      </Grid>
    </Grid>
  );
}



