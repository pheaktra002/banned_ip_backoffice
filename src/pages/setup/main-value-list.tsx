import { Helmet } from 'react-helmet-async';

import { TAB_NAME } from 'src/config-global';

import MainValueListIndex from 'src/sections/setup/main-value-list/main-value-list-index';

const MainValueList = () => (
  <>
    <Helmet>
      <title>{TAB_NAME}: Setup-Setup</title>
    </Helmet>

    <MainValueListIndex />
  </>
);

export default MainValueList;
