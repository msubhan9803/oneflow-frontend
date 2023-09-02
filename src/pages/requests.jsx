import DashboardLayout from "@/components/layout/dashboard";
import { ROUTES } from "@/lib/constants";
import clsx from "clsx";
import Link from "next/link";

export default function Reqeusts() {
  return (
    <DashboardLayout title="All requests - One Flow">
      <div className="content container">
        <div className="row justify-content-center pt-3 d-nones">
          <div className="col-12 col-lg-10">
            {/* HEADER */}
            <div className="d-flex mb-5 align-items-center justify-content-between">
              <div>
                <h1 className="display-3 me-2 fw-normal">All requests</h1>
              </div>
              <div>
                <div className="d-flex align-items-center">
                  <Link
                    href={ROUTES.schedule_test}
                    className="btn btn-sm btn-soft-primary of-br fs-4 me-2 d-none d-sm-block"
                  >
                    <i className="bi bi-check-lg me-2" />
                    Schedule test
                  </Link>
                  <a
                    href={ROUTES.schedule_test}
                    className="btn btn-primary btn-icon btn-sm d-sm-none rounded-pill d-flex me-2"
                  >
                    <i className="bi bi-plus-lg" />
                  </a>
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
                  <div className="col-sm-2 col-4">
                    <select id="statusFilter" className="form-select">
                      <option value>Filter</option>
                      <option value="Pending">Pending</option>
                      <option value="Scheduled">Scheduled</option>
                      <option value="Completed">Completed</option>
                    </select>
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
                          Service details{" "}
                          <i className="bi bi-chevron-expand bi-rotate" />
                        </th>
                        <th data-sort="text" data-sort-state={0}>
                          Request date{" "}
                          <i className="bi bi-chevron-expand bi-rotate" />
                        </th>
                        <th data-sort="text" data-sort-state={0}>
                          Request time{" "}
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
                          <span className="fs-4 mb-0 text-dark">
                            8225 S Hill St, Los Angeles, CA 90014
                          </span>
                          <Link
                            href={ROUTES.request + "/test"}
                            className="order-no-text"
                          >
                            of#87659876
                          </Link>
                        </td>
                        <td>Aug 23 2023</td>
                        <td>9:00AM</td>
                        <td>
                          <span className="badge bg-soft-secondary rounded-pill status-badge">
                            Pending
                          </span>
                        </td>
                      </tr>
                      <tr>
                        <td className="d-flex flex-column">
                          <span className="fs-4 mb-0 text-dark">
                            1234 Elm Street, Sacramento, CA 95814
                          </span>
                          <Link
                            href={ROUTES.request + "/test"}
                            className="order-no-text"
                          >
                            of#23145678
                          </Link>
                        </td>
                        <td>Aug 26 2023</td>
                        <td>10:00AM</td>
                        <td>
                          <span className="badge bg-soft-info rounded-pill status-badge">
                            Scheduled
                          </span>
                        </td>
                      </tr>
                      <tr>
                        <td className="d-flex flex-column">
                          <span className="fs-4 mb-0 text-dark">
                            5678 Maple Avenue, Los Angeles, CA 90001
                          </span>
                          <Link
                            href={ROUTES.request + "/test"}
                            className="order-no-text"
                          >
                            of#12459001
                          </Link>
                        </td>
                        <td>Aug 23 2023</td>
                        <td>9:00AM</td>
                        <td>
                          <span className="badge bg-soft-secondary rounded-pill status-badge">
                            Pending
                          </span>
                        </td>
                      </tr>
                      <tr>
                        <td className="d-flex flex-column">
                          <span className="fs-4 mb-0 text-dark">
                            1422 Alpine St, San Jose, CA 95110
                          </span>
                          <Link
                            href={ROUTES.request + "/test"}
                            className="order-no-text"
                          >
                            of#32954001
                          </Link>
                        </td>
                        <td>Aug 17 2023</td>
                        <td>1:00PM</td>
                        <td>
                          <span className="badge bg-soft-primary rounded-pill status-badge">
                            Completed
                          </span>
                        </td>
                      </tr>
                      <tr>
                        <td className="d-flex flex-column">
                          <span className="fs-4 mb-0 text-dark">
                            13579 Cedar Road, San Jose, CA 95110
                          </span>
                          <Link
                            href={ROUTES.request + "/test"}
                            className="order-no-text"
                          >
                            of#12459001
                          </Link>
                        </td>
                        <td>Aug 23 2023</td>
                        <td>12:00PM</td>
                        <td>
                          <span className="badge bg-soft-info rounded-pill status-badge">
                            Scheduled
                          </span>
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
                  className="text-center mt-2"
                  style={{ display: "none" }}
                >
                  No results found
                </p>
                <div className="d-flex justify-content-between ">
                  <span>Total Records: 20</span>
                  <nav id="paginationNav" aria-label="Page navigation">
                    <ul className="pagination justify-content-end">
                      {Array.from({ length: 1 }).map((_, i) => (
                        <li
                          className={clsx(
                            "page-item br-100",
                            i === 0 && "active"
                          )}
                          key={`pagination${i}`}
                        >
                          <button
                            className="page-link br-100"
                            // onClick={() => setPageIndex(i + 1)}
                          >
                            {i + 1}
                          </button>
                        </li>
                      ))}
                    </ul>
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
    </DashboardLayout>
  );
}

Reqeusts.auth = true;
