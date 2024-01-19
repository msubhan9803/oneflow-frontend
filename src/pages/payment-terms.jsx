import Logo from "@/components/shared/Logo";
import signup from "@/lib/auth/signup";
import { FIELD_REQUIRED_MESSAGE, ROUTES } from "@/lib/constants";
import usePromiseHandler from "@/lib/hooks/usePromiseHandler";
import useUserStore from "@/lib/store/useUserStore";
import clsx from "clsx";
import { useFormik } from "formik";
import Head from "next/head";
import Link from "next/link";
import { useRouter } from "next/router";
import ReactInputMask from "react-input-mask";
import * as Yup from "yup";

export default function NetTerms() {
  const router = useRouter();

  const userStore = useUserStore();
  const { loading, executePromise } = usePromiseHandler();

  const formik = useFormik({
    validateOnChange: false,
    initialValues: {
      full_name: "",
      role: "",
      phone: "",
      email_address: "",
      password: "",
      payment_terms: "",
    },
    validationSchema: Yup.object().shape({
      full_name: Yup.string().required(FIELD_REQUIRED_MESSAGE),
      role: Yup.string().required(FIELD_REQUIRED_MESSAGE),
      phone: Yup.string()
        .matches(/\(\d{3}\) \d{3}-\d{4}/, "Phone Number is incorrect.")
        .required(FIELD_REQUIRED_MESSAGE),
      email_address: Yup.string()
        .email("Invalid email.")
        .required(FIELD_REQUIRED_MESSAGE),
      payment_terms: Yup.string().required(FIELD_REQUIRED_MESSAGE),
    }),
    onSubmit: (values) => {
      executePromise(
        signup(userStore, {
          ...userStore.signupData,
          netPaymentTerm: {
            email: values.email_address,
            fullName: values.full_name,
            paymentTerms: values.payment_terms,
            phoneNumber: values.phone,
            roleOrJobTitle: values.role,
          },
        })
      ).then(() => {
        formik.resetForm();
        router.push(ROUTES.account_verfication);
      });
    },
  });

  return (
    <>
      <Head>
        <title>Net 20 Form - One Flow Backflow</title>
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
          <div className="shape shape-bottom">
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
            <div className="card pt-2 mb-5 of-br zi-2">
              <div className="card-body">
                {/* Form */}
                <form id="deferPaymentsForm" onSubmit={formik.handleSubmit}>
                  <div className="text-center">
                    <div className="mb-5">
                      <h1 className="display-4 fw-normal mb-3">
                        Need payment terms?
                      </h1>
                      <p>Submit the application below to get started. </p>
                    </div>
                  </div>
                  {/* Form */}
                  {/* FULL NAME */}
                  <div className="form-floating mb-4">
                    <input
                      type="text"
                      name="Full name"
                      className={clsx(
                        "form-control",
                        formik.errors.full_name &&
                          formik.touched.full_name &&
                          "is-invalid"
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
                        formik.errors.role &&
                          formik.touched.role &&
                          "is-invalid"
                      )}
                      id="of_reqNetRole"
                      placeholder="Job title"
                      {...formik.getFieldProps("role")}
                    />
                    <label htmlFor="of_reqNetRole">Role/Job title</label>
                    <span className="invalid-feedback">
                      {formik.errors.role}
                    </span>
                  </div>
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
                            formik.errors.email_address &&
                              formik.touched.email_address &&
                              "is-invalid"
                          )}
                          id="of_email"
                          placeholder="Email Address"
                          {...formik.getFieldProps("email_address")}
                        />
                        <label htmlFor="of_email">Email address</label>
                        <span className="invalid-feedback">
                          {formik.errors.email_address}
                        </span>
                      </div>
                    </div>
                  </div>
                  {/* PAYMENT TERMS */}
                  <div className="form-floating mb-4">
                    <select
                      className={clsx(
                        "form-select account-type js-select",
                        formik.errors.payment_terms &&
                          formik.touched.payment_terms &&
                          "is-invalid"
                      )}
                      id="of_netPeriod"
                      aria-label="Net Period"
                      autoComplete="off"
                      {...formik.getFieldProps("payment_terms")}
                    >
                      <option selected disabled value="">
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
                  {/* End Form */}
                  <div className="d-grid gap-2">
                    <button
                      type="submit"
                      className="btn btn-primary btn-lg fs-4 br-100"
                      disabled={loading}
                    >
                      Continue <i className="bi-chevron-right button-icon" />
                    </button>
                  </div>
                  <div
                    className="alert alert-light mt-4 of-br mb-0 text-gray-700 px-4 text-center"
                    role="alert"
                  >
                    {`Disclaimer: It can take 3 - 5 days to approve your request.
                    If you're in a hurry, `}
                    <Link
                      href={ROUTES.signup}
                      className="text-decoration-underline"
                    >
                      get started here
                    </Link>
                  </div>
                </form>
                {/* End Form */}
              </div>
            </div>
            {/* End Card */}
            {/* Footer */}
            <div className="position-relative text-center zi-1 pt-2">
              <a
                href="tel:+17148521213"
                className="consultation-btn mb-4 mx-auto d-flex justify-content-center align-items-center"
              >
                <i className="bi bi-telephone-forward-fill fs-1 me-4 text-primary" />
                <div className="d-block text-start">
                  <span>Need more info?</span>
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
      {/* ========== END MAIN CONTENT ========== */}
    </>
  );
}
