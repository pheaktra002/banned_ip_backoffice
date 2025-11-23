import { Helmet } from 'react-helmet-async';

import { TAB_NAME } from 'src/config-global';

import ClassificationIndex from 'src/sections/setup/classification/classification-index';

// ----------------------------------------------------------------------

export default function Page() {
  return (
    <>
      <Helmet>
        <title> {TAB_NAME}: Setup-Classification</title>
      </Helmet>

      <ClassificationIndex />
    </>
  );
}
