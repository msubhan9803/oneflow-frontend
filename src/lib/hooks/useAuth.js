import { useEffect, useState } from "react";
import useUserStore from "../store/useUserStore";
import { AUTH_STATUS, ROUTES, UNPROTECTED_ROUTES } from "../constants";
import { useRouter } from "next/router";
import useUserDetails from "@/lib/users/useUserDetails";

/**
 * @typedef {Object} AuthReturnType
 * @prop {import("../users/useUserDetails").User} user
 * @prop {string} status
 * @prop {string} token
 * @prop {"admin" | "user" | undefined} role
 * @prop {() => void} signout
 * @prop {() => void} refetchUserDetails
 */

/**
 * Custom hook for managing authentication status and user information.
 *
 * @returns {AuthReturnType}
 */
export default function useAuth() {
  const { user, status, token, setStatus, setToken, setUser, clearAll } =
    useUserStore();
  const [isFirstRender, setIsFirstRender] = useState(true);
  const router = useRouter();

  const { data: userDetails, refetch: refetchUserDetails } = useUserDetails(
    user?.id,
    {
      Authorization: token?.token && `Bearer ${token.token}`,
    }
  );

  useEffect(() => {
    if (isFirstRender) {
      setIsFirstRender(false);
    }

    const tokenExpiryHandler = () => {
      if (token && !UNPROTECTED_ROUTES.includes(router.pathname)) {
        const expiryDate = new Date(token.expires);
        if (expiryDate.getTime() > Date.now()) {
          status !== AUTH_STATUS.authenticated &&
            setStatus(AUTH_STATUS.authenticated);
        } else {
          setStatus(AUTH_STATUS.unauthenticated);
          setToken(undefined);
          router.push(ROUTES.login);
        }
      }
    };

    tokenExpiryHandler();

    const intervalId = window.setInterval(tokenExpiryHandler, 1000);

    return () => window.clearInterval(intervalId);

    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [token]);

  useEffect(() => {
    if (userDetails && userDetails !== user) setUser(userDetails);

    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [userDetails]);

  if (isFirstRender) {
    return {
      user: {},
      status: AUTH_STATUS.loading,
      token: undefined,
      signout: () => {},
    };
  }

  return {
    user,
    status: status || AUTH_STATUS.loading,
    token,
    role: user?.role,
    signout: clearAll,
    refetchUserDetails,
  };
}
