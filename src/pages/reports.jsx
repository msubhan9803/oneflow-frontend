import DashboardLayout from "@/components/layout/dashboard";
import LoadingScreen from "@/components/shared/LoadingScreen";
import {
  BACKEND_URL,
  MEDIA_ENDPOINT,
  ROUTES,
  USER_ACCOUNT_TYPES,
} from "@/lib/constants";
import useAuth from "@/lib/hooks/useAuth";
import useDebounce from "@/lib/hooks/useDebounce";
import useReports, { reportSchema } from "@/lib/reports/useReports";
import {
  camelCaseToRegularCase,
  capitalize,
  formatDateWithTime,
  textOverflow,
} from "@/lib/utils";
import clsx from "clsx";
import Link from "next/link";
import { useRouter } from "next/router";
import { useEffect } from "react";
import { useState } from "react";
import { z } from "zod";

export default function Reports() {
  const { role } = useAuth();
  const router = useRouter();

  const [searchTerm, setSearchTerm] = useState("");
  const debouncedSearchTerm = useDebounce(searchTerm, 500);
  const [pageIndex, setPageIndex] = useState(1);

  const [sortBy, setSortBy] = useState({
    field: "createdAt",
    direction: "desc",
  });

  const [status, setStatus] = useState("");

  const { data, isLoading, isFetching } = useReports({
    searchTerm: debouncedSearchTerm,
    pageIndex,
    sortBy,
    filters: {
      status,
    },
  });

  const getDetailsRoute = (report) => ROUTES.report + "/" + report?._id;

  const handleSortClick = (field) => {
    const direction = sortBy.direction
      ? sortBy.direction === "asc"
        ? "desc"
        : ""
      : "asc";

    setSortBy({
      field,
      direction: sortBy.field === field ? direction : "asc",
    });
  };

  useEffect(() => {
    setPageIndex(1);
  }, [status, debouncedSearchTerm, sortBy]);

  /**
   * @param {MouseEvent} event
   * @param {z.infer<reportSchema>} report
   */
  const navigateToDetails = (event, report) => {
    event.stopPropagation();

    const clickableElements = ["A", "BUTTON", "INPUT", "I", "SVG", "PATH"];
    const isClickable = clickableElements.includes(event.target.tagName);

    if (isClickable) {
      return;
    }

    router.push(getDetailsRoute(report));
  };

  /**
   * @param {object} props
   * @param {z.infer<reportSchema>} props.report
   */
  const UserTableRow = ({ report }) => {
    return (
      <tr
        className="cursor-pointer"
        onClick={(event) => navigateToDetails(event, report)}
      >
        <td>
          <div className="d-flex flex-column">
            <a
              href={getDetailsRoute(report)}
              className="fs-3 mb-0 text-dark text-uppercase"
            >
              of#{report.scheduledTestRef?.serviceConfirmationNumber}
            </a>
          </div>
        </td>

        <td>
          <div className="d-flex flex-column">
            <span className="fs-4 mb-0 text-dark">
              {report?.jobsiteRef?.streetAddress
                ? textOverflow(report?.jobsiteRef?.streetAddress || "", 50)
                : `Lat: ${report?.jobsiteRef?.latitude} - Long: ${report?.jobsiteRef?.longitude}`}
            </span>
            <p className="table-text text-secondary fs-6">
              <span>
                {"Created on " +
                  formatDateWithTime(report.scheduledTestRef?.updatedAt)}
              </span>
            </p>
          </div>
        </td>

        <td>
          <div className="d-flex flex-column">
            {report?.files?.length ? (
              report.files.map((file) => (
                <a
                  key={file}
                  href={`${BACKEND_URL}${MEDIA_ENDPOINT}/${file}`}
                  className="text-secondary fs-6 text-decoration-underline fw-light"
                >
                  {textOverflow(file.slice(0, file.lastIndexOf(".")), 15) +
                    "." +
                    file.split(".").at(-1)}
                </a>
              ))
            ) : (
              <p>
                <i className="bi bi-exclamation-circle me-1 text-dark"></i>N/A
              </p>
            )}
          </div>
        </td>

        <td>
          <span
            className={clsx(
              "badge rounded-pill status-badge",
              {
                pending: "bg-soft-secondary",
                completed: "bg-soft-primary text-primary",
              }[report.status] || "bg-soft-secondary"
            )}
          >
            {report?.status}
          </span>
        </td>
      </tr>
    );
  };

  /**
   * @param {object} props
   * @param {z.infer<reportSchema>} props.report
   */
  const AdminTableRow = ({ report }) => {
    return (
      <tr
        className="cursor-pointer"
        onClick={(event) => navigateToDetails(event, report)}
      >
        <td>
          <div className="d-flex flex-column">
            <Link
              href={getDetailsRoute(report)}
              className="fs-4 mb-0 text-dark"
            >
              {report.jobsiteRef?.createdByUser?.fullName}
            </Link>
            <span className="acc-type-text">
              {
                USER_ACCOUNT_TYPES[
                  report.jobsiteRef?.createdByUser?.accountType
                ]
              }
              {report.jobsiteRef?.createdByUser?.isNetPaymentTermRequired &&
                " - NET"}
            </span>
          </div>
        </td>
        <td>
          <div className="d-flex flex-column">
            <span className="fs-4 mb-0 text-dark text-uppercase">
              of#{report.scheduledTestRef?.serviceConfirmationNumber}
            </span>
            <p className="table-text text-secondary fs-6">
              <span>
                {"Created on " +
                  formatDateWithTime(report.scheduledTestRef?.updatedAt)}
              </span>
            </p>
          </div>
        </td>
        <td>
          <div className="d-flex flex-column">
            <span className="mb-0 table-text">
              {textOverflow(report?.jobsiteRef?.streetAddress || "", 50)}
            </span>
          </div>
        </td>
        <td>
          <div className="d-flex flex-column">
            {report?.files?.length ? (
              report.files.map((file) => (
                <a
                  key={file}
                  href={`${BACKEND_URL}${MEDIA_ENDPOINT}/${file}`}
                  className="text-secondary fs-6 text-decoration-underline fw-light"
                >
                  {textOverflow(file.slice(0, file.lastIndexOf(".")), 15) +
                    "." +
                    file.split(".").at(-1)}
                </a>
              ))
            ) : (
              <p>
                <i className="bi bi-exclamation-circle me-1 text-dark"></i>N/A
              </p>
            )}
          </div>
        </td>
        <td>
          <span
            className={clsx(
              "badge rounded-pill status-badge",
              {
                pending: "bg-soft-secondary",
                completed: "bg-soft-primary text-primary",
              }[report.status] || "bg-soft-secondary"
            )}
          >
            {report?.status}
          </span>
        </td>
      </tr>
    );
  };

  return (
    <>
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
                      placeholder={
                        role === "admin"
                          ? "Search name or request no."
                          : "Search request no."
                      }
                      aria-label="Search users"
                      value={searchTerm}
                      onChange={(event) => setSearchTerm(event.target.value)}
                    />
                  </div>
                  <div className="col-sm-3 col-lg-2 col-6">
                    <select
                      id="statusFilter"
                      className="form-select"
                      value={status}
                      onChange={(event) => setStatus(event.target.value)}
                    >
                      <option value="">All reports</option>
                      {["pending", "completed"].map((status) => (
                        <option key={status} value={status}>
                          {capitalize(camelCaseToRegularCase(status))}
                        </option>
                      ))}
                    </select>
                  </div>
                </div>
              </div>
              {/* End Header */}
              {/* Table: PENDING */}
              <div>
                <div className="table-responsive">
                  <table className="repU_js-table table table-borderless table-thead-bordered table-nowrap table-hover table-align-middle card-table">
                    <thead className="thead-light">
                      <tr>
                        {(role === "admin"
                          ? [
                              {
                                header: "Primary contact",
                                key: "scheduledTestRef.primaryContactName",
                              },
                              {
                                header: "Service details",
                                key: "scheduledTestRef.serviceConfirmationNumber",
                              },
                              {
                                header: "Jobsite",
                                key: "jobsiteRef.streetAddress",
                              },
                              {
                                header: "Files",
                                key: "filesLength",
                              },
                              {
                                header: "Status",
                                key: "status",
                              },
                            ]
                          : [
                              {
                                header: "Request no.",
                                key: "scheduledTestRef.serviceConfirmationNumber",
                              },
                              {
                                header: "Service details",
                                key: "jobsiteRef.streetAddress",
                              },
                              { header: "Files", key: "filesLength" },
                              { header: "Status", key: "status" },
                            ]
                        ).map((item) => (
                          <th
                            key={item.header}
                            onClick={
                              item.key
                                ? () => handleSortClick(item.key)
                                : undefined
                            }
                          >
                            {item.header}
                            <i className="bi bi-chevron-expand bi-rotate" />
                          </th>
                        ))}
                      </tr>
                    </thead>
                    <tbody>
                      {data?.results?.map((report) =>
                        role === "admin" ? (
                          <AdminTableRow key={report._id} report={report} />
                        ) : (
                          <UserTableRow key={report._id} report={report} />
                        )
                      )}
                    </tbody>
                  </table>
                </div>
              </div>
              {/* End Table */}
              {/* Footer */}
              <div className="card-footer mb-0 pb-0">
                {/* Pagination */}
                <div
                  id="noResultsMsg"
                  className="text-center mt-2"
                  style={{
                    display: !data?.results?.length ? "block" : "none",
                    position: "relative",
                    paddingTop: isLoading || isFetching ? "4rem" : 0,
                    transition: "all 0.35s ease",
                  }}
                >
                  No results found
                  <LoadingScreen show={isLoading || isFetching} absolute />
                </div>
                <div className="d-flex justify-content-between ">
                  <span className="mb-2">
                    Total Records: {JSON.stringify(data?.totalResults)}
                  </span>
                  <nav id="paginationNav" aria-label="Page navigation">
                    <ul className="pagination justify-content-end">
                      {Array.from({ length: data.totalPages }).map((_, i) => (
                        <li
                          className={clsx(
                            "page-item br-100",
                            i + 1 === pageIndex && "active"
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
    </>
  );
}

Reports.getLayout = (page) => (
  <DashboardLayout title="All Reports - One Flow">{page}</DashboardLayout>
);
