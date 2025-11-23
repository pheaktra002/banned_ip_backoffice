import { Helmet } from 'react-helmet-async';

import { TAB_NAME } from 'src/config-global';

import RequestMapIndex from 'src/sections/setup/request-map/request-map-index';


// ----------------------------------------------------------------------

export default function Page() {
  return (
    <>
      <Helmet>
        <title> {TAB_NAME}: Request Map</title>
      </Helmet>

      <RequestMapIndex />
    </>
  );
}
