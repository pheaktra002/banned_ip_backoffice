import { useParams } from 'react-router';
import { Helmet } from 'react-helmet-async';

import { TAB_NAME } from 'src/config-global';

import { TreatmentDetail } from 'src/sections/management/treatment/treatment-detail';

// ----------------------------------------------------------------------

export default function ManagementDetailPage() {
  const params = useParams();
  const { visitId } = params;
  return (
    <>
      <Helmet>
        <title>{TAB_NAME}: Management Detail</title>
      </Helmet>

      {visitId && <TreatmentDetail visitId={visitId} />}
    </>
  );
}
