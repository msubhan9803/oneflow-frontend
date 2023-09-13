import { useEffect, useState } from "react";
import useUserStore from "../store/useUserStore";
import { AUTH_STATUS, ROUTES, UNPROTECTED_ROUTES } from "../constants";
import { useRouter } from "next/router";

/**
 * Custom hook for managing authentication status and user information.
 *
 * @returns {{
 *   user: Object,
 *   status: string,
 *   token: string | undefined,
 *   role: "admin" | "user" | undefined,
 *   signout: () => void
 * }}
 */
export default function useAuth() {
  const { user, status, token, setStatus, clearAll } = useUserStore();
  const [isFirstRender, setIsFirstRender] = useState(true);
  const router = useRouter();

  useEffect(() => {
    if (isFirstRender) {
      setIsFirstRender(false);
    }

    const tokenExpiryHandler = () => {
      if (token && !UNPROTECTED_ROUTES.includes(router.pathname)) {
        const expiryDate = new Date(token.expires);
        if (expiryDate.getTime() > Date.now()) {
          setStatus(AUTH_STATUS.authenticated);
        } else {
          setStatus(AUTH_STATUS.unauthenticated);
          router.push(
            ROUTES.login,
            router.pathname !== ROUTES.login
              ? {
                  query: {
                    redirect: router.pathname,
                  },
                }
              : undefined
          );
        }
      }
    };

    tokenExpiryHandler();

    const intervalId = window.setInterval(tokenExpiryHandler, 1000);

    return () => window.clearInterval(intervalId);

    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [token]);

  if (isFirstRender) {
    return {
      user: "",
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
  };
}
