import resetPassword from "@/lib/auth/resetPassword";
import { FIELD_REQUIRED_MESSAGE, ROUTES } from "@/lib/constants";
import usePromiseHandler from "@/lib/hooks/usePromiseHandler";
import clsx from "clsx";
import { useFormik } from "formik";
import Head from "next/head";
import Link from "next/link";
import { useRouter } from "next/router";
import { useState } from "react";
import * as Yup from "yup";

export default function ResetPassword() {
  const router = useRouter();
  const { success, loading, executePromise } = usePromiseHandler();

  const formik = useFormik({
    initialValues: {
      password: "",
      confirm_password: "",
    },
    validationSchema: Yup.object().shape({
      password: Yup.string()
        .min(8, "8+ characters required")
        .required(FIELD_REQUIRED_MESSAGE),
      confirm_password: Yup.string()
        .oneOf([Yup.ref("password"), null], "Passwords must match")
        .required(FIELD_REQUIRED_MESSAGE),
    }),
    onSubmit: (values) => {
      executePromise(resetPassword(values.password, router.query.token)).then(
        () => {
          setTimeout(() => {
            router.push(ROUTES.login);
          }, 2000);
        }
      );
    },
  });

  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);

  return (
    <>
      <Head>
        <title>Reset Password - One Flow Backflow</title>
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
          <a className="d-flex justify-content-center mb-8" href="#">
            <img
              className="zi-2"
              src="./assets/img/main/of_logo.svg"
              alt="One Flow Logo"
              style={{ width: "14rem" }}
            />
          </a>
          <div className="mx-auto" style={{ maxWidth: "35rem" }}>
            {/* Card */}
            <div className="card pt-2 mb-5 of-br">
              <div className="card-body">
                {/* Form */}
                <form onSubmit={formik.handleSubmit}>
                  <div className="text-center">
                    <div className="mb-5">
                      <h1 className="display-4 fw-normal mb-2">
                        Reset password
                      </h1>
                      <p>Enter your new password below.</p>
                    </div>
                  </div>
                  {/* Form */}
                  {/* PASSWORD & CONFIRM PASSWORD */}
                  <div className="mb-4">
                    {/* PASSWORD */}
                    <div className="mb-4">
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
                              minLength={8}
                              {...formik.getFieldProps("password")}
                            />
                            <label htmlFor="signupPassword">Password</label>
                            <a
                              className="password-target input-group-append input-group-text"
                              onClick={() => {
                                setShowPassword((show) => !show);
                              }}
                              href="javascript:void(0)"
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
                    </div>
                    {/* CONFIRM PASSWORD */}
                    <div className="mb-4">
                      <div>
                        <div
                          className="input-group input-group-merge"
                          data-hs-validation-validate-class
                        >
                          <div className="form-floating">
                            <input
                              type={showConfirmPassword ? "text" : "password"}
                              placeholder="Confirm password"
                              className={clsx(
                                "toggle-password form-control form-control-lg",
                                formik.errors.confirm_password && "is-invalid"
                              )}
                              name="Confirm password"
                              id="signupConfirmPassword"
                              aria-label="8+ characters required"
                              minLength={8}
                              {...formik.getFieldProps("confirm_password")}
                            />
                            <label htmlFor="signupConfirmPassword">
                              Confirm password
                            </label>
                            <a
                              className="password-target input-group-append input-group-text"
                              onClick={() => {
                                setShowConfirmPassword((show) => !show);
                              }}
                              href="javascript:void(0)"
                            >
                              <i
                                className={`password-show-icon ${
                                  showConfirmPassword
                                    ? "bi-eye"
                                    : "bi-eye-slash"
                                }`}
                              />
                            </a>
                          </div>
                        </div>
                        {formik.errors.confirm_password && (
                          <div
                            className="invalid-feedback d-block"
                            aria-describedby="signupPassword"
                          >
                            {formik.errors.confirm_password}
                          </div>
                        )}
                      </div>
                    </div>
                  </div>
                  {/* End Form */}
                  <div className="d-grid gap-2">
                    <button
                      type="submit"
                      className="btn btn-primary btn-lg fs-4 br-100"
                      disabled={loading}
                    >
                      Reset password{" "}
                      <i className="bi-chevron-right button-icon" />
                    </button>
                    {/* CONFIRMATION */}
                    <div
                      className={clsx(
                        "alert alert-soft-success br-100 mb-0 text-center",
                        !success && "d-none"
                      )}
                      role="alert"
                    >
                      <i className="bi bi-check-circle-fill me-1" /> Password
                      reset successful.
                    </div>
                  </div>
                </form>
                <div className="text-center mt-3">
                  <Link className="fw-bold" href={ROUTES.login}>
                    <i className="bi-chevron-left" /> Log in
                  </Link>
                </div>
                {/* End Form */}
              </div>
            </div>
            {/* End Card */}
            {/* Footer */}
            <div className="position-relative text-center zi-1">
              <div className="w-85 mx-auto">
                <div className="row justify-content-between">
                  <small className="text-uppercase">
                    ©2023 One Flow Backflow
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
      {/* ========== END MAIN CONTENT ========== */}
    </>
  );
}
