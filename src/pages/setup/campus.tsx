import { Helmet } from 'react-helmet-async';

import { TAB_NAME } from 'src/config-global';

import CampusIndex from 'src/sections/setup/campus/campus-index';

// ----------------------------------------------------------------------

export default function Page() {
  return (
    <>
      <Helmet>
        <title> {TAB_NAME} :Setup-Campus</title>
      </Helmet>

      <CampusIndex />
    </>
  );
}
