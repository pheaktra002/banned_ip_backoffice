import { Helmet } from 'react-helmet-async';

import { TAB_NAME } from 'src/config-global';

import ServiceList from "../../sections/setup/service/service-index";



// ----------------------------------------------------------------------

export default function Page() {
  return (
    <>
      <Helmet>
        <title> {TAB_NAME}: Setup-Service</title>
      </Helmet>

      <ServiceList />
    </>
  );
}
