import Head from "next/head";
import Script from "next/script";
import { useEffect } from "react";

export default function Signup() {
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
            <img
              className="zi-2"
              src="./assets/img/main/of_logo.svg"
              alt="One Flow Logo"
              style={{ width: "14rem" }}
            />
          </a>
          <div className="mx-auto" style={{ maxWidth: "35rem" }}>
            {/* Card */}
            <div className="card pt-2 of-br mb-5 zi-3">
              <div className="card-body">
                {/* Form */}
                <form
                  id="createAccountForm"
                  className="js-validatex needs-validationx"
                  novalidatex
                >
                  <div className="text-center">
                    <div className="mb-5">
                      <h1 className="display-4 fw-normal">Create an account</h1>
                      <p>
                        Already have an account?{" "}
                        <a className="link fw-normal" href="./of-login.html">
                          Log in
                        </a>
                      </p>
                    </div>
                  </div>
                  <div className="form-floating mb-4">
                    <select
                      className="form-select account-type js-select"
                      id="of_accountType"
                      aria-label="Account type"
                      autoComplete="off"
                      of_required
                      data-hs-tom-select-options='{
            "placeholder": "<div><i class=\"bi-person-check me-1\"></i> Select type</div>",
            "hideSearch": true,
            "width": "100%"
          }'
                    >
                      <option selected disabled value>
                        Select type
                      </option>
                      <option value="COMMERCIAL">Commercial</option>
                      <option value="HOME OWNER/TENANT">
                        Home Owner/Tenant
                      </option>
                    </select>
                    <label htmlFor="of_accountType">Account type</label>
                  </div>
                  {/* FULL NAME */}
                  <div className="row">
                    <div className="col-sm-6">
                      <div className="form-floating mb-4">
                        <input
                          type="text"
                          name="First name"
                          className="form-control"
                          id="of_firstName"
                          placeholder="First name"
                          of_required
                        />
                        <label htmlFor="of_firstName">First name</label>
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
                          id="of_lastName"
                          placeholder="Last name"
                          of_required
                        />
                        <label htmlFor="of_lastName">Last name</label>
                        <span className="invalid-feedback">
                          Field required.
                        </span>
                      </div>
                    </div>
                  </div>
                  {/* COMPANY DETAILS */}
                  <div
                    className="company-details-field"
                    style={{ display: "none" }}
                  >
                    <div className="form-floating mb-4">
                      <input
                        type="text"
                        name="Company name"
                        className="form-control"
                        id="of_company"
                        placeholder="Company name"
                        of_required
                      />
                      <label htmlFor="of_company">Company name</label>
                      <span className="invalid-feedback">Field required.</span>
                    </div>
                    {/* Checkbox */}
                    <div className="form-check mb-3">
                      <input
                        type="checkbox"
                        id="requireNet"
                        className="form-check-input"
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
                  {/* PHONE & EMAIL */}
                  <div className="row">
                    <div className="col-sm-6">
                      <div className="form-floating mb-4">
                        <input
                          type="text"
                          name="Phone"
                          className="form-control phone-mask"
                          id="of_phone"
                          placeholder="Phone"
                          of_required
                          data-hs-mask-options='{
                "mask": "(000) 000-0000"
              }'
                        />
                        <label htmlFor="of_phone">Phone</label>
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
                          id="of_email"
                          placeholder="Email Address"
                          of_required
                        />
                        <label htmlFor="of_email">Email address</label>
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
                            type="password"
                            placeholder="Password"
                            className="toggle-password form-control form-control-lg"
                            name="password"
                            id="signupPassword"
                            aria-label="8+ characters of_required"
                            of_required
                            minLength={8}
                            data-hs-toggle-password-options='{
                         "target": [".password-target", ".confirm-password-target"],
                         "defaultClass": "bi-eye-slash",
                         "showClass": "bi-eye",
                         "classChangeTarget": ".password-show-icon"
                       }'
                          />
                          <label htmlFor="signupPassword">Password</label>
                          <a
                            className="password-target input-group-append input-group-text"
                            href="javascript:;"
                          >
                            <i className="password-show-icon bi-eye" />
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
                            type="password"
                            placeholder="Confirm password"
                            className="toggle-password form-control form-control-lg"
                            name="Confirm password"
                            id="signupConfirmPassword"
                            aria-label="8+ characters of_required"
                            of_required
                            minLength={8}
                            data-hs-toggle-password-options='{
                         "target": [".password-target", ".confirm-password-target"],
                         "defaultClass": "bi-eye-slash",
                         "showClass": "bi-eye",
                         "classChangeTarget": ".confirm-password-show-icon"
                       }'
                          />
                          <label htmlFor="signupConfirmPassword">
                            Confirm password
                          </label>
                          <a
                            className="confirm-password-target input-group-append input-group-text"
                            href="javascript:;"
                          >
                            <i className="confirm-password-show-icon bi-eye" />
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
                      of_required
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
                href="#"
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
      <Script id="signup-script">
        (function ()
        {
          (window.onload = function () {
            // INITIALIZATION OF BOOTSTRAP VALIDATION
            HSBsValidation.init(".js-validate", {
              onSubmit: (data) => {
                data.event.preventDefault();
              },
            });

            // INITIALIZATION OF TOGGLE PASSWORD
            // =======================================================
            new HSTogglePassword(".toggle-password");

            // INITIALIZATION OF INPUT MASK
            // =======================================================
            HSCore.components.HSMask.init(".phone-mask");

            // INITIALIZATION OF SELECT
            // =======================================================
            HSCore.components.HSTomSelect.init(".js-select");

            // SHOW/HIDE COMPANY FIELD
            $("#of_accountType").on("change", function () {
              let selectedOption = $("#of_accountType").val();
              let companyDetails = $(".company-details-field");

              if (selectedOption === "COMMERCIAL") {
                $(companyDetails).show();
              } else {
                $(companyDetails).hide();
              }
            });

            // FUNCTION TO REDIRECT
            function redirectToPage(pageURL) {
              window.location.href = pageURL;
            }

            // FORM INSTANCE
            let form = $("#createAccountForm");

            // HANDLE FORM REDIRECTION
            form.on("submit", function (event) {
              event.preventDefault();

              let requireNetCheckbox = document.getElementById("requireNet");

              if (requireNetCheckbox.checked) {
                redirectToPage("./of-net-terms.html");
              } else {
                redirectToPage("./of-account-verification.html");
              }
            });
          })
        }
        )()
      </Script>
    </>
  );
}
