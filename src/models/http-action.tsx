
type HttpActionTypes =
  | { type: 'SEND' }
  | { type: 'RESPONSE'; data: any; message?: string }
  | { type: 'ERROR'; error: string };

export default HttpActionTypes;
