import "@/styles/globals.css";
import Script from "next/script";

export default function App({ Component, pageProps }) {
  return (
    <>
      <Component {...pageProps} />
      {/* <Script src="/assets/js/bootstrap.bundle.min.js" />
      <Script src="/assets/js/vendor.min.js" />
      <Script src="/assets/js/theme.min.js" /> */}
    </>
  );
}
