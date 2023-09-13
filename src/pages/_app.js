import {
  ADMIN_ONLY_ROUTES,
  AUTH_STATUS,
  ROUTES,
  UNPROTECTED_ROUTES,
} from "@/lib/constants";
import useAuth from "@/lib/hooks/useAuth";
import "flatpickr/dist/themes/material_green.css";
import "@/styles/globals.css";
import "react-toastify/dist/ReactToastify.css";
import { useRouter } from "next/router";
import Script from "next/script";
import { useEffect } from "react";
import { QueryClient, QueryClientProvider } from "react-query";
import LoadingScreen from "@/components/shared/LoadingScreen";
import { ToastContainer } from "react-toastify";

const queryClient = new QueryClient();

export default function App({ Component, pageProps }) {
  const router = useRouter();
  const { status, token } = useAuth();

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

  return (
    <QueryClientProvider client={queryClient}>
      <Component {...pageProps} />
      {/* <Script src="/assets/js/bootstrap.bundle.min.js" />
      <Script src="/assets/js/vendor.min.js" />
      <Script src="/assets/js/theme.min.js" /> */}
      {/* <Script src="/js/bootstrap.bundle.min.js" /> */}
      <Script
        src="https://one-flow-bucket.s3.us-east-2.amazonaws.com/code/js/vendor.min.js"
        defer
      />
      <Script
        src="https://one-flow-bucket.s3.us-east-2.amazonaws.com/code/js/theme.min.js"
        defer
      />
      <ToastContainer
        position="bottom-right"
        hideProgressBar
        closeButton={<button type="button" className="btn-close me-2 m-auto" />}
        style={{
          borderRadius: "12px",
        }}
      />
    </QueryClientProvider>
  );
}
