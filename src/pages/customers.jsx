import CustomerDetails from "@/components/customers/CustomerDetails";
import DeleteCustomer from "@/components/customers/DeleteCustomer";
import FilterBar from "@/components/customers/FilterBar";
import NetCustomerDetails from "@/components/customers/NetCustomerDetails";
import NewCustomer from "@/components/customers/NewCustomer";
import DashboardLayout from "@/components/layout/dashboard";

export default function Customers() {
  return (
    <DashboardLayout title="Customers - One Flow">
      <div className="content container mb-6">
        <div className="row justify-content-center pt-3 d-nones">
          <div className="col-12 col-lg-11">
            {/* HEADER */}
            <div className="d-flex mb-5 align-items-center justify-content-between">
              <div>
                <h1 className="display-3 me-2 fw-normal">Customers</h1>
              </div>
              <div>
                <div className="d-flex align-items-center">
                  <a
                    href="#"
                    className="btn btn-sm btn-soft-primary br-100 fs-4 me-2 d-none d-sm-block"
                    data-bs-toggle="offcanvas"
                    data-bs-target="#newCustomer"
                    aria-controls="newCustomer"
                  >
                    <i className="bi bi-person-plus me-2" />
                    New customer
                  </a>
                  <a
                    href="#"
                    className="btn btn-primary btn-icon btn-sm d-sm-none rounded-pill d-flex me-2"
                    data-bs-toggle="offcanvas"
                    data-bs-target="#newCustomer"
                    aria-controls="newCustomer"
                  >
                    <i className="bi bi-plus-lg" />
                  </a>
                </div>
              </div>
            </div>
            {/* ACTIVE TABLE */}
            <div className="card mb-5">
              {/* Header */}
              <div className="card-header">
                <div className="justify-content-between align-items-center d-flex gap-2">
                  <div className="col-sm-4 col-6">
                    <input
                      id="cus_searchInput"
                      type="text"
                      className="form-control"
                      placeholder="Search..."
                      aria-label="Search users"
                    />
                  </div>
                  <div className="d-flex col-sm-2 col-6 justify-content-end">
                    <a
                      href="#"
                      id="cus_resetBtnTable"
                      className="btn btn-icon btn-soft-danger br-100 me-3 d-none"
                    >
                      <i className="bi bi-x-lg" />
                    </a>
                    <a
                      href="#"
                      className="btn btn-soft-primary btn-icon btn-sm rounded-pill d-flex"
                      data-bs-toggle="offcanvas"
                      data-bs-target="#offcanvasRight"
                      aria-controls="offcanvasRight"
                    >
                      <i className="bi bi-filter fs-1" />
                    </a>
                  </div>
                </div>
              </div>
              {/* End Header */}
              {/* Table: PENDING */}
              <div>
                <div className="table-responsive">
                  <table className="cus_js-table table table-borderless table-thead-bordered table-nowrap table-align-middle card-table">
                    <thead className="thead-light">
                      <tr>
                        <th data-sort="text" data-sort-state={0}>
                          Primary contact{" "}
                          <i className="bi bi-chevron-expand bi-rotate" />
                        </th>
                        <th data-sort="text" data-sort-state={0}>
                          Contact details{" "}
                          <i className="bi bi-chevron-expand bi-rotate" />
                        </th>
                        <th data-sort="text" data-sort-state={0}>
                          Plan <i className="bi bi-chevron-expand bi-rotate" />
                        </th>
                        <th data-sort="text" data-sort-state={0}>
                          Payment method{" "}
                          <i className="bi bi-chevron-expand bi-rotate" />
                        </th>
                        <th data-sort="text" data-sort-state={0}>
                          Account Status{" "}
                          <i className="bi bi-chevron-expand bi-rotate" />
                        </th>
                        <th>Actions</th>
                      </tr>
                    </thead>
                    <tbody>
                      {/* Commercial User */}
                      <tr style={{}}>
                        <td>
                          <div className="d-flex flex-column">
                            <a
                              href="#"
                              className="fs-4 mb-0 text-dark"
                              data-bs-toggle="offcanvas"
                              data-bs-target="#reg_customerDetails"
                              aria-controls="customerDetails"
                            >
                              Jimmy Jenkins
                            </a>
                            <span className="acc-type-text">Commercial</span>
                          </div>
                        </td>
                        <td>
                          <div className="d-flex flex-column">
                            <span>
                              <a
                                className="contact-link"
                                href="tel:+15186151812"
                              >
                                (235) 112-1812
                              </a>
                            </span>
                            <span>
                              <a
                                className="contact-link"
                                href="mailto:charlieh@gmail.com"
                              >
                                jimmy@gmail.com
                              </a>
                            </span>
                          </div>
                        </td>
                        <td>
                          <a href="#">
                            <span className="badge bg-soft-secondary rounded-pill status-badge">
                              FREE
                            </span>
                          </a>
                        </td>
                        <td>
                          <div className="d-flex flex-column">
                            <span className="fs-4 mb-0 text-dark">None</span>
                          </div>
                        </td>
                        <td>
                          <p className="table-text">
                            <i className="bi bi-exclamation-circle" /> Pending
                          </p>
                          <p className="table-text">
                            <a
                              href="#"
                              className="text-secondary fs-6 text-decoration-underline"
                            >
                              Resend
                            </a>
                            ⁃{" "}
                            <a
                              href="#"
                              className="fs-6 text-secondary text-decoration-underline"
                            >
                              Verify
                            </a>
                          </p>
                        </td>
                        <td>
                          <div className="d-flex">
                            <div className="form-check form-switch mb-0">
                              <input
                                type="checkbox"
                                className="form-check-input"
                              />
                            </div>
                            <a
                              href="#"
                              className="fs-6 text-uppercase text-dark"
                              data-bs-toggle="modal"
                              data-bs-target="#anc_deleteCustomerModal"
                            >
                              <i className="bi bi-x-circle-fill" />
                            </a>
                          </div>
                        </td>
                      </tr>
                      {/* Normal User */}
                      <tr style={{}}>
                        <td>
                          <div className="d-flex flex-column">
                            <a
                              href="#"
                              className="fs-4 mb-0 text-dark"
                              data-bs-toggle="offcanvas"
                              data-bs-target="#reg_customerDetails"
                              aria-controls="customerDetails"
                            >
                              Charlie Harrell
                            </a>
                            <span className="acc-type-text">
                              Home owner/tenant
                            </span>
                          </div>
                        </td>
                        <td>
                          <div className="d-flex flex-column">
                            <span>
                              <a
                                className="contact-link"
                                href="tel:+15186151812"
                              >
                                (518) 615-1812
                              </a>
                            </span>
                            <span>
                              <a
                                className="contact-link"
                                href="mailto:charlieh@gmail.com"
                              >
                                charlieh@gmail.com
                              </a>
                            </span>
                          </div>
                        </td>
                        <td>
                          <a href="#">
                            <span className="badge bg-soft-secondary rounded-pill status-badge">
                              PRO
                            </span>
                          </a>
                        </td>
                        <td>
                          <div className="d-flex flex-column">
                            <span className="fs-4 mb-0 text-dark">
                              Mastercard
                            </span>
                            <span className="acc-type-text">
                              Expires: 09/23
                            </span>
                          </div>
                        </td>
                        <td>
                          <p className="table-text">
                            <i className="bi bi-patch-check-fill text-primary" />{" "}
                            Verified
                          </p>
                        </td>
                        <td>
                          <div className=" d-flex">
                            <div className="form-check form-switch mb-0">
                              <input
                                type="checkbox"
                                className="form-check-input"
                                defaultChecked
                              />
                            </div>
                            <a
                              href="#"
                              className="fs-6 text-uppercase text-dark"
                              data-bs-toggle="modal"
                              data-bs-target="#anc_deleteCustomerModal"
                            >
                              <i className="bi bi-x-circle-fill" />
                            </a>
                          </div>
                        </td>
                      </tr>
                      {/* Commercial User - Net */}
                      <tr style={{}}>
                        <td>
                          <div className="d-flex flex-column">
                            <a
                              href="#"
                              className="fs-4 mb-0 text-dark"
                              data-bs-toggle="offcanvas"
                              data-bs-target="#net_customerDetails"
                              aria-controls="customerDetails"
                            >
                              Carlos Schinner
                            </a>
                            <span className="acc-type-text">
                              Commercial - net
                            </span>
                          </div>
                        </td>
                        <td>
                          <div className="d-flex flex-column">
                            <span>
                              <a
                                className="contact-link"
                                href="tel:+15186151812"
                              >
                                (346) 509-6409
                              </a>
                            </span>
                            <span>
                              <a
                                className="contact-link"
                                href="mailto:charlieh@gmail.com"
                              >
                                carlos.s@outlook.com
                              </a>
                            </span>
                          </div>
                        </td>
                        <td>
                          <a href="#">
                            <span className="badge bg-soft-secondary rounded-pill status-badge">
                              PRO PLUS
                            </span>
                          </a>
                        </td>
                        <td>
                          <div className="d-flex flex-column">
                            <span className="fs-4 mb-0 text-dark">Visa</span>
                            <span className="acc-type-text">
                              Expires: 09/23
                            </span>
                          </div>
                        </td>
                        <td>
                          <p className="table-text">
                            <i className="bi bi-patch-check-fill text-primary" />{" "}
                            Verified
                          </p>
                          <p className="table-text">
                            <i className="bi bi-exclamation-circle" /> Net terms
                            required
                          </p>
                        </td>
                        <td>
                          <div className="d-flex">
                            <div className="form-check form-switch mb-0">
                              <input
                                type="checkbox"
                                className="form-check-input"
                                defaultChecked
                              />
                            </div>
                            <a
                              href="#"
                              className="fs-6 text-uppercase text-dark"
                              data-bs-toggle="modal"
                              data-bs-target="#anc_deleteCustomerModal"
                            >
                              <i className="bi bi-x-circle-fill" />
                            </a>
                          </div>
                        </td>
                      </tr>
                      {/* Commercial User - Net */}
                      <tr style={{}}>
                        <td>
                          <div className="d-flex flex-column">
                            <a
                              href="#"
                              className="fs-4 mb-0 text-dark"
                              data-bs-toggle="offcanvas"
                              data-bs-target="#net_customerDetails"
                              aria-controls="customerDetails"
                            >
                              Bill Wosniak
                            </a>
                            <span className="acc-type-text">
                              Commercial - net
                            </span>
                          </div>
                        </td>
                        <td>
                          <div className="d-flex flex-column">
                            <span>
                              <a
                                className="contact-link"
                                href="tel:+15186151812"
                              >
                                (346) 509-6409
                              </a>
                            </span>
                            <span>
                              <a
                                className="contact-link"
                                href="mailto:charlieh@gmail.com"
                              >
                                carlos.s@outlook.com
                              </a>
                            </span>
                          </div>
                        </td>
                        <td>
                          <a href="#">
                            <span className="badge bg-soft-secondary rounded-pill status-badge">
                              PRO PLUS
                            </span>
                          </a>
                        </td>
                        <td>
                          <div className="d-flex flex-column">
                            <span className="fs-4 mb-0 text-dark">Amex</span>
                            <span className="acc-type-text">
                              Expires: 11/28
                            </span>
                          </div>
                        </td>
                        <td>
                          <p className="table-text">
                            <i className="bi bi-patch-check-fill text-primary" />{" "}
                            Verified
                          </p>
                          <p className="table-text">
                            <i className="bi bi-exclamation-circle" /> Net terms
                            required
                          </p>
                        </td>
                        <td>
                          <div className="d-flex">
                            <div className="form-check form-switch mb-0">
                              <input
                                type="checkbox"
                                className="form-check-input"
                                defaultChecked
                              />
                            </div>
                            <a
                              href="#"
                              className="fs-6 text-uppercase text-dark"
                              data-bs-toggle="modal"
                              data-bs-target="#anc_deleteCustomerModal"
                            >
                              <i className="bi bi-x-circle-fill" />
                            </a>
                          </div>
                        </td>
                      </tr>
                    </tbody>
                  </table>
                </div>
              </div>
              {/* End Table */}
              {/* Footer */}
              <div className="card-footer mb-0 pb-0">
                {/* Pagination */}
                <p
                  id="cus_noResultsMsg"
                  className="text-center"
                  style={{ display: "none" }}
                >
                  No results found
                </p>
                <div className="d-flex align-items-center justify-content-between pb-3">
                  <span>202 Customers</span>
                  <nav id="cus_paginationNav" aria-label="Page navigation">
                    <ul className="pagination justify-content-end">
                      <li className="page-item br-100 active">
                        <a className="page-link br-100" href="#">
                          1
                        </a>
                      </li>
                    </ul>
                  </nav>
                </div>
                {/* End Pagination */}
              </div>
              {/* End Footer */}
            </div>
            <div className="d-flex justify-content-md-end justify-content-center">
              {/* Verification email toast */}
              <div
                className="toast align-items-center fade show"
                style={{ boxShadow: "none" }}
                role="alert"
                aria-live="assertive"
                aria-atomic="true"
              >
                <div className="d-flex">
                  <div className="toast-body fw-light">
                    <i className="bi bi-check-circle me-2 text-primary" />
                    Sent verification email.
                  </div>
                  <button
                    type="button"
                    className="btn-close me-2 m-auto"
                    data-bs-dismiss="toast"
                    aria-label="Close"
                  />
                </div>
              </div>
              {/* End Toast */}
              {/* Verified account toast */}
              <div
                className="toast align-items-center fade show"
                style={{ boxShadow: "none" }}
                role="alert"
                aria-live="assertive"
                aria-atomic="true"
              >
                <div className="d-flex">
                  <div className="toast-body fw-light">
                    <i className="bi bi-shield-check me-2 text-primary" />
                    Verified account
                  </div>
                  <button
                    type="button"
                    className="btn-close me-2 m-auto"
                    data-bs-dismiss="toast"
                    aria-label="Close"
                  />
                </div>
              </div>
              {/* Sent verification toast */}
            </div>
          </div>
        </div>
        {/* End Row */}
      </div>

      {/* Modals */}
      <DeleteCustomer />
      <NewCustomer />
      <CustomerDetails />
      <NetCustomerDetails />
      <FilterBar />
    </DashboardLayout>
  );
}

Customers.auth = true;
Customers.adminOnly = true;
