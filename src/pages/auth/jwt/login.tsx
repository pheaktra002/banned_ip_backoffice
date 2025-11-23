import { Helmet } from 'react-helmet-async';

import { TAB_NAME } from 'src/config-global';

import { JwtLoginView } from 'src/sections/auth/jwt';

// ----------------------------------------------------------------------

export default function LoginPage() {
  return (
    <>
      <Helmet>
        <title> {TAB_NAME}: Login</title>
      </Helmet>

      <JwtLoginView />
    </>
  );
}
