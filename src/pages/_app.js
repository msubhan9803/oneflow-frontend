import { AUTH_STATUS, ROUTES } from "@/lib/constants";
import useAuth from "@/lib/hooks/useAuth";
import "@/styles/globals.css";
import { useRouter } from "next/router";
import Script from "next/script";
import { useEffect } from "react";

export default function App({ Component, pageProps }) {
  const router = useRouter();
  const { status } = useAuth();

  useEffect(() => {
    if (status === AUTH_STATUS.unauthenticated) {
      router.push(ROUTES.login);
    }
  }, [status, router]);

  if (status === AUTH_STATUS.loading) return "...Loading";

  return (
    <>
      <Component {...pageProps} />
      {/* <Script src="/assets/js/bootstrap.bundle.min.js" />
      <Script src="/assets/js/vendor.min.js" />
      <Script src="/assets/js/theme.min.js" /> */}
    </>
  );
}
