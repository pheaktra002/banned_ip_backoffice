// import { useRouter } from 'next/router';
import { useState, ReactNode } from 'react';

import ButtonBase from '@mui/material/ButtonBase';

interface LinkProp {
  href: string;
  children?: ReactNode;
}

// eslint-disable-next-line react/prop-types
const CustomLink: React.FC<LinkProp> = ({ href, children }) => {
  // const router = useRouter();
  // const currentUrl = router.asPath;
  const [sx] = useState<object | undefined>();

  const log = (event: React.MouseEvent<HTMLButtonElement, MouseEvent>) => {
    event?.preventDefault();
    // router.push(href);

    // if (currentUrl === href) {
    //   setSx({
    //     '&.MuiButtonBase-root': {
    //       borderBottom: 'solid 1px',
    //     },
    //   });
    // } else {
    //   setSx(undefined);
    // }
  };

  return (
    <>
      {/* @ts-ignore */}
      <ButtonBase variant="text" onClick={log} sx={sx}>
        {children}
      </ButtonBase>
    </>
  );
};

export default CustomLink;
