type UserAuth = {
  userName?: string;
  userId: string;
  token: string;
  refreshToken: string;
  isError: boolean;
  errorMessage: string;
  isAuthenticated: boolean;
};

export default UserAuth;
