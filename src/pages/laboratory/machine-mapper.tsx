import { Helmet } from 'react-helmet-async';

import { TAB_NAME } from 'src/config-global';

import MachineMapperIndex from 'src/sections/laboratory/machine-mapper/machine-mapper-index';

// ----------------------------------------------------------------------

export default function Page() {
  return (
    <>
      <Helmet>
        <title> {TAB_NAME}: Machine Mapper</title>
      </Helmet>

      <MachineMapperIndex />
    </>
  );
}
