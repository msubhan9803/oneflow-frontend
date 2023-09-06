export default function NewCustomer() {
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
        <form
          id="newCustomerForm"
          className="js-validate needs-validation"
          noValidate
        >
          <div className="form-floating mb-4">
            <select
              className="form-select account-type"
              id="anc_accountType"
              aria-label="Account type"
            >
              <option selected disabled value>
                Select type
              </option>
              <option value="COMMERCIAL">Commercial</option>
              <option value="HOME OWNER/TENANT">Home Owner/Tenant</option>
            </select>
            <label htmlFor="anc_accountType">Account type</label>
          </div>
          {/* FULL NAME */}
          <div className="row">
            <div className="col-sm-6">
              <div className="form-floating mb-4">
                <input
                  type="text"
                  name="First name"
                  className="form-control"
                  id="anc_firstName"
                  placeholder="First name"
                />
                <label htmlFor="anc_firstName">First name</label>
                <span className="invalid-feedback">Field required.</span>
              </div>
            </div>
            <div className="col-sm-6">
              <div className="form-floating mb-4">
                <input
                  type="text"
                  name="Last name"
                  className="form-control"
                  id="anc_lastName"
                  placeholder="Last name"
                />
                <label htmlFor="anc_lastName">Last name</label>
                <span className="invalid-feedback">Field required.</span>
              </div>
            </div>
          </div>
          {/* COMPANY DETAILS */}
          <div className="company-details-field" style={{ display: "none" }}>
            <div className="form-floating mb-4">
              <input
                type="text"
                name="Company name"
                className="form-control"
                id="anc_company"
                placeholder="Company name"
              />
              <label htmlFor="anc_company">Company name</label>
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
              <i className="bi bi-question-circle-fill" />
            </div>
            {/* End Checkbox */}
          </div>
          {/* NET DETAILS */}
          <div className="net-details-field" style={{ display: "none" }}>
            {/* FULL NAME */}
            <div className="form-floating mb-4">
              <input
                defaultValue
                type="text"
                name="Full name"
                className="form-control"
                id="anc_reqNetName"
                placeholder="Full name"
                required
              />
              <label htmlFor="anc_reqNetName">Full name</label>
              <span className="invalid-feedback">Name required</span>
            </div>
            {/* Job Title */}
            <div className="form-floating mb-4">
              <input
                defaultValue
                type="text"
                name="Job title"
                className="form-control"
                id="anc_reqNetRole"
                placeholder="Job title"
                required
              />
              <label htmlFor="anc_reqNetRole">Role/Job title</label>
              <span className="invalid-feedback">Role/Job title required</span>
            </div>
            {/* PAYMENT TERMS */}
            <div className="form-floating mb-4">
              <select
                className="form-select account-type js-select"
                id="anc_netPeriod"
                aria-label="Net Period"
                autoComplete="off"
              >
                <option selected disabled value>
                  Select term
                </option>
                <option value="NET-20">NET 20</option>
                <option value="NET-30">NET 30</option>
                <option value="NET-45">NET 45</option>
              </select>
              <label htmlFor="anc_netPeriod">Payment terms</label>
            </div>
          </div>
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
                    aria-label="8+ characters "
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
                    <i className="password-show-icon bi-eye-slash" />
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
                    aria-label="8+ characters "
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
                    <i className="confirm-password-show-icon bi-eye-slash" />
                  </a>
                </div>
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
