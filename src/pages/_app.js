import { AUTH_STATUS, ROUTES } from "@/lib/constants";
import useAuth from "@/lib/hooks/useAuth";
import "flatpickr/dist/themes/material_green.css";
import "react-timepicker/timepicker.css";
import "@/styles/globals.css";
import { useRouter } from "next/router";
import Script from "next/script";
import { useEffect } from "react";
import { QueryClient, QueryClientProvider } from "react-query";

const queryClient = new QueryClient();

export default function App({ Component, pageProps }) {
  const router = useRouter();
  const { status, token } = useAuth();

  useEffect(() => {
    if (status === AUTH_STATUS.unauthenticated && Component.auth) {
      router.push(ROUTES.login, {
        query: {
          redirect: router.pathname,
        },
      });
    }

    if (!token && status !== AUTH_STATUS.loading && Component.auth) {
      router.push(ROUTES.login, {
        query: {
          redirect: router.pathname,
        },
      });
    }

    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [status, token]);

  if ((status === AUTH_STATUS.loading || !status) && Component.auth)
    return "...Loading";
  if (status === AUTH_STATUS.unauthenticated && Component.auth)
    return "Redirecting to login page...";

  return (
    <QueryClientProvider client={queryClient}>
      <Component {...pageProps} />
      {/* <Script src="/assets/js/bootstrap.bundle.min.js" />
      <Script src="/assets/js/vendor.min.js" />
      <Script src="/assets/js/theme.min.js" /> */}
      {/* <Script src="/js/bootstrap.bundle.min.js" /> */}
      <Script src="https://tda-website.s3.us-west-1.amazonaws.com/code/vendor.min-v2.js" />
      <Script src="https://tda-website.s3.us-west-1.amazonaws.com/code/theme.min-v2.js" />
    </QueryClientProvider>
  );
}
