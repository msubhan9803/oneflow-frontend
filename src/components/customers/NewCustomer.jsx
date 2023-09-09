import { FIELD_REQUIRED_MESSAGE, USER_ACCOUNT_TYPES } from "@/lib/constants";
import clsx from "clsx";
import { useFormik } from "formik";
import { useState } from "react";
import * as Yup from "yup";

export default function NewCustomer() {
  const accountTypes = [
    { label: "Home Owner/Tenant", value: "homeOwnerOrTenant" },
    { label: "Commercial", value: "commercial" },
  ];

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
    onSubmit: async (values) => {},
  });

  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);

  const isCommercial = formik.values.account_type === accountTypes[1].value;

  return (
    <div
      className="offcanvas offcanvas-end add-customer-drawer"
      datas-bs-backdrop="false"
      tabinsdex={-1}
      id="newCustomer"
      aria-labelledby="newCustomer"
      aria-hidden="true"
    >
      <div className="offcanvas-header">
        <div>
          <h1 id="offcanvasRightLabel" className="fw-normal mb-1">
            New customer
          </h1>
        </div>
        <button
          type="button"
          className="btn-close"
          data-bs-dismiss="offcanvas"
          aria-label="Close"
        />
      </div>
      <div className="offcanvas-body">
        <form id="newCustomerForm" onSubmit={formik.handleSubmit}>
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
                <label className="form-check-label" htmlFor="requireNet">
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
          {/* NET DETAILS */}
          {formik.values.require_net_terms && isCommercial && (
            <div className="net-details-field">
              {/* FULL NAME */}
              <div className="form-floating mb-4">
                <input
                  type="text"
                  name="Full name"
                  className="form-control"
                  id="anc_reqNetName"
                  placeholder="Full name"
                />
                <label htmlFor="anc_reqNetName">Full name</label>
                <span className="invalid-feedback">Name required</span>
              </div>
              {/* Job Title */}
              <div className="form-floating mb-4">
                <input
                  type="text"
                  name="Job title"
                  className="form-control"
                  id="anc_reqNetRole"
                  placeholder="Job title"
                />
                <label htmlFor="anc_reqNetRole">Role/Job title</label>
                <span className="invalid-feedback">
                  Role/Job title required
                </span>
              </div>
              {/* PAYMENT TERMS */}
              <div className="form-floating mb-4">
                <select
                  className="form-select account-type js-select"
                  id="anc_netPeriod"
                  aria-label="Net Period"
                  autoComplete="off"
                >
                  <option disabled value="">
                    Select term
                  </option>
                  <option value="NET-20">NET 20</option>
                  <option value="NET-30">NET 30</option>
                  <option value="NET-45">NET 45</option>
                </select>
                <label htmlFor="anc_netPeriod">Payment terms</label>
              </div>
            </div>
          )}
          {/* PHONE & TEL */}
          <div className="row">
            <div className="col-sm-6">
              <div className="form-floating mb-4">
                <input
                  type="text"
                  name="Phone"
                  className="form-control js-input-mask"
                  id="anc_phone"
                  placeholder="Phone"
                  data-hs-mask-options='{
  "mask": "(000) 000-0000"
}'
                />
                <label htmlFor="anc_phone">Phone</label>
                <span className="invalid-feedback">Field required.</span>
              </div>
            </div>
            <div className="col-sm-6">
              <div className="form-floating mb-4">
                <input
                  type="text"
                  name="Email"
                  className="form-control"
                  id="anc_email"
                  placeholder="Email Address"
                />

                <label htmlFor="anc_email">Email address</label>
                <span className="invalid-feedback">Field required.</span>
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
                          showConfirmPassword ? "bi-eye" : "bi-eye-slash"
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
          <div className="d-grid gap-2">
            <button type="submit" className="btn btn-primary btn-lg fs-4 of-br">
              Create an account <i className="bi-chevron-right button-icon" />
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
