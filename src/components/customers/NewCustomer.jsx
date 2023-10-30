import { FIELD_REQUIRED_MESSAGE, USER_ACCOUNT_TYPES } from "@/lib/constants";
import useRegisterUser from "@/lib/users/useRegisterUser";
import clsx from "clsx";
import { useFormik } from "formik";
import { useState } from "react";
import ReactInputMask from "react-input-mask";
import { toast } from "react-toastify";
import * as Yup from "yup";

export default function NewCustomer({ refetch }) {
  const accountTypes = [
    { label: "Home Owner/Tenant", value: "homeOwnerOrTenant" },
    { label: "Commercial", value: "commercial" },
  ];

  const { mutate: registerUser, isLoading } = useRegisterUser();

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
      full_name: "",
      role: "",
      payment_terms: "",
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
    }),
    validate: async (values) => {
      const errors = {};

      if (
        values.account_type === accountTypes[1].value &&
        !values.company_name
      ) {
        errors.company_name = FIELD_REQUIRED_MESSAGE;
      }

      if (
        values.account_type === accountTypes[1].value &&
        values.require_net_terms
      ) {
        await Yup.object()
          .shape({
            full_name: Yup.string().required(FIELD_REQUIRED_MESSAGE),
            role: Yup.string().required(FIELD_REQUIRED_MESSAGE),
            payment_terms: Yup.string().required(FIELD_REQUIRED_MESSAGE),
          })
          .validate(values)
          .catch((error) => {
            errors[error.path] = error.message;
          });
      }

      return errors;
    },
    onSubmit: async (values) => {
      if (isLoading) return;

      registerUser(
        {
          accountType: values.account_type,
          firstName: values.first_name,
          lastName: values.last_name,
          companyName: values.company_name,
          isNetPaymentTermRequired: values.require_net_terms,
          phoneNumber: values.phone,
          email: values.email,
          password: values.password,
          netPaymentTerm: {
            fullName: values.full_name,
            roleOrJobTitle: values.role,
            paymentTerms: values.payment_terms,
            phoneNumber: values.phone,
            email: values.email,
          },
          isTermsAndConditionsAccepted: true, // This value doesn't come from the source object
        },
        {
          onSuccess: () => {
            toast.success("Registered new user.");
            document.querySelector("#close-new-customer-modal").click();
            formik.resetForm();
            refetch();
          },
          onError: (error) => {
            toast.error(error.response.data.error);
          },
        }
      );
    },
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
          id="close-new-customer-modal"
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
              updated at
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
                  className={clsx(
                    "form-control",
                    formik.errors.full_name && "is-invalid"
                  )}
                  id="of_reqNetName"
                  placeholder="Full name"
                  {...formik.getFieldProps("full_name")}
                />
                <label htmlFor="of_reqNetName">Full name</label>
                <span className="invalid-feedback">
                  {formik.errors.full_name}
                </span>
              </div>
              {/* Job Title */}
              <div className="form-floating mb-4">
                <input
                  type="text"
                  name="Job title"
                  className={clsx(
                    "form-control",
                    formik.errors.role && "is-invalid"
                  )}
                  id="of_reqNetRole"
                  placeholder="Job title"
                  {...formik.getFieldProps("role")}
                />
                <label htmlFor="of_reqNetRole">Role/Job title</label>
                <span className="invalid-feedback">{formik.errors.role}</span>
              </div>

              {/* PAYMENT TERMS */}
              <div className="form-floating mb-4">
                <select
                  className={clsx(
                    "form-select account-type js-select",
                    formik.errors.payment_terms && "is-invalid"
                  )}
                  id="of_netPeriod"
                  aria-label="Net Period"
                  autoComplete="off"
                  {...formik.getFieldProps("payment_terms")}
                >
                  <option disabled value="">
                    Select term
                  </option>
                  {["NET 20", "NET 30", "NET 45"].map((term) => (
                    <option
                      key={term}
                      value={term.replaceAll(" ", "").toLowerCase()}
                    >
                      {term}
                    </option>
                  ))}
                </select>
                <label htmlFor="of_netPeriod">Payment terms</label>
                <span className="invalid-feedback">
                  {formik.errors.payment_terms}
                </span>
              </div>
            </div>
          )}
          {/* PHONE & EMAIL */}
          <div className="row">
            <div className="col-sm-6">
              <div className="form-floating mb-4">
                <ReactInputMask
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
                </ReactInputMask>
                <label htmlFor="phone">Phone</label>
                <span className="invalid-feedback">{formik.errors.phone}</span>
              </div>
            </div>
            <div className="col-sm-6">
              <div className="form-floating mb-4">
                <input
                  type="text"
                  name="Email"
                  className={clsx(
                    "form-control",
                    formik.errors.email && formik.touched.email && "is-invalid"
                  )}
                  id="of_email"
                  placeholder="Email Address"
                  {...formik.getFieldProps("email")}
                />
                <label htmlFor="of_email">Email address</label>
                <span className="invalid-feedback">{formik.errors.email}</span>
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
            <button
              type="submit"
              className="btn btn-primary btn-lg fs-4 of-br"
              disabled={isLoading}
            >
              Create an account <i className="bi-chevron-right button-icon" />
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
