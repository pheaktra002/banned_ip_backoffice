import * as React from 'react';

import { COLOR_FLAT } from '../../constants/constant-var';

type prop = {
  children: React.ReactNode;
};

export default function TextRed({children}: prop) {
  return (
    <b style={{color:COLOR_FLAT.danger}}>{children}</b>
  );
}
