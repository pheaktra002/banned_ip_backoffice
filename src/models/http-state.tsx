type HttpState = {
  loading: boolean;
  error: string | null;
  message: string | null | undefined;
  data: any | null;
};

export default HttpState;
