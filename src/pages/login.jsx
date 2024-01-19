import Logo from "@/components/shared/Logo";
import login from "@/lib/auth/login";
import {
  BACKEND_URL,
  ROUTES,
  LOGIN_PAGE_REDIRECT_TYPES,
} from "@/lib/constants";
import useAuthHeaders from "@/lib/hooks/useAuthHeaders";
import useUserStore from "@/lib/store/useUserStore";
import clsx from "clsx";
import { useFormik } from "formik";
import { useEffect, useRef, useState } from "react";
import Head from "next/head";
import Link from "next/link";
import { useRouter } from "next/router";
import { useMutation } from "react-query";
import * as Yup from "yup";
import axios from "axios";
import LoadingScreen from "@/components/shared/LoadingScreen";

export default function Login() {
  const router = useRouter();
  const [showPassword, setShowPassword] = useState(false);
  const noCustomRedirect = useRef(false);
  const authHeaders = useAuthHeaders();
  const [redirectError, setRedirectError] = useState(null);

  const { mutate: getJobsitesCount, isLoading: isLoadingJobsites } =
    useMutation(async () => {
      const res = await axios.get(`${BACKEND_URL}/v1/jobsites/getMyJobsites`, {
        headers: authHeaders,
      });
      return res.data.totalResults;
    });
  const { mutate, error, isError, isLoading, isSuccess } = useMutation(
    ([store, values]) => login(store, values),
    {
      onSuccess: (user) => {
        const searchParams = new URLSearchParams(window.location.search);
        if (searchParams.get("redirect")) {
          router.push(searchParams.get("redirect"));
          noCustomRedirect.current = true;
        }
        if (user.role === "admin") {
          router.push(ROUTES.requests);
          noCustomRedirect.current = true;
        }
      },
    }
  );

  useEffect(() => {
    const searchParams = new URLSearchParams(window.location.search);
    const redirectUrlType = searchParams.get("redirectType");

    // If there is a logout query param and its value is 'forced', show a toast message
    if (redirectUrlType === LOGIN_PAGE_REDIRECT_TYPES.forced) {
      setRedirectError(
        "Your account is not active. Contact support for further details."
      );

      setTimeout(() => {
        setRedirectError("");
      }, 2500);
    }
  }, [router]);

  useEffect(() => {
    if (
      authHeaders.Authorization &&
      isSuccess &&
      router.isReady &&
      !noCustomRedirect.current &&
      !isLoadingJobsites
    ) {
      getJobsitesCount(null, {
        onSuccess: (count) =>
          router.push(count > 0 ? ROUTES.requests : ROUTES.welcome),
      });
    }

    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [authHeaders, router, isSuccess]);

  const userStore = useUserStore();

  const formik = useFormik({
    validateOnChange: false,
    initialValues: {
      email: "",
      password: "",
    },
    validationSchema: Yup.object().shape({
      email: Yup.string()
        .email("Invalid email.")
        .required("Email cannot be empty"),
      password: Yup.string()
        .min(8, "8+ characters required")
        .required("Password cannot be empty"),
    }),
    onSubmit: (values) => {
      mutate([userStore, values]);
    },
  });

  return (
    <>
      <Head>
        <title>Log In - One Flow Backflow</title>
      </Head>
      {/* ========== MAIN CONTENT ========== */}
      <main id="content" role="main" className="main">
        <div
          className="position-absolute top-0 end-0 start-0 bg-img-start"
          style={{
            height: "20rem",
            backgroundPosition: "top center",
            backgroundColor: "#f0f0f0",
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
            <div className="card pt-2 mb-5 of-br zi-3">
              <div className="card-body">
                {/* Form */}
                <form id="loginForm" onSubmit={formik.handleSubmit}>
                  <div className="text-center">
                    <div className="mb-5">
                      <h1 className="display-4 fw-normal">Welcome back</h1>
                      <p>
                        {"Don't"} have an account?{" "}
                        <Link className="link fw-normal" href={ROUTES.signup}>
                          Sign up
                        </Link>
                      </p>
                    </div>
                  </div>

                  {/* EMAIL ADDRESS */}
                  <div className="form-floating mb-4 company-name-field">
                    <input
                      type="email"
                      className={clsx(
                        "form-control",
                        formik.errors.email && "is-invalid"
                      )}
                      id="of_loginEmail"
                      placeholder="Email Address"
                      {...formik.getFieldProps("email")}
                    />
                    <label htmlFor="of_loginEmail">Email address</label>
                    <span className="invalid-feedback">
                      {formik.errors.email}
                    </span>
                  </div>
                  {/* PASSWORD */}
                  <div>
                    <div className="input-group input-group-merge">
                      <div className="form-floating">
                        <input
                          type={showPassword ? "text" : "password"}
                          placeholder="Password"
                          name="password"
                          className={clsx(
                            "toggle-password form-control form-control-lg",
                            formik.errors.password && "is-invalid"
                          )}
                          id="signupPassword"
                          aria-label="8+ characters required"
                          {...formik.getFieldProps("password")}
                        />
                        <label htmlFor="signupPassword">Password</label>
                        <a
                          className="password-target input-group-append input-group-text"
                          onClick={() => {
                            setShowPassword((show) => !show);
                          }}
                          href="#"
                        >
                          <i
                            className={`password-show-icon ${
                              showPassword ? "bi-eye" : "bi-eye-slash"
                            }`}
                          />
                        </a>
                      </div>
                    </div>
                    {formik.errors.password && (
                      <div
                        className="invalid-feedback d-block"
                        aria-describedby="signupPassword"
                      >
                        {formik.errors.password}
                      </div>
                    )}
                  </div>
                  <span className="invalid-feedback">
                    {formik.errors.password}
                  </span>
                  <div className="mb-3 mt-4">
                    <Link className="fs-6" href={ROUTES.forgot_password}>
                      <i className="bi bi-question-circle-fill me-1" /> Forgot
                      password?
                    </Link>
                  </div>
                  <div className="d-grid gap-2">
                    <button
                      type="submit"
                      className="btn btn-primary btn-lg fs-4 br-100"
                      disabled={isLoading}
                    >
                      Log in <i className="bi-chevron-right button-icon" />
                    </button>
                  </div>
                  {isError ? (
                    <div
                      className={clsx(
                        "alert alert-light mt-4 of-br mb-0 d-snone text-gray-700 text-center",
                        !isError && "d-none"
                      )}
                      role="alert"
                    >
                      <i className="bi bi-exclamation-circle-fill me-1" />{" "}
                      {error || "Invalid account details. Try again."}
                    </div>
                  ) : (
                    <div
                      className={clsx(
                        "alert alert-light mt-4 of-br mb-0 d-snone text-gray-700 text-center",
                        !redirectError && "d-none"
                      )}
                      role="alert"
                    >
                      <i className="bi bi-exclamation-circle-fill me-1" />{" "}
                      {redirectError}
                    </div>
                  )}
                </form>
                {/* End Form */}
              </div>
            </div>
            {/* End Card */}
            {/* Footer */}
            <div className="position-relative text-center zi-1">
              <a
                href="tel:+17148521213"
                className="consultation-btn mt-4 mb-4 mx-auto d-flex justify-content-center align-items-center"
              >
                <i className="bi bi-telephone-forward-fill fs-1 me-4 text-primary" />
                <div className="d-block text-start">
                  <span>Free Consultation</span>
                  <br />
                  <span>(714) 852-1213</span>
                </div>
              </a>
              <div className="w-85 mx-auto">
                <div className="row justify-content-between">
                  <small className="text-uppercase">
                  © {new Date().getFullYear()} One Flow Backflow, ltd
                  </small>
                </div>
                {/* End Row */}
              </div>
            </div>
            {/* End Footer */}
          </div>
        </div>
        {/* End Content */}
      </main>
      <LoadingScreen show={isLoadingJobsites || isLoading} />
    </>
  );
}
