import { Helmet } from 'react-helmet-async';

import { TAB_NAME } from 'src/config-global';

import DiagnosisList from "../../sections/setup/diagnosis/diagnosis-index";



// ----------------------------------------------------------------------

export default function Page() {
  return (
    <>
      <Helmet>
        <title> {TAB_NAME} :Setup-Diagnosis</title>
      </Helmet>

      <DiagnosisList />
    </>
  );
}
