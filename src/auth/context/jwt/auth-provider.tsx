import { enqueueSnackbar } from 'notistack';
import { useMemo, useEffect, useReducer, useCallback } from 'react';

// eslint-disable-next-line import/no-named-as-default
import axios, { endpoints } from 'src/utils/axios';

import { postLogout } from 'src/api/logout';

import { AuthContext } from './auth-context';
import { setSession, isValidToken } from './utils';
import { AuthUserType, ActionMapType, AuthStateType } from '../../types';

// ----------------------------------------------------------------------
/**
 * NOTE:
 * We only build demo at basic level.
 * Customer will need to do some extra handling yourself if you want to extend the logic and other features...
 */
// ----------------------------------------------------------------------

enum Types {
  INITIAL = 'INITIAL',
  LOGIN = 'LOGIN',
  LOGOUT = 'LOGOUT',
}

type Payload = {
  [Types.INITIAL]: {
    user: AuthUserType;
  };
  [Types.LOGIN]: {
    user: AuthUserType;
  };
  [Types.LOGOUT]: undefined;
};

type ActionsType = ActionMapType<Payload>[keyof ActionMapType<Payload>];

// ----------------------------------------------------------------------

const initialState: AuthStateType = {
  user: null,
  loading: true,
};

const reducer = (state: AuthStateType, action: ActionsType) => {
  if (action.type === Types.INITIAL) {
    return {
      loading: false,
      user: action.payload.user,
    };
  }
  if (action.type === Types.LOGIN) {
    return {
      ...state,
      user: action.payload.user,
    };
  }
  if (action.type === Types.LOGOUT) {
    return {
      ...state,
      user: null,
    };
  }
  return state;
};

// ----------------------------------------------------------------------

const STORAGE_KEY = {
  ACCESS_TOKEN: 'accessToken',
  REFRESH_TOKEN: 'refreshToken',
  PROFILE: 'profile',
}

type Props = {
  children: React.ReactNode;
};

export function AuthProvider({ children }: Props) {
  const [state, dispatch] = useReducer(reducer, initialState);

  const initialize = useCallback(async () => {
    try {
      const accessToken = localStorage.getItem(STORAGE_KEY.ACCESS_TOKEN);
      const refreshToken = localStorage.getItem(STORAGE_KEY.REFRESH_TOKEN);
      const profile = JSON.parse(localStorage.getItem(STORAGE_KEY.PROFILE) || "");


      if (accessToken && isValidToken(accessToken) && profile?.id) {

        setSession({ accToken: accessToken, refToken: refreshToken, prof: profile });

        const res = await axios.get(`${endpoints.auth.me}`);
        const { data } = res.data;

        dispatch({
          type: Types.INITIAL,
          payload: {
            user: {
              ...data,
              accessToken,
            },
          },
        });
      } else {
        dispatch({
          type: Types.INITIAL,
          payload: {
            user: null,
          },
        });
      }
    } catch (error) {
      // console.error(error);
      dispatch({
        type: Types.INITIAL,
        payload: {
          user: null,
        },
      });
    }
  }, []);

  useEffect(() => {
    initialize();
  }, [initialize]);

  // REFRESH USER
  const refreshUser = useCallback(async () => {
    try {
      const accessToken = localStorage.getItem(STORAGE_KEY.ACCESS_TOKEN);

      if (accessToken && isValidToken(accessToken)) {
        const res = await axios.get(`${endpoints.auth.me}`);
        const { data } = res.data;

        // Update local storage with fresh profile data
        localStorage.setItem(STORAGE_KEY.PROFILE, JSON.stringify(data));

        dispatch({
          type: Types.LOGIN,
          payload: {
            user: {
              ...data,
              accessToken,
            },
          },
        });

        return true;
      }
      return false;
    } catch (error) {
      console.error("Failed to refresh user data:", error);
      return false;
    }
  }, []);

  // LOGIN
  const login = useCallback(async (username: string, password: string) => {
    const data = {
      username,
      password,
    };

    const res = await axios.post(endpoints.auth.login, data);

    // const { accessToken, user } = res.data;
    const { accessToken, refreshToken, profile } = res.data.data || {};

    console.log("profile", profile);

    setSession({ accToken: accessToken, refToken: refreshToken, prof: profile });

    dispatch({
      type: Types.LOGIN,
      payload: {
        user: {
          ...profile,
          accessToken,
        },
      },
    });
  }, []);

  // LOGOUT
  const logout = useCallback(async () => {
    try {
      const res = await postLogout();
      if (res?.data?.success) {
        setSession({ accToken: null, refToken: null, prof: null });
        dispatch({
          type: Types.LOGOUT,
        });
      }
    } catch (error) {
      console.error("Log-out got error: ", error);
      enqueueSnackbar(error.message, { variant: 'error' });
    }
  }, []);

  // ----------------------------------------------------------------------

  const checkAuthenticated = state.user ? 'authenticated' : 'unauthenticated';

  const status = state.loading ? 'loading' : checkAuthenticated;

  const memoizedValue = useMemo(
    () => ({
      user: state.user,
      method: 'jwt',
      loading: status === 'loading',
      authenticated: status === 'authenticated',
      unauthenticated: status === 'unauthenticated',
      //
      login,
      logout,
      refreshUser,
    }),
    [login, logout, refreshUser, state.user, status]
  );

  return <AuthContext.Provider value={memoizedValue}>{children}</AuthContext.Provider>;
}
