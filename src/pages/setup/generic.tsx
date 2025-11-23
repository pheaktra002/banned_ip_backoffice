import { Helmet } from 'react-helmet-async';

import { TAB_NAME } from 'src/config-global';

import GenericList from "../../sections/setup/generic/generic-index";



// ----------------------------------------------------------------------

export default function Page() {
  return (
    <>
      <Helmet>
        <title> {TAB_NAME} : Setup-Generic</title>
      </Helmet>

      <GenericList />
    </>
  );
}
