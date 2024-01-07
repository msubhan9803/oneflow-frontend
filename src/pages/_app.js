import {
  ADMIN_ONLY_ROUTES,
  AUTH_STATUS,
  ROUTES,
  UNPROTECTED_ROUTES,
  LOGIN_PAGE_REDIRECT_TYPES,
} from "@/lib/constants";
import useAuth from "@/lib/hooks/useAuth";
// import "flatpickr/dist/themes/material_green.css";
import "@/styles/globals.css";
import "react-toastify/dist/ReactToastify.css";
import { useRouter } from "next/router";
import Script from "next/script";
import { useEffect } from "react";
import { QueryClient, QueryClientProvider } from "react-query";
import LoadingScreen from "@/components/shared/LoadingScreen";
import { ToastContainer } from "react-toastify";
import { clearUserStore } from "@/lib/store/clearUserStore"; // Adjust the path as necessary

// const queryClient = new QueryClient();
const queryClient = new QueryClient({
  defaultOptions: {
    queries: {
      retry: false, // Do not retry by default
      onError: (error) => {
        // Global error handler for all queries
        if (error.response?.status === 447) {
          // Status Code 447 = Custom error code for deactivated/deleted account
          // Force logout
          clearUserStore();
          window.location.href = `/login?redirectType=${LOGIN_PAGE_REDIRECT_TYPES.forced}`;
        }
      },
    },
  },
});

export default function App({ Component, pageProps }) {
  return (
    <QueryClientProvider client={queryClient}>
      <Inner Component={Component} pageProps={pageProps} />
    </QueryClientProvider>
  );
}

function Inner({ Component, pageProps }) {
  const router = useRouter();
  const { status, token, user } = useAuth();

  const requiresAuth =
    Component.auth ||
    !UNPROTECTED_ROUTES.find((route) => route === router.pathname);
  const adminOnly =
    Component.adminOnly ||
    ADMIN_ONLY_ROUTES.find((route) => route === router.pathname);

  useEffect(() => {
    if (status === AUTH_STATUS.unauthenticated && requiresAuth) {
      router.push(ROUTES.login);
      return;
    }

    if (!token && status !== AUTH_STATUS.loading && requiresAuth) {
      router.push(ROUTES.login);
      return;
    }

    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [status, token]);

  useEffect(() => {
    if (user?.isAccountBlockedDueToPaymentFailed) {
      router.push(ROUTES.upgrade_plan);
    }
  }, [user, router]);

  if (status !== AUTH_STATUS.authenticated && requiresAuth)
    return (
      <LoadingScreen
        label={
          status === AUTH_STATUS.unauthenticated
            ? "Redirecting to login page..."
            : "Loading..."
        }
        show
      />
    );

  const getLayout = Component.getLayout || ((page) => page);

  return (
    <>
      {getLayout(<Component {...pageProps} />)}
      <Script
        src="https://one-flow-bucket.s3.us-east-2.amazonaws.com/code/js/vendor.min-v8.js"
        defer
      />
      <Script
        src="https://one-flow-bucket.s3.us-east-2.amazonaws.com/code/js/theme.min-v8.js"
        defer
      />
      <ToastContainer
        position="bottom-right"
        hideProgressBar
        closeButton={<button type="button" className="btn-close me-2 m-auto" />}
        toastStyle={{
          borderRadius: "12px",
          fontFamily: "Mundial, sans-sefif",
        }}
      />
    </>
  );
}
