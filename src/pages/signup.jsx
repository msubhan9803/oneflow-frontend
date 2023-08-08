import Head from "next/head";
import logo from "@/assets/img/main/of_logo.svg";
import Image from "next/image";
import Link from "next/link";
import InputMask from "react-input-mask";
import { ROUTES } from "@/lib/constants";
import { useFormik } from "formik";
import { useState } from "react";
import { useRouter } from "next/router";

export default function Signup() {
  const router = useRouter();

  const formik = useFormik({
    validateOnChange: false,
    validateOnBlur: false,
    initialValues: {
      account_type: "Home Owner/Tenant",
      first_name: "",
      last_name: "",
      company_name: "",
      require_net_terms: false,
      phone: "",
      email_address: "",
      password: "",
      confirm_password: "",
      accept_terms: "false",
    },
    onSubmit: (values) => {
      router.push(
        values.require_net_terms ? ROUTES.net_terms : ROUTES.account_verfication
      );
    },
  });

  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);

  const isCommercial = formik.values.account_type === "Commercial";

  return (
    <>
      <Head>
        <title>Sign Up - One Flow Backflow</title>
      </Head>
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
        <div className="container py-5 py-sm-7 zi-3">
          <a className="d-flex justify-content-center mb-8 d-block" href="#">
            <Image
              className="zi-2"
              src={logo}
              alt="One Flow Logo"
              style={{ width: "14rem" }}
            />
          </a>
          <div className="mx-auto" style={{ maxWidth: "35rem" }}>
            {/* Card */}
            <div className="card pt-2 of-br mb-5 zi-3">
              <div className="card-body">
                {/* Form */}
                <form onSubmit={formik.handleSubmit}>
                  <div className="text-center">
                    <div className="mb-5">
                      <h1 className="display-4 fw-normal">Create an account</h1>
                      <p>
                        Already have an account?{" "}
                        <Link className="link fw-normal" href={ROUTES.login}>
                          Log in
                        </Link>
                      </p>
                    </div>
                  </div>
                  <div className="form-floating mb-4">
                    <select
                      className="form-select account-type js-select"
                      id="accountType"
                      aria-label="Account type"
                      {...formik.getFieldProps("account_type")}
                    >
                      {["Commercial", "Home Owner/Tenant"].map((option) => (
                        <option key={option} value={option}>
                          {option}
                        </option>
                      ))}
                    </select>
                    <label htmlFor="accountType">Account type</label>
                  </div>
                  {/* FULL NAME */}
                  <div className="row">
                    <div className="col-sm-6">
                      <div className="form-floating mb-4">
                        <input
                          type="text"
                          className="form-control"
                          id="firstName"
                          placeholder="First name"
                          required
                          {...formik.getFieldProps("first_name")}
                        />
                        <label htmlFor="firstName">First name</label>
                        <span className="invalid-feedback">
                          Field required.
                        </span>
                      </div>
                    </div>
                    <div className="col-sm-6">
                      <div className="form-floating mb-4">
                        <input
                          type="text"
                          name="Last name"
                          className="form-control"
                          id="lastName"
                          placeholder="Last name"
                          required
                          {...formik.getFieldProps("last_name")}
                        />
                        <label htmlFor="lastName">Last name</label>
                        <span className="invalid-feedback">
                          Field required.
                        </span>
                      </div>
                    </div>
                  </div>
                  {/* COMPANY DETAILS */}
                  {isCommercial && (
                    <div className="company-details-field">
                      <div className="form-floating mb-4">
                        <input
                          type="text"
                          name="Company name"
                          className="form-control"
                          id="company"
                          placeholder="Company name"
                          required
                          {...formik.getFieldProps("company_name")}
                        />
                        <label htmlFor="company">Company name</label>
                        <span className="invalid-feedback">
                          Field required.
                        </span>
                      </div>
                      {/* Checkbox */}
                      <div className="form-check mb-3">
                        <input
                          type="checkbox"
                          id="requireNet"
                          className="form-check-input"
                          {...formik.getFieldProps("require_net_terms")}
                        />
                        <label
                          className="form-check-label"
                          htmlFor="requireNet"
                        >
                          I require NET 20 | 30 | 45 terms
                        </label>
                        <i
                          className="bi bi-question-circle-fill"
                          data-bs-toggle="tooltip"
                          data-bs-html="true"
                          title="Fill out a short form. We won't run your credit"
                          data-bs-placement="bottom"
                        />
                      </div>
                      {/* End Checkbox */}
                    </div>
                  )}
                  {/* PHONE & EMAIL */}
                  <div className="row">
                    <div className="col-sm-6">
                      <div className="form-floating mb-4">
                        <InputMask
                          mask={"(999) 999-9999"}
                          maskChar=" "
                          {...formik.getFieldProps("phone")}
                        >
                          {(inputProps) => (
                            <input
                              type="tel"
                              name="Phone"
                              className="form-control phone-mask"
                              id="phone"
                              placeholder="Phone"
                              required
                              {...inputProps}
                            />
                          )}
                        </InputMask>
                        <label htmlFor="phone">Phone</label>
                        <span className="invalid-feedback">
                          Field required.
                        </span>
                      </div>
                    </div>
                    <div className="col-sm-6">
                      <div className="form-floating mb-4">
                        <input
                          type="text"
                          name="Email"
                          className="form-control"
                          id="email"
                          placeholder="Email Address"
                          required
                          {...formik.getFieldProps("email")}
                        />
                        <label htmlFor="email">Email address</label>
                        <span className="invalid-feedback">
                          Field required.
                        </span>
                      </div>
                    </div>
                  </div>
                  <span className="divider-center text-gray-700 mb-4">
                    Set a password
                  </span>
                  {/* PASSWORD & CONFIRM PASSWORD */}
                  <div className="row mb-4">
                    {/* PASSWORD */}
                    <div className="col-sm-6 mb-4 mb-sm-0">
                      <div
                        className="input-group input-group-merge"
                        data-hs-validation-validate-class
                      >
                        <div className="form-floating">
                          <input
                            type={showPassword ? "text" : "password"}
                            placeholder="Password"
                            className="toggle-password form-control form-control-lg"
                            name="password"
                            id="signupPassword"
                            aria-label="8+ characters required"
                            required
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
                    </div>
                    {/* CONFIRM PASSWORD */}
                    <div className="col-sm-6">
                      <div
                        className="input-group input-group-merge"
                        data-hs-validation-validate-class
                      >
                        <div className="form-floating">
                          <input
                            type={showConfirmPassword ? "text" : "password"}
                            placeholder="Confirm password"
                            className="toggle-password form-control form-control-lg"
                            name="Confirm password"
                            id="signupConfirmPassword"
                            aria-label="8+ characters required"
                            required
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
                                showConfirmPassword ? "bi-eye" : "bi-eye-slash"
                              }`}
                            />
                          </a>
                        </div>
                      </div>
                    </div>
                  </div>
                  {/* TERMS & CONDITIONS */}
                  <div className="form-check mb-4">
                    <input
                      className="form-check-input"
                      type="checkbox"
                      defaultValue
                      id="termsCheckbox"
                      required
                      {...formik.getFieldProps("accept_terms")}
                    />
                    <label className="form-check-label" htmlFor="termsCheckbox">
                      I accept the <a href="#">Terms and Conditions</a>
                    </label>
                    <span className="invalid-feedback">
                      Please accept our Terms and Conditions.
                    </span>
                  </div>
                  {/* TERMS & CONDITIONS */}
                  <div className="d-grid gap-2">
                    <button
                      type="submit"
                      className="btn btn-primary btn-lg fs-4 br-100"
                    >
                      Create an account{" "}
                      <i className="bi-chevron-right button-icon" />
                    </button>
                  </div>
                </form>
                {/* End Form */}
              </div>
            </div>
            {/* End Card */}
            {/* Footer */}
            <div className="position-relative text-center zi-1">
              <a
                href="tel:(714) 852-1213"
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
    </>
  );
}
