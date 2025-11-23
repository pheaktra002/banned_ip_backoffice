// eslint-disable-next-line import/no-named-as-default
import axios, { endpoints } from 'src/utils/axios';

export async function postLogout() {
  const baseURL = `${endpoints.auth.logout}`;
  return axios.post(baseURL);
}
