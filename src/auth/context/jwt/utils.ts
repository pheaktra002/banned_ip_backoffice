/* eslint-disable import/no-named-as-default */
import { paths } from 'src/routes/paths';

import axios from 'src/utils/axios';

// ----------------------------------------------------------------------

function jwtDecode(token: string) {
  const base64Url = token.split('.')[1];
  const base64 = base64Url.replace(/-/g, '+').replace(/_/g, '/');
  const jsonPayload = decodeURIComponent(
    window
      .atob(base64)
      .split('')
      .map((c) => `%${`00${c.charCodeAt(0).toString(16)}`.slice(-2)}`)
      .join('')
  );

  return JSON.parse(jsonPayload);
}

// ----------------------------------------------------------------------

export const isValidToken = (accessToken: string) => {
  if (!accessToken) {
    return false;
  }

  const decoded = jwtDecode(accessToken);

  const currentTime = Date.now() / 1000;

  return decoded.exp > currentTime;
};

// ----------------------------------------------------------------------

export const tokenExpired = (exp: number) => {
  // eslint-disable-next-line prefer-const
  let expiredTimer;

  const currentTime = Date.now();

  // Test token expires after 10s
  // const timeLeft = currentTime + 10000 - currentTime; // ~10s
  const timeLeft = exp * 1000 - currentTime;

  clearTimeout(expiredTimer);

  expiredTimer = setTimeout(() => {
    alert('Token expired');

    removeSession();

    window.location.href = paths.auth.jwt.login;
  }, timeLeft);
};

// ----------------------------------------------------------------------
export const removeSession = () => {
  localStorage.removeItem('accessToken');
  localStorage.removeItem('refreshToken');
  localStorage.removeItem('profile');
};
// ----------------------------------------------------------------------
type loginProp = {
  accToken: string | null;
  refToken: string | null;
  prof: any;
};

export const setSession = (props: loginProp) => {
  if (props.accToken && props.refToken) {
    localStorage.setItem('accessToken', props.accToken);
    localStorage.setItem('refreshToken', props.refToken);
    localStorage.setItem('profile', JSON.stringify(props.prof));

    axios.defaults.headers.common.Authorization = `Bearer ${props.accToken}`;

    // This function below will handle when token is expired
    const { exp } = jwtDecode(props.accToken); // ~3 days by minimals server
    tokenExpired(exp);
  } else {
    removeSession();

    delete axios.defaults.headers.common.Authorization;
  }
};