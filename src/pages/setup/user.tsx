import { Helmet } from 'react-helmet-async';

import { TAB_NAME } from 'src/config-global';

import UserList from "../../sections/setup/user/user-index";



// ----------------------------------------------------------------------

export default function Page() {
  return (
    <>
      <Helmet>
        <title> {TAB_NAME} : Setup-User</title>
      </Helmet>

      <UserList />
    </>
  );
}
