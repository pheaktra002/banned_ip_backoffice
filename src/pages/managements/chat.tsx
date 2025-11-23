import { Helmet } from 'react-helmet-async';

import { TAB_NAME } from 'src/config-global';

import ChatComponent from '../sockets/chat-component';
// ----------------------------------------------------------------------

export default function Page() {
  return (
    <>
      <Helmet>
        <title> {TAB_NAME}: Visits</title>
      </Helmet>

      <ChatComponent />
    </>
  );
}
