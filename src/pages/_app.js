import { AUTH_STATUS, ROUTES } from "@/lib/constants";
import useAuth from "@/lib/hooks/useAuth";
import "flatpickr/dist/themes/material_green.css";
import "@/styles/globals.css";
import { useRouter } from "next/router";
import Script from "next/script";
import { useEffect } from "react";
import { QueryClient, QueryClientProvider } from "react-query";
import LoadingScreen from "@/components/shared/LoadingScreen";

const queryClient = new QueryClient();

export default function App({ Component, pageProps }) {
  const router = useRouter();
  const { status, token } = useAuth();

  useEffect(() => {
    if (status === AUTH_STATUS.unauthenticated && Component.auth) {
      router.push(ROUTES.login);
      return;
    }

    if (!token && status !== AUTH_STATUS.loading && Component.auth) {
      router.push(ROUTES.login);
      return;
    }

    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [status, token]);

  if (status !== AUTH_STATUS.authenticated && Component.auth)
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
      <Script src=" https://tda-website.s3.us-west-1.amazonaws.com/code/vendor.min-v4.js" />
      <Script src="https://tda-website.s3.us-west-1.amazonaws.com/code/theme.min-v4.js" />
    </QueryClientProvider>
  );
}
