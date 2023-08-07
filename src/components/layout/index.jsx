/* eslint-disable @next/next/no-sync-scripts */
/* eslint-disable @next/next/no-css-tags */

import Head from "next/head";

export default function Layout({ title, children }) {
  return (
    <>
      <Head>
        <meta charSet="utf-8" />
        <meta
          name="viewport"
          content="width=device-width, initial-scale=1, shrink-to-fit=no"
        />

        {/* <!-- Title --> */}
        <title>{title}</title>

        {/* <!-- Favicon --> */}
        <link rel="shortcut icon" href="/favicon.ico" />

        {/* <!-- Font --> */}
        <link href="https://use.typekit.net/lzx3nfa.css" rel="stylesheet" />

        {/* <!-- CSS Implementing Plugins --> */}
      </Head>
      {children}

      {/* <!-- JS Implementing Plugins --> */}
    </>
  );
}
