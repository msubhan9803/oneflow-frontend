import DashboardLayout from "@/components/layout/dashboard";
import LoadingScreen from "@/components/shared/LoadingScreen";
import { ROUTES } from "@/lib/constants";
import useDebounce from "@/lib/hooks/useDebounce";
import useRequests from "@/lib/tests/useRequests";
import { formatDate } from "@/lib/utils";
import clsx from "clsx";
import Link from "next/link";
import { useState } from "react";

export default function Reqeusts() {
  const [searchTerm, setSearchTerm] = useState("");
  const debouncedSearchTerm = useDebounce(searchTerm, 500);
  const [pageIndex, setPageIndex] = useState(1);

  const [sortBy, setSortBy] = useState({
    scheduledDate: "",
    preferredScheduledTime: "",
    currentStatus: "",
  });

  const { data, isLoading } = useRequests({
    searchTerm: debouncedSearchTerm,
    pageIndex,
    sortBy,
  });

  const handleSortClick = (field) => {
    let sortField = sortBy[field]
      ? sortBy[field] === "asc"
        ? "desc"
        : ""
      : "asc";
    setSortBy((sort) => ({ ...sort, [field]: sortField }));
  };

  return (
    <DashboardLayout title="All requests - One Flow">
      <div className="content container">
        <div className="row justify-content-center pt-3 d-nones">
          <div className="col-12 col-lg-10">
            {/* HEADER */}
            <div className="d-flex mb-5 align-items-center justify-content-between">
              <div>
                <h1 className="display-3 me-2 fw-normal">Requests</h1>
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
                      value={searchTerm}
                      onChange={(event) => setSearchTerm(event.target.value)}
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
                        <th
                          data-sort="text"
                          data-sort-state={0}
                          onClick={() => handleSortClick("scheduledDate")}
                        >
                          Request date{" "}
                          <i className="bi bi-chevron-expand bi-rotate" />
                        </th>
                        <th
                          data-sort="text"
                          data-sort-state={0}
                          onClick={() =>
                            handleSortClick("preferredScheduledTime")
                          }
                        >
                          Request time{" "}
                          <i className="bi bi-chevron-expand bi-rotate" />
                        </th>
                        <th
                          data-sort="text"
                          data-sort-state={0}
                          onClick={() => handleSortClick("currentStatus")}
                        >
                          Status{" "}
                          <i className="bi bi-chevron-expand bi-rotate" />
                        </th>
                      </tr>
                    </thead>
                    <tbody>
                      {data?.results?.map((request) => (
                        <tr key={request.id}>
                          <td className="d-flex flex-column">
                            <span className="fs-4 mb-0 text-dark">
                              {request.jobsiteId.streetAddress}
                            </span>
                            <Link
                              href={
                                ROUTES.request +
                                "/" +
                                request.serviceConfirmationNumber
                              }
                              className="order-no-text"
                            >
                              of#{request.serviceConfirmationNumber}
                            </Link>
                          </td>
                          <td>{formatDate(request.scheduledDate)}</td>
                          <td>{request.preferredScheduledTime}</td>
                          <td>
                            <span
                              className={clsx(
                                "badge bg-soft-secondary rounded-pill status-badge",
                                {
                                  pending: "bg-soft-secondary",
                                  scheduled: "bg-soft-info",
                                  repairsNeeded: "bg-soft-danger",
                                  passed: "bg-soft-primary",
                                  notAvailable: "bg-soft-danger",
                                }[request.currentStatus] || "bg-soft-secondary"
                              )}
                            >
                              {request.currentStatus}
                            </span>
                          </td>
                        </tr>
                      ))}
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
                  style={{
                    display: !data?.totalResults ? "block" : "none",
                    position: "relative",
                    paddingTop: isLoading ? "4rem" : 0,
                    transition: "all 0.35s ease",
                  }}
                >
                  No results found
                  <LoadingScreen show={isLoading} absolute />
                </p>
                <div className="d-flex justify-content-between ">
                  <span>Total Records: {data.totalResults}</span>
                  <nav id="paginationNav" aria-label="Page navigation">
                    <ul className="pagination justify-content-end">
                      {Array.from({ length: data.totalPages }).map((_, i) => (
                        <li
                          className={clsx(
                            "page-item br-100",
                            i === 0 && "active"
                          )}
                          key={`pagination${i}`}
                        >
                          <button
                            className="page-link br-100"
                            onClick={() => setPageIndex(i + 1)}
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
