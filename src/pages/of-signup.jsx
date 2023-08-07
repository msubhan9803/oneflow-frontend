import Layout from "@/components/layout";

export default function Signup() {
  return (
    <Layout>
      <main id="content" role="main" classname="main">
        <div
          classname="position-absolute top-0 end-0 start-0 bg-img-start"
          style={{
            height: "20rem",
            backgroundPosition: "top center",
            backgroundColor: "#f0f0f0",
          }}
        >
          <div classname="shape shape-bottom zi-1">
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
        <div classname="container py-5 py-sm-7 zi-3">
          <a classname="d-flex justify-content-center mb-8 d-block" href="#">
            <img
              classname="zi-2"
              src="./assets/img/main/of_logo.svg"
              alt="One Flow Logo"
              style={{ width: "14rem" }}
            />
          </a>
          <div classname="mx-auto" style={{ maxWidth: "35rem" }}>
            <div classname="card pt-2 of-br mb-5 zi-3">
              <div classname="card-body">
                <form
                  id="createAccountForm"
                  classname="js-validatex needs-validationx"
                  novalidatex
                >
                  <div classname="text-center">
                    <div classname="mb-5">
                      <h1 classname="display-4 fw-normal">Create an account</h1>
                      <p>
                        Already have an account?{" "}
                        <a classname="link fw-normal" href="./of-login.html">
                          Log in
                        </a>
                      </p>
                    </div>
                  </div>
                  <div classname="form-floating mb-4">
                    <select
                      classname="form-select account-type js-select"
                      id="of_accountType"
                      aria-label="Account type"
                      autoComplete="off"
                      of_required
                      data-hs-tom-select-options='{
            "placeholder": "<div><i className=\"bi-person-check me-1\"></i> Select type</div>",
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
                    <label htmlfor="of_accountType">Account type</label>
                  </div>
                  <div classname="row">
                    <div classname="col-sm-6">
                      <div classname="form-floating mb-4">
                        <input
                          type="text"
                          name="First name"
                          classname="form-control"
                          id="of_firstName"
                          placeholder="First name"
                          of_required
                        />
                        <label htmlfor="of_firstName">First name</label>
                        <span classname="invalid-feedback">
                          Field required.
                        </span>
                      </div>
                    </div>
                    <div classname="col-sm-6">
                      <div classname="form-floating mb-4">
                        <input
                          type="text"
                          name="Last name"
                          classname="form-control"
                          id="of_lastName"
                          placeholder="Last name"
                          of_required
                        />
                        <label htmlfor="of_lastName">Last name</label>
                        <span classname="invalid-feedback">
                          Field required.
                        </span>
                      </div>
                    </div>
                  </div>
                  <div
                    classname="company-details-field"
                    style={{ display: "none" }}
                  >
                    <div classname="form-floating mb-4">
                      <input
                        type="text"
                        name="Company name"
                        classname="form-control"
                        id="of_company"
                        placeholder="Company name"
                        of_required
                      />
                      <label htmlfor="of_company">Company name</label>
                      <span classname="invalid-feedback">Field required.</span>
                    </div>
                    <div classname="form-check mb-3">
                      <input
                        type="checkbox"
                        id="requireNet"
                        classname="form-check-input"
                      />
                      <label classname="form-check-label" htmlfor="requireNet">
                        I require NET 20 | 30 | 45 terms
                      </label>
                      <i
                        classname="bi bi-question-circle-fill"
                        data-bs-toggle="tooltip"
                        data-bs-html="true"
                        title="Fill out a short form. We won't run your credit"
                        data-bs-placement="bottom"
                      />
                    </div>
                  </div>
                  <div classname="row">
                    <div classname="col-sm-6">
                      <div classname="form-floating mb-4">
                        <input
                          type="text"
                          name="Phone"
                          classname="form-control phone-mask"
                          id="of_phone"
                          placeholder="Phone"
                          of_required
                          data-hs-mask-options='{
                "mask": "(000) 000-0000"
              }'
                        />
                        <label htmlfor="of_phone">Phone</label>
                        <span classname="invalid-feedback">
                          Field required.
                        </span>
                      </div>
                    </div>
                    <div classname="col-sm-6">
                      <div classname="form-floating mb-4">
                        <input
                          type="text"
                          name="Email"
                          classname="form-control"
                          id="of_email"
                          placeholder="Email Address"
                          of_required
                        />
                        <label htmlfor="of_email">Email address</label>
                        <span classname="invalid-feedback">
                          Field required.
                        </span>
                      </div>
                    </div>
                  </div>
                  <span classname="divider-center text-gray-700 mb-4">
                    Set a password
                  </span>
                  <div classname="row mb-4">
                    <div classname="col-sm-6 mb-4 mb-sm-0">
                      <div
                        classname="input-group input-group-merge"
                        data-hs-validation-validate-class
                      >
                        <div classname="form-floating">
                          <input
                            type="password"
                            placeholder="Password"
                            classname="toggle-password form-control form-control-lg"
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
                          <label htmlfor="signupPassword">Password</label>
                          <a
                            classname="password-target input-group-append input-group-text"
                            href="javascript:;"
                          >
                            <i classname="password-show-icon bi-eye" />
                          </a>
                        </div>
                      </div>
                    </div>
                    <div classname="col-sm-6">
                      <div
                        classname="input-group input-group-merge"
                        data-hs-validation-validate-class
                      >
                        <div classname="form-floating">
                          <input
                            type="password"
                            placeholder="Confirm password"
                            classname="toggle-password form-control form-control-lg"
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
                          <label htmlfor="signupConfirmPassword">
                            Confirm password
                          </label>
                          <a
                            classname="confirm-password-target input-group-append input-group-text"
                            href="javascript:;"
                          >
                            <i classname="confirm-password-show-icon bi-eye" />
                          </a>
                        </div>
                      </div>
                    </div>
                  </div>
                  <div classname="form-check mb-4">
                    <input
                      classname="form-check-input"
                      type="checkbox"
                      defaultValue
                      id="termsCheckbox"
                      of_required
                    />
                    <label classname="form-check-label" htmlfor="termsCheckbox">
                      I accept the <a href="#">Terms and Conditions</a>
                    </label>
                    <span classname="invalid-feedback">
                      Please accept our Terms and Conditions.
                    </span>
                  </div>
                  <div classname="d-grid gap-2">
                    <button
                      type="submit"
                      classname="btn btn-primary btn-lg fs-4 br-100"
                    >
                      Create an account{" "}
                      <i classname="bi-chevron-right button-icon" />
                    </button>
                  </div>
                </form>
              </div>
            </div>
            <div classname="position-relative text-center zi-1">
              <a
                href="#"
                classname="consultation-btn mt-4 mb-4 mx-auto d-flex justify-content-center align-items-center"
              >
                <i classname="bi bi-telephone-forward-fill fs-1 me-4 text-primary" />
                <div classname="d-block text-start">
                  <span>Free Consultation</span>
                  <br />
                  <span>(714) 852-1213</span>
                </div>
              </a>
              <div classname="w-85 mx-auto">
                <div classname="row justify-content-between">
                  <small classname="text-uppercase">
                    ©2023 One Flow Backflow
                  </small>
                </div>
              </div>
            </div>
          </div>
        </div>
      </main>
    </Layout>
  );
}
