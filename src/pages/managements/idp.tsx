import { Helmet } from 'react-helmet-async';

import { TAB_NAME } from 'src/config-global';

import IDPList from "../../sections/management/idp/idp-index";


// ----------------------------------------------------------------------

export default function Page() {
  return (
    <>
      <Helmet>
        <title> {TAB_NAME}: IDP</title>
      </Helmet>

      <IDPList />
    </>
  );
}
