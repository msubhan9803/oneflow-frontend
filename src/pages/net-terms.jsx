import Head from "next/head";

export default function NetTerms() {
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
            <div className="card pt-2 mb-5 of-br zi-2">
              <div className="card-body">
                {/* Form */}
                <form
                  id="deferPaymentsForm"
                  className="js-validate needs-validation"
                  noValidate
                >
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
                      defaultValue
                      type="text"
                      name="Full name"
                      className="form-control"
                      id="of_reqNetName"
                      placeholder="Full name"
                      required
                    />
                    <label htmlFor="of_reqNetName">Full name</label>
                    <span className="invalid-feedback">Field required</span>
                  </div>
                  {/* Job Title */}
                  <div className="form-floating mb-4">
                    <input
                      defaultValue
                      type="text"
                      name="Job title"
                      className="form-control"
                      id="of_reqNetRole"
                      placeholder="Job title"
                      required
                    />
                    <label htmlFor="of_reqNetRole">Role/Job title</label>
                    <span className="invalid-feedback">Field required</span>
                  </div>
                  {/* PHONE & EMAIL */}
                  <div className="row">
                    <div className="col-sm-6">
                      <div className="form-floating mb-4">
                        <input
                          type="text"
                          name="Phone"
                          className="form-control js-phone"
                          id="of_phone"
                          placeholder="Phone"
                          required
                          data-hs-mask-options='{
                    "mask": "(000) 000-0000"
                  }'
                        />
                        <label htmlFor="of_phone">Phone</label>
                        <span className="invalid-feedback">Field required</span>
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
                          required
                        />
                        <label htmlFor="of_email">Email address</label>
                        <span className="invalid-feedback">Field required</span>
                      </div>
                    </div>
                  </div>
                  {/* PAYMENT TERMS */}
                  <div className="form-floating mb-4">
                    <select
                      className="form-select account-type js-select"
                      id="of_netPeriod"
                      aria-label="Net Period"
                      autoComplete="off"
                      required
                      data-hs-tom-select-options='{
            "placeholder": "<div><i class=\"bi-clock-history me-1\"></i> Select term</div>",
            "hideSearch": true,
            "width": "100%"
          }'
                    >
                      <option selected disabled value>
                        Select term
                      </option>
                      <option value="NET-20">NET 20</option>
                      <option value="NET-30">NET 30</option>
                      <option value="NET-45">NET 45</option>
                    </select>
                    <label htmlFor="of_netPeriod">Payment terms</label>
                  </div>
                  {/* End Form */}
                  <div className="d-grid gap-2">
                    <button
                      type="submit"
                      className="btn btn-primary btn-lg fs-4 br-100"
                    >
                      Continue <i className="bi-chevron-right button-icon" />
                    </button>
                  </div>
                  <div
                    className="alert alert-light mt-4 of-br mb-0 d-nosne text-gray-700 px-4 text-center"
                    role="alert"
                  >
                    {`Disclaimer: It can take 3 - 5 days to approve your request.
                    If you're in a hurry, `}
                    <a
                      href="./of-signup.html"
                      className="text-decoration-underline"
                    >
                      get started here
                    </a>
                  </div>
                </form>
                {/* End Form */}
              </div>
            </div>
            {/* End Card */}
            {/* Footer */}
            <div className="position-relative text-center zi-1 pt-2">
              <a
                href="#"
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
