import React from "react";

import Typography from "@mui/material/Typography";

const PostActionButton = ({icon, text='0', handleClick}: { icon: any, text?: string, handleClick?: VoidFunction }) => (
  <button onClick={handleClick} className="kantumruy" type="button"
          style={{
            cursor: 'pointer',
            color: '#ecf0f1',
            display: 'flex',
            background: 'rgba(52, 152, 219,0.3)',
            borderRadius: '15px',
            border: 'none', padding: '5px 9px',
            fontSize: '11px'
  }}>
    {icon}&nbsp;
    <Typography variant="body2" sx={{mt:'0px'}}>
      {text}
    </Typography>
  </button>
);
export default PostActionButton
