import DashboardLayout from "@/components/layout/dashboard";
import { ROUTES } from "@/lib/constants";
import useAuth from "@/lib/hooks/useAuth";
import Link from "next/link";

export default function Reports() {
  const { role } = useAuth();

  return (
    <DashboardLayout title="All Reports - One Flow">
      <div className="content container">
        <div className="row justify-content-center pt-3 d-nones">
          <div className="col-12 col-sm-12 col-lg-12">
            {/* HEADER */}
            <div className="d-flex mb-5 align-items-center justify-content-between">
              <div>
                <h1 className="display-3 me-2 fw-normal">Reports</h1>
              </div>
              <div>
                <div className="d-flex align-items-center">
                  <Link
                    href={ROUTES.schedule_test}
                    className="btn btn-sm btn-soft-primary br-100 fs-4 d-none d-sm-block"
                  >
                    <i className="bi bi-check-lg me-1" />
                    Schedule test
                  </Link>
                  <Link
                    href={ROUTES.schedule_test}
                    className="btn btn-primary btn-icon btn-sm d-sm-none rounded-pill d-flex me-2"
                  >
                    <i className="bi bi-plus-lg" />
                  </Link>
                </div>
              </div>
            </div>
            {/* ACTIVE TABLE */}
            <div className="card mb-7">
              {/* Header */}
              <div className="card-header">
                <div className="justify-content-between align-items-center d-flex gap-2">
                  <div className="col-sm-6 col-lg-4 col-6">
                    <input
                      id="repU_searchInput"
                      type="text"
                      className="form-control"
                      placeholder="Search..."
                      aria-label="Search users"
                    />
                  </div>
                  <div className="col-sm-3 col-lg-2 col-6">
                    <select id="repU_statusFilter" className="form-select">
                      <option value>Filter</option>
                      <option value="Pending">Pending</option>
                      <option value="Completed">Completed</option>
                    </select>
                  </div>
                </div>
              </div>
              {/* End Header */}
              {/* Table: PENDING */}
              <div>
                <div className="table-responsive">
                  <table className="repU_js-table table table-borderless table-thead-bordered table-nowrap table-align-middle card-table">
                    <thead className="thead-light">
                      <tr>
                        {(role === "admin"
                          ? [
                              {
                                header: "Primary contact",
                                key: "",
                              },
                              {
                                header: "Service details",
                                key: "",
                              },
                              {
                                header: "Jobsite",
                                key: "",
                              },
                              {
                                header: "Files",
                                key: "",
                              },
                              {
                                header: "Status",
                                key: "",
                              },
                            ]
                          : [
                              { header: "Request no.", key: "" },
                              { header: "Service details", key: "" },
                              { header: "Files", key: "" },
                              { header: "Status", key: "" },
                            ]
                        ).map((item) => (
                          <th key={item.header}>
                            {item.header}
                            <i className="bi bi-chevron-expand bi-rotate" />
                          </th>
                        ))}
                      </tr>
                    </thead>
                    <tbody>
                      <tr>
                        <td>
                          <div className="d-flex flex-column">
                            <a
                              href={ROUTES.report + "/87659876"}
                              className="fs-3 mb-0 text-dark text-uppercase"
                            >
                              of#4ADF5141
                            </a>
                          </div>
                        </td>
                        <td>
                          <div className="d-flex flex-column">
                            <span className="fs-4 mb-0 text-dark">
                              1242 S Main St, Los Angeles, CA 90014
                            </span>
                            <p className="table-text text-secondary fs-6">
                              <span>Aug 21 2023 ⁃ 9:00AM</span>
                            </p>
                          </div>
                        </td>
                        <td>
                          <div className="d-flex flex-column">
                            <a
                              href="#"
                              className="text-secondary fs-6 text-decoration-underline fw-light"
                            >
                              1242 S Main...pdf
                            </a>
                            <a
                              href="#"
                              className="text-secondary fs-6 text-decoration-underline fw-light"
                            >
                              1242 S Main (2)...pdf
                            </a>
                          </div>
                        </td>
                        <td>
                          <span className="badge bg-soft-primary rounded-pill status-badge text-primary">
                            COMPLETED
                          </span>
                        </td>
                      </tr>
                      <tr>
                        <td>
                          <div className="d-flex flex-column">
                            <a
                              href={ROUTES.report + "/87659876"}
                              className="fs-3 mb-0 text-dark text-uppercase"
                            >
                              of#87659876
                            </a>
                          </div>
                        </td>
                        <td>
                          <div className="d-flex flex-column">
                            <span className="fs-4 mb-0 text-dark">
                              8225 S Hill St, Los Angeles, CA 90014
                            </span>
                            <p className="table-text text-secondary fs-6">
                              <span>Aug 23 2023 ⁃ 9:00AM</span>
                            </p>
                          </div>
                        </td>
                        <td>
                          <div className="d-flex flex-column">
                            <p>
                              <i className="bi bi-exclamation-circle me-1 text-dark" />
                              N/A
                            </p>
                          </div>
                        </td>
                        <td>
                          <span className="badge bg-soft-secondary rounded-pill status-badge">
                            Pending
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
                  id="repU_noResultsMsg"
                  className="text-center mt-2"
                  style={{ display: "none" }}
                >
                  No requests found
                </p>
                <div className="d-flex justify-content-between pb-3">
                  <span>Total Records: 20</span>
                  <nav id="repU_paginationNav" aria-label="Page navigation">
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
    </DashboardLayout>
  );
}
