import { Helmet } from 'react-helmet-async';

import { TAB_NAME } from 'src/config-global';

import LaboratoryIndex from "../../sections/management/laboratory/laboratory-index";


// ----------------------------------------------------------------------

export default function Page() {
  return (
    <>
      <Helmet>
        <title> {TAB_NAME}: Laboratory</title>
      </Helmet>

      <LaboratoryIndex />
    </>
  );
}
