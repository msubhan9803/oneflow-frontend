import Logo from "@/components/shared/Logo";
import forgotPassword from "@/lib/auth/forgotPassword";
import { ROUTES } from "@/lib/constants";
import usePromiseHandler from "@/lib/hooks/usePromiseHandler";
import clsx from "clsx";
import { useFormik } from "formik";
import Head from "next/head";
import Link from "next/link";
import * as Yup from "yup";

export default function ForgotPassword() {
  const { loading, success, error, executePromise } = usePromiseHandler();

  const formik = useFormik({
    initialValues: {
      email: "",
    },
    validationSchema: Yup.object().shape({
      email: Yup.string()
        .email("Please enter a valid email address.")
        .required("Please enter a valid email address."),
    }),
    onSubmit: (values) => {
      executePromise(forgotPassword(values.email));
    },
  });

  return (
    <>
      <Head>
        <title>Forgot Password - One Flow Backflow</title>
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
            <div className="card pt-2 mb-5 of-br">
              <div className="card-body">
                {/* Form */}
                <form onSubmit={formik.handleSubmit}>
                  <div className="text-center">
                    <div className="mb-5">
                      <h1 className="display-4 fw-normal mb-4">
                        Forgot password?
                      </h1>
                      <p>
                        Enter the email address you used to sign up and{" "}
                        {"we'll"} send you instructions to reset your password.
                      </p>
                    </div>
                  </div>
                  {/* Form */}
                  {/* EMAIL ADDRESS */}
                  <div className="form-floating mb-4 company-name-field">
                    <input
                      type="email"
                      className={clsx(
                        "form-control",
                        formik.errors.email && "is-invalid"
                      )}
                      id="of_accountEmail"
                      placeholder="Email Address"
                      {...formik.getFieldProps("email")}
                    />
                    <label htmlFor="of_accountEmail">Email address</label>
                    <span className="invalid-feedback">
                      {formik.errors.email}
                    </span>
                  </div>
                  {/* End Form */}
                  <div className="d-grid gap-2">
                    <button
                      type="submit"
                      className="btn btn-primary btn-lg fs-4 br-100"
                      disabled={loading}
                    >
                      Send <i className="bi-chevron-right button-icon" />
                    </button>
                    {/* INVALID ACCOUND DETAILS MESSAGE */}
                    <div
                      className={clsx(
                        "alert alert-light br-100 mb-0 text-gray-700 text-center",
                        !error && "d-none"
                      )}
                      role="alert"
                    >
                      <i className="bi bi-exclamation-circle-fill me-1" /> An
                      account with that email address does not exist.
                    </div>
                    {/* CONFIRMATION */}
                    <div
                      className={clsx(
                        "alert alert-soft-success br-100 mb-0 text-center",
                        !success && "d-none"
                      )}
                      role="alert"
                    >
                      <i className="bi bi-check-circle-fill me-1" /> Check your
                      email for password reset instructions.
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
    </>
  );
}
