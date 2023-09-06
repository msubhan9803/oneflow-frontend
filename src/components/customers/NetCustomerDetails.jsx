export default function NetCustomerDetails() {
  return (
    <div
      className="offcanvas offcanvas-end customer-details-drawer"
      datas-bs-backdrop="false"
      tabIndex={-1}
      id="reg_customerDetails"
      aria-labelledby="customerDetailsLabel"
    >
      <div className="offcanvas-header">
        <div>
          <h1 id="offcanvasRightLabel" className="fw-normal mb-1">
            Customer details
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
        <div className="row mb-3">
          <div className="col-sm-6 col-6">
            <p className="mb-0">First name</p>
            <p className="fs-3 mb-0 text-dark">Carlos</p>
          </div>
          <div className="col-sm-6 col-6">
            <p className="mb-0">Last name</p>
            <p className="fs-3 mb-0 text-dark">Schinner</p>
          </div>
        </div>
        <div className="row mb-3">
          <div className="col-sm-6 col-6">
            <p className="mb-0">Phone</p>
            <p className="mb-0 text-dark">
              <a className="customer-link text-dark" href="tel:+15186151812">
                (346) 509-6409
              </a>
            </p>
          </div>
          <div className="col-sm-6 col-6">
            <p className="mb-0">Email</p>
            <p className="mb-0 text-dark">
              <a
                className="customer-link text-dark"
                href="mailto:charlieh@gmail.com"
              >
                carlos.s@outlook.com
              </a>
            </p>
          </div>
        </div>
        <div className="row mb-3">
          <div className="col-sm-6 col-6">
            <p className="mb-0">Company name</p>
            <p className="mb-0 text-dark">Schinner &amp; Co, LLC</p>
          </div>
          <div className="col-sm-6 col-6">
            <p className="mb-0">Account type</p>
            <p className="mb-0 text-dark">Commercial</p>
          </div>
        </div>
        <div className="row mb-3">
          <div className="col-sm-6 col-6">
            <p className="mb-1">Plan</p>
            <a href="#">
              <span className="badge bg-soft-secondary py-1 rounded-pill status-badge">
                Free
              </span>
            </a>
          </div>
        </div>
        <div>
          <span className="divider-start text-dark h3 fw-light mb-4 pt-4">
            Scheduled requests
          </span>
          <div className="row mb-3">
            <div className="col-sm-6 col-6">
              <p className="mb-0">Total</p>
              <p className="fs-3 mb-0 text-dark">$765.00</p>
            </div>
          </div>
          <div className="row mb-3">
            <div className="col-12">
              <div>
                <div className="table-responsive">
                  <table className="table table-bordered table-nowrap">
                    <thead>
                      <tr>
                        <th>Request details</th>
                        <th>Amount</th>
                      </tr>
                    </thead>
                    <tbody>
                      <tr>
                        <th>
                          <a
                            href="./of-request-details.html"
                            className="order-no-text"
                          >
                            of#23145678
                          </a>
                          <p className="table-text">
                            825 S Hill St Los Angeles California 90014
                          </p>
                        </th>
                        <td>
                          <p className="table-text text-dark">$345.00</p>
                        </td>
                      </tr>
                      <tr>
                        <th>
                          <a
                            href="./of-request-details.html"
                            className="order-no-text"
                          >
                            of#23145678
                          </a>
                          <p className="table-text">
                            1234 Elm Street, Sacramento, CA 95814
                          </p>
                        </th>
                        <td>
                          <p className="table-text text-dark">$420.00</p>
                        </td>
                      </tr>
                      <tr>
                        <th>
                          <a
                            href="./of-request-details.html"
                            className="order-no-text"
                          >
                            of#23145678
                          </a>
                          <p className="table-text">
                            13579 Cedar Road, San Jose, CA 95110
                          </p>
                        </th>
                        <td>
                          <p className="table-text text-dark">$345.00</p>
                        </td>
                      </tr>
                    </tbody>
                  </table>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
