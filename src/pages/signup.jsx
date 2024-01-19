import Head from "next/head";
import Link from "next/link";
import InputMask from "react-input-mask";
import { BACKEND_URL, FIELD_REQUIRED_MESSAGE, ROUTES } from "@/lib/constants";
import { useFormik } from "formik";
import { useState } from "react";
import { useRouter } from "next/router";
import * as Yup from "yup";
import clsx from "clsx";
import Logo from "@/components/shared/Logo";
import useUserStore from "@/lib/store/useUserStore";
import signup from "@/lib/auth/signup";
import usePromiseHandler from "@/lib/hooks/usePromiseHandler";
import { useMutation } from "react-query";
import axios from "axios";

const accountTypes = [
  { label: "Home Owner/Tenant", value: "homeOwnerOrTenant" },
  { label: "Commercial", value: "commercial" },
];

export default function Signup() {
  const userStore = useUserStore();
  const { loading, error, executePromise } = usePromiseHandler();
  const {
    mutate: checkEmail,
    error: checkError,
    isLoading: isChecking,
  } = useMutation((email) =>
    axios.post(
      `${BACKEND_URL}/v1/users/emailUniqueCheck?email=${encodeURIComponent(
        email
      )}`
    )
  );

  const router = useRouter();

  const formik = useFormik({
    validateOnChange: false,
    initialValues: {
      account_type: "",
      first_name: "",
      last_name: "",
      company_name: "",
      require_net_terms: false,
      phone: "",
      email: "",
      password: "",
      confirm_password: "",
      accept_terms: false,
    },
    validationSchema: Yup.object().shape({
      first_name: Yup.string().required(FIELD_REQUIRED_MESSAGE),
      last_name: Yup.string().required(FIELD_REQUIRED_MESSAGE),
      phone: Yup.string()
        .matches(/\(\d{3}\) \d{3}-\d{4}/, "Phone Number is incorrect.")
        .required(FIELD_REQUIRED_MESSAGE),
      email: Yup.string()
        .email("Invalid email.")
        .required(FIELD_REQUIRED_MESSAGE),
      password: Yup.string()
        .min(8, "8+ characters required")
        .required(FIELD_REQUIRED_MESSAGE),
      confirm_password: Yup.string()
        .oneOf([Yup.ref("password"), null], "Passwords must match")
        .required(FIELD_REQUIRED_MESSAGE),
      accept_terms: Yup.bool()
        .oneOf([true], "Please accept our Terms and Conditions.")
        .required("Please accept our Terms and Conditions."),
    }),
    validate: (values) => {
      const errors = {};

      if (
        values.account_type === accountTypes[1].value &&
        !values.company_name
      ) {
        errors.company_name = FIELD_REQUIRED_MESSAGE;
      }

      return errors;
    },
    onSubmit: async (values) => {
      if (values.require_net_terms) {
        checkEmail(values.email, {
          onSuccess: () => {
            userStore.setSignupData({
              accountType: values.account_type,
              firstName: values.first_name,
              lastName: values.last_name,
              email: values.email,
              phoneNumber: values.phone,
              companyName: values.company_name,
              password: values.password,
              isNetPaymentTermRequired: values.require_net_terms,
              isTermsAndConditionsAccepted: values.accept_terms,
            });

            router.push(ROUTES.net_terms);
          },
        });
        return;
      }

      userStore.setSignupData({
        email: values.email,
        password: values.password,
      });
      executePromise(
        signup(userStore, {
          accountType: values.account_type,
          companyName: values.company_name,
          email: values.email,
          firstName: values.first_name,
          lastName: values.last_name,
          password: values.password,
          phoneNumber: values.phone,
          isTermsAndConditionsAccepted: values.accept_terms,
        })
      ).then(() => {
        formik.resetForm();
        router.push(ROUTES.account_verfication);
      });
    },
  });

  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);

  const isCommercial = formik.values.account_type === accountTypes[1].value;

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
          <Logo />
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
                      <option value="" disabled>
                        Select an option
                      </option>
                      {accountTypes.map(({ label, value }) => (
                        <option key={value} value={value}>
                          {label}
                        </option>
                      ))}
                    </select>
                    <label htmlFor="accountType">Account type</label>
                  </div>
                  {/* FULL NAME */}
                  <div className="row">
                    <div className="col-sm-6">
                      <div className="form-floating mb-4 has-validation">
                        <input
                          type="text"
                          className={clsx(
                            "form-control",
                            formik.errors.first_name &&
                              formik.touched.first_name &&
                              "is-invalid"
                          )}
                          id="firstName"
                          placeholder="First name"
                          {...formik.getFieldProps("first_name")}
                        />
                        <label htmlFor="firstName">First name</label>
                        <span className="invalid-feedback">
                          {formik.errors.first_name}
                        </span>
                      </div>
                    </div>
                    <div className="col-sm-6">
                      <div className="form-floating mb-4">
                        <input
                          type="text"
                          name="Last name"
                          className={clsx(
                            "form-control",
                            formik.errors.last_name &&
                              formik.touched.last_name &&
                              "is-invalid"
                          )}
                          id="lastName"
                          placeholder="Last name"
                          {...formik.getFieldProps("last_name")}
                        />
                        <label htmlFor="lastName">Last name</label>
                        <span className="invalid-feedback">
                          {formik.errors.last_name}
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
                          className={clsx(
                            "form-control",
                            formik.errors.company_name &&
                              formik.touched.company_name &&
                              "is-invalid"
                          )}
                          id="company"
                          placeholder="Company name"
                          {...formik.getFieldProps("company_name")}
                        />
                        <label htmlFor="company">Company name</label>
                        <span className="invalid-feedback">
                          {formik.errors.company_name}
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
                              className={clsx(
                                "form-control phone-mask",
                                formik.errors.phone &&
                                  formik.touched.phone &&
                                  "is-invalid"
                              )}
                              id="phone"
                              placeholder="Phone"
                              {...inputProps}
                            />
                          )}
                        </InputMask>
                        <label htmlFor="phone">Phone</label>
                        <span className="invalid-feedback">
                          {formik.errors.phone}
                        </span>
                      </div>
                    </div>
                    <div className="col-sm-6">
                      <div className="form-floating mb-4">
                        <input
                          type="text"
                          name="Email"
                          className={clsx(
                            "form-control",
                            formik.errors.email &&
                              formik.touched.email &&
                              "is-invalid"
                          )}
                          id="email"
                          placeholder="Email Address"
                          {...formik.getFieldProps("email")}
                        />
                        <label htmlFor="email">Email address</label>
                        <span className="invalid-feedback">
                          {formik.errors.email}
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
                      <div>
                        <div className="input-group input-group-merge">
                          <div className="form-floating">
                            <input
                              type={showPassword ? "text" : "password"}
                              placeholder="Password"
                              name="password"
                              className={clsx(
                                "toggle-password form-control form-control-lg",
                                formik.errors.password &&
                                  formik.touched.password &&
                                  "is-invalid"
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
                        {formik.errors.password && formik.touched.password && (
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
                    <div className="col-sm-6">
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
                                formik.errors.confirm_password &&
                                  formik.touched.confirm_password &&
                                  "is-invalid"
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
                              href="#"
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
                        {formik.errors.confirm_password &&
                          formik.touched.confirm_password && (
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
                  {/* TERMS & CONDITIONS */}
                  <div className="form-check mb-4">
                    <input
                      className={clsx(
                        "form-check-input",
                        formik.errors.accept_terms &&
                          formik.touched.accept_terms &&
                          "is-invalid"
                      )}
                      type="checkbox"
                      id="termsCheckbox"
                      {...formik.getFieldProps({
                        name: "accept_terms",
                        as: "checkbox",
                      })}
                    />
                    <label className="form-check-label" htmlFor="termsCheckbox">
                      I agree and accept the{" "}
                      <Link href={ROUTES.terms_and_conditions}>
                        terms of service
                      </Link>
                    </label>
                    <span className="invalid-feedback">
                      {formik.errors.accept_terms}
                    </span>
                  </div>
                  {/* TERMS & CONDITIONS */}
                  <div className="d-grid gap-2">
                    <button
                      type="submit"
                      className="btn btn-primary btn-lg fs-4 br-100"
                      disabled={loading || isChecking}
                    >
                      Create an account{" "}
                      <i className="bi-chevron-right button-icon" />
                    </button>
                  </div>
                  {(error || checkError?.response?.data?.error) && (
                    <div
                      className="alert alert-light mt-4 of-br mb-0 d-snone text-gray-700 text-center"
                      role="alert"
                    >
                      <i className="bi bi-check2-circle me-2" />
                      <span className="fw-light">
                        {error || checkError.response.data.error}
                      </span>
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
