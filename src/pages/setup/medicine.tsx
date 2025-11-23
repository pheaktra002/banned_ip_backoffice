import { Helmet } from 'react-helmet-async';

import { TAB_NAME } from 'src/config-global';

import MedicineIndex from '../../sections/setup/medicine/medicine-index';

// ----------------------------------------------------------------------


export default function MedicinePage() {
  return (
    <>
      <Helmet>
        <title> {TAB_NAME}: Setup-Medicine</title>
      </Helmet>

      <MedicineIndex />
    </>
  );
}
