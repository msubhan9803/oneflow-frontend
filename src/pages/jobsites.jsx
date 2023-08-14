import DashboardLayout from "@/components/layout/dashboard";
import { ROUTES } from "@/lib/constants";
import Link from "next/link";

export default function Jobsites() {
  return (
    <DashboardLayout title="Jobsites - One Flow">
      <div className="content container">
        <div className="row justify-content-center pt-3">
          <div className="col-12 col-lg-11">
            {/* HEADER */}
            <div className="d-flex mb-5 align-items-center justify-content-between">
              <div>
                <h1 className="display-3 me-2 fw-normal">Jobsites</h1>
              </div>
              <div>
                <div className="d-flex align-items-center">
                  <Link
                    href={ROUTES.add_jobsite}
                    className="btn btn-sm btn-soft-primary br-100 fs-4 me-2 d-none d-sm-block"
                  >
                    <i className="bi bi-plus-circle-fill me-2" />
                    Add a jobsite
                  </Link>
                  <a
                    href="#"
                    className="btn btn-outline-primary btn-icon btn-sm d-sm-none rounded-pill d-flex me-2"
                  >
                    <i className="bi bi-plus-lg" />
                  </a>
                  <Link
                    href={ROUTES.upgrade_plan}
                    className="btn btn-primary btn-sm br-100"
                    data-bs-toggle="tooltip"
                    data-bs-placement="bottom"
                    title="Get more jobsites"
                  >
                    <i className="bi bi-stars" /> Upgrade plan
                  </Link>
                </div>
              </div>
            </div>
            {/* ACTIVE TABLE */}
            <div className="card mb-7">
              {/* Header */}
              <div className="card-header">
                <div className="justify-content-between align-items-center d-flex gap-2">
                  <div className="col-sm-4 col-6">
                    <input
                      id="searchInput"
                      type="text"
                      className="form-control"
                      placeholder="Search..."
                      aria-label="Search users"
                    />
                  </div>
                  <div className="d-flex col-sm-2 col-6 justify-content-end">
                    <a
                      href="#"
                      id="resetBtnTable"
                      className="btn btn-icon btn-soft-danger br-100 me-3"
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
                  <table className="js-table table table-borderless table-thead-bordered table-nowrap table-align-middle card-table">
                    <thead className="thead-light">
                      <tr>
                        <th data-sort="text" data-sort-state={0}>
                          Jobsite name{" "}
                          <i className="bi bi-chevron-expand bi-rotate" />
                        </th>
                        <th data-sort="text" data-sort-state={0}>
                          Street address{" "}
                          <i className="bi bi-chevron-expand bi-rotate" />
                        </th>
                        <th data-sort="text" data-sort-state={0}>
                          Billing Address{" "}
                          <i className="bi bi-chevron-expand bi-rotate" />
                        </th>
                        <th data-sort="text" data-sort-state={0}>
                          County{" "}
                          <i className="bi bi-chevron-expand bi-rotate" />
                        </th>
                        <th data-sort="text" data-sort-state={0}>
                          Status{" "}
                          <i className="bi bi-chevron-expand bi-rotate" />
                        </th>
                      </tr>
                    </thead>
                    <tbody>
                      <tr>
                        <td className="d-flex flex-column">
                          <a
                            href={ROUTES.jobsite + "/" + "test"}
                            className="fs-4 mb-0 text-dark"
                          >
                            24 Carrots Catering &amp; Events
                          </a>
                          <span className="text-small text-uppercase">
                            last test: Aug 5, 2023
                          </span>
                          <span className="text-small text-uppercase">
                            Auto-test: Active
                          </span>
                        </td>
                        <td>
                          <p className="table-text">
                            150 Baker St. E. Costa Mesa, CA 92626
                          </p>
                        </td>
                        <td>
                          <p className="table-text">
                            150 Baker St. E. Costa Mesa, CA 92626
                          </p>
                        </td>
                        <td>Orange</td>
                        <td>
                          <span
                            className="badge bg-soft-primary text-primary fw-normal text-uppercase of-br"
                            style={{ width: "4rem" }}
                          >
                            IN USE
                          </span>
                        </td>
                      </tr>
                      <tr>
                        <td className="d-flex flex-column">
                          <a
                            href={ROUTES.jobsite + "/" + "test"}
                            className="fs-4 mb-0 text-dark"
                          >
                            City Hall
                          </a>
                          <span className="text-small text-uppercase">
                            last test: N/A
                          </span>
                          <span className="text-small text-uppercase">
                            Auto-test: off
                          </span>
                        </td>
                        <td>
                          <p className="table-text">
                            1234 Main St Sacramento CA, 95814
                          </p>
                        </td>
                        <td>
                          <p className="table-text">
                            2312 Warner St Sacramento CA, 95814
                          </p>
                        </td>
                        <td>Los Angeles</td>
                        <td>
                          <a
                            href="./of-edit-jobsite.html"
                            className="fs-6 text-uppercase me-1 text-gray-700"
                          >
                            Edit
                          </a>
                          <a
                            href="#"
                            className="fs-6 text-uppercase text-dark"
                            data-bs-toggle="modal"
                            data-bs-target="#of_deleteJobsiteModal"
                          >
                            <i className="bi bi-x-circle-fill" />
                          </a>
                        </td>
                      </tr>
                      <tr>
                        <td className="d-flex flex-column">
                          <a
                            href={ROUTES.jobsite + "/" + "test"}
                            className="fs-4 mb-0 text-dark"
                          >
                            Ronald Autoparts
                          </a>
                          <span className="text-small text-uppercase">
                            last test: N/A
                          </span>
                          <span className="text-small text-uppercase">
                            Auto-test: Active
                          </span>
                        </td>
                        <td>
                          <p className="table-text">
                            2468 Pine Ln Fresno, CA 93702
                          </p>
                        </td>
                        <td>
                          <p className="table-text">
                            2468 Pine Ln Fresno, CA 93702
                          </p>
                        </td>
                        <td>San Diego</td>
                        <td>
                          <a
                            href="./of-edit-jobsite.html"
                            className="fs-6 text-uppercase me-1 text-gray-700"
                          >
                            Edit
                          </a>
                          <a
                            href="#"
                            className="fs-6 text-uppercase text-dark"
                            data-bs-toggle="modal"
                            data-bs-target="#of_deleteJobsiteModal"
                          >
                            <i className="bi bi-x-circle-fill" />
                          </a>
                        </td>
                      </tr>
                      <tr>
                        <td className="d-flex flex-column">
                          <a
                            href={ROUTES.jobsite + "/" + "test"}
                            className="fs-4 mb-0 text-dark"
                          >
                            Veggie Guys
                          </a>
                          <span className="text-small text-uppercase">
                            last test: N/A
                          </span>
                          <span className="text-small text-uppercase">
                            Auto-test: Off
                          </span>
                        </td>
                        <td>
                          <p className="table-text">
                            2468 Pine Ln Fresno, CA 93702
                          </p>
                        </td>
                        <td>
                          <p className="table-text">
                            2468 Pine Ln Fresno, CA 93702
                          </p>
                        </td>
                        <td>San Bernardino</td>
                        <td>
                          <a
                            href="./of-edit-jobsite.html"
                            className="fs-6 text-uppercase me-1 text-gray-700"
                          >
                            Edit
                          </a>
                          <a
                            href="#"
                            className="fs-6 text-uppercase text-dark"
                            data-bs-toggle="modal"
                            data-bs-target="#of_deleteJobsiteModal"
                          >
                            <i className="bi bi-x-circle-fill" />
                          </a>
                        </td>
                      </tr>
                      <tr>
                        <td className="d-flex flex-column">
                          <a
                            href={ROUTES.jobsite + "/" + "test"}
                            className="fs-4 mb-0 text-dark"
                          >
                            Tasty Donuts
                          </a>
                          <span className="text-small text-uppercase">
                            last test: N/A
                          </span>
                          <span className="text-small text-uppercase">
                            Auto-test: Off
                          </span>
                        </td>
                        <td>
                          <p className="table-text">
                            2468 Pine Ln Fresno, CA 93702
                          </p>
                        </td>
                        <td>
                          <p className="table-text">
                            2468 Pine Ln Fresno, CA 93702
                          </p>
                        </td>
                        <td>Riverside</td>
                        <td>
                          <a
                            href="./of-edit-jobsite.html"
                            className="fs-6 text-uppercase me-1 text-gray-700"
                          >
                            Edit
                          </a>
                          <a
                            href="#"
                            className="fs-6 text-uppercase text-dark"
                            data-bs-toggle="modal"
                            data-bs-target="#of_deleteJobsiteModal"
                          >
                            <i className="bi bi-x-circle-fill" />
                          </a>
                        </td>
                      </tr>
                      <tr>
                        <td className="d-flex flex-column">
                          <a
                            href={ROUTES.jobsite + "/" + "test"}
                            className="fs-4 mb-0 text-dark"
                          >
                            Tasty Donuts
                          </a>
                          <span className="text-small text-uppercase">
                            last test: N/A
                          </span>
                          <span className="text-small text-uppercase">
                            Auto-test: Active
                          </span>
                        </td>
                        <td>
                          <p className="table-text">
                            2468 Pine Ln Fresno, CA 93702
                          </p>
                        </td>
                        <td>
                          <p className="table-text">
                            2468 Pine Ln Fresno, CA 93702
                          </p>
                        </td>
                        <td>Riverside</td>
                        <td>
                          <a
                            href="./of-edit-jobsite.html"
                            className="fs-6 text-uppercase me-1 text-gray-700"
                          >
                            Edit
                          </a>
                          <a
                            href="#"
                            className="fs-6 text-uppercase text-dark"
                            data-bs-toggle="modal"
                            data-bs-target="#of_deleteJobsiteModal"
                          >
                            <i className="bi bi-x-circle-fill" />
                          </a>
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
                  id="noResultsMsg"
                  className="text-center"
                  style={{ display: "none" }}
                >
                  No results found
                </p>
                <div className="d-flex align-items-center justify-content-between pb-3">
                  <span>7 jobsites</span>
                  <nav id="paginationNav" aria-label="Page navigation">
                    <ul className="pagination justify-content-end"></ul>
                  </nav>
                </div>
                {/* End Pagination */}
              </div>
              {/* End Footer */}
            </div>
          </div>
        </div>
        {/* End Row */}
      </div>
      <div>
        {/* DELETE MODAL */}
        <div
          id="of_deleteJobsiteModal"
          className="modal fade mx-auto"
          data-bs-backdrop="static"
          tabIndex={-1}
          role="dialog"
          aria-labelledby="of_deleteJobsiteModal"
          aria-hidden="true"
        >
          <div
            className="modal-dialog modal-dialog-centered modal-sm mx-auto"
            role="document"
            style={{ width: "20rem" }}
          >
            <div className="modal-content text-center">
              <div
                className="position-absolute"
                style={{ right: "1.5rem", top: "1.5rem" }}
              >
                <button
                  type="button"
                  className="btn-close"
                  data-bs-dismiss="modal"
                  aria-label="Close"
                />
              </div>
              <div className="pt-4">
                <h2
                  className="fs-1 fw-normal text-center"
                  id="exampleModalCenterTitle"
                >
                  Delete jobsite?
                </h2>
              </div>
              <div className="modal-body">
                <img
                  src="./assets/img/icons/alert.svg"
                  className="mb-4 w-25"
                  alt="alert"
                />
                <p className="fw-normal">
                  {`Are you sure you want to delete this jobsite? This action
                  can't be undone.`}
                </p>
              </div>
              <div className="modal-footer justify-content-center p-3">
                <button
                  type="button"
                  className="btn btn-light btn-sm of-br"
                  data-bs-dismiss="modal"
                >
                  No, cancel
                </button>
                <button type="button" className="btn btn-primary btn-sm of-br">
                  Yes, delete
                </button>
              </div>
            </div>
          </div>
        </div>
        {/* End Modal */}
        {/* OFFCANVAS: FILTER BAR */}
        <div
          className="offcanvas offcanvas-end"
          datas-bs-backdrop="false"
          tabIndex={-1}
          id="offcanvasRight"
          aria-labelledby="offcanvasRightLabel"
        >
          <div className="offcanvas-header">
            <h1 id="offcanvasRightLabel" className="fw-normal">
              Filters
            </h1>
            <button
              type="button"
              className="btn-close"
              data-bs-dismiss="offcanvas"
              aria-label="Close"
            />
          </div>
          <div className="offcanvas-body">
            {/*  AUTO-TEST FILTER */}
            <div className="mb-3">
              <label htmlFor="autotestFilter" className="form-label">
                Auto-test Status
              </label>
              <select id="autotestFilter" className="form-select">
                <option value>All</option>
                <option value="Active">Active</option>
                <option value="Off">Off</option>
              </select>
            </div>
            {/*  COUNTY FILTER */}
            <div className="mb-3">
              <label htmlFor="countyFilter" className="form-label">
                County
              </label>
              <select id="countyFilter" className="form-select">
                <option value>All</option>
                <option value="Los Angeles">Los Angeles</option>
                <option value="Orange">Orange</option>
                <option value="Riverside">Riverside</option>
                <option value="San Bernardino">San Bernardino</option>
                <option value="San Diego">San Diego</option>
              </select>
            </div>
            {/*  STATUS FILTER */}
            <div className="mb-3">
              <label htmlFor="statusFilter" className="form-label">
                Status
              </label>
              <select id="statusFilter" className="form-select">
                <option value>All</option>
                <option value="in use">In Use</option>
              </select>
            </div>
            <div>
              <a
                href="#"
                id="resetFiltersBtn"
                className="btn btn-soft-primary br-100"
              >
                <i className="bi bi-x-circle-fill me-2" />
                Reset filters
              </a>
            </div>
          </div>
        </div>
      </div>
    </DashboardLayout>
  );
}
