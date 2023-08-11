import Logo from "@/components/shared/Logo";
import verifyEmail from "@/lib/auth/verifyEmail";
import { ROUTES } from "@/lib/constants";
import usePromiseHandler from "@/lib/hooks/usePromiseHandler";
import useUserStore from "@/lib/store/useUserStore";
import Head from "next/head";
import Link from "next/link";
import { useRouter } from "next/router";
import { useEffect } from "react";

export default function AccountVerfication() {
  const router = useRouter();

  const { loading, result, executePromise } = usePromiseHandler();

  useEffect(() => {
    const { token } = router.query;

    if (!token) return;

    token && executePromise(verifyEmail(token));
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [router.query]);

  return (
    <>
      <Head>
        <title>Verify Your Account - One Flow Backflow</title>
      </Head>
      {/* ========== MAIN CONTENT ========== */}
      <main id="content" role="main" className="main">
        <div
          className="position-absolute top-0 end-0 start-0 bg-img-start"
          style={{
            height: "20rem",
            backgroundPosition: "top center",
            backgroundColor: "#f0f0f0",
            pointerEvents: "none",
          }}
        >
          <div className="shape shape-bottom zi-1">
            <svg
              preserveAspectRatio="none"
              xmlns="http://www.w3.org/2000/svg"
              x="0px"
              y="0px"
              viewBox="0 0 1921 273"
            >
              <polygon fill="#fff" points="0, 0 " />
            </svg>
          </div>
        </div>
        {/* Content */}
        <div className="container py-5 py-sm-7">
          <Logo />
          <div className="mx-auto" style={{ maxWidth: "35rem" }}>
            {/* Card */}
            <div className="card pt-2 mb-4 of-br shadow-none border-0s bg-sosft-primary">
              <div className="card-body">
                <div className="text-center">
                  <div className="mb-5">
                    <h1 className="display-4 fw-normal mb-4">
                      Account verification
                    </h1>
                    <p>
                      {!loading ? (
                        result || (
                          <>
                            Verify your account by clicking the <br /> link in
                            the verification email.
                          </>
                        )
                      ) : (
                        <div
                          class="spinner-border text-secondary"
                          role="status"
                        >
                          <span class="visually-hidden">Loading...</span>
                        </div>
                      )}
                    </p>
                  </div>
                  <div className="pt-5">
                    <img
                      className="img-fluid"
                      src="/assets/img/main/av.png"
                      alt=""
                    />
                  </div>
                </div>
                <div className="text-center mt-5">
                  <Link className="fw-bold" href={ROUTES.home}>
                    <i className="bi-chevron-left" /> Go Home
                  </Link>
                </div>
              </div>
            </div>
            {/* End Card */}
          </div>
        </div>
        {/* End Content */}
      </main>
      {/* ========== END MAIN CONTENT ========== */}
    </>
  );
}
