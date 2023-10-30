import DashboardLayout from "@/components/layout/dashboard";
import LoadingScreen from "@/components/shared/LoadingScreen";
import {
  IS_NET_TERMS_APPROVED_BY_ADMIN_TYPES,
  ROUTES,
  TEST_STATUSES,
  USER_ACCOUNT_TYPES,
  YES_NO_ANSWERS,
} from "@/lib/constants";
import useAuth from "@/lib/hooks/useAuth";
import useDebounce from "@/lib/hooks/useDebounce";
import useRequests from "@/lib/tests/useRequests";
import {
  camelCaseToRegularCase,
  capitalize,
  formatDate,
  formatISODateToMMDDYY,
} from "@/lib/utils";
import clsx from "clsx";
import Link from "next/link";
import { useRouter } from "next/router";
import { useEffect } from "react";
import { useState } from "react";

export default function Requests() {
  const router = useRouter();

  const [searchTerm, setSearchTerm] = useState("");
  const debouncedSearchTerm = useDebounce(searchTerm, 500);
  const [pageIndex, setPageIndex] = useState(1);

  const [sortBy, setSortBy] = useState({
    field: "createdAt",
    direction: "desc",
  });

  const [currentStatus, setCurrentStatus] = useState("");

  const { data, isLoading, isFetching } = useRequests({
    searchTerm: debouncedSearchTerm,
    pageIndex,
    sortBy,
    filters: {
      currentStatus,
    },
  });

  const { user } = useAuth();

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

  const navigateToDetails = (event, request) => {
    event.stopPropagation();

    const clickableElements = ["A", "BUTTON", "INPUT", "I", "SVG", "PATH"];
    const isClickable = clickableElements.includes(event.target.tagName);

    if (isClickable) {
      return;
    }

    router.push(ROUTES.request + "/" + request.serviceConfirmationNumber);
  };

  useEffect(() => {
    setPageIndex(1);
  }, [currentStatus, debouncedSearchTerm, sortBy]);

  const UserTableRow = ({ request }) => (
    <tr
      onClick={(event) => navigateToDetails(event, request)}
      className="cursor-pointer"
    >
      <td className="d-flex flex-column">
        <span className="fs-4 mb-0 text-dark">
          {request.jobsiteId.streetAddress ??
            `Lat: ${request.jobsiteId.latitude} - Long: ${request.jobsiteId.longitude}`}
        </span>
        <Link
          href={ROUTES.request + "/" + request.serviceConfirmationNumber}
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
            "badge rounded-pill status-badge",
            {
              pending: "bg-soft-secondary",
              scheduled: "bg-soft-info",
              repairsNeeded: "bg-soft-danger",
              passed: "bg-soft-primary text-primary",
              notAvailable: "bg-soft-danger",
            }[request.currentStatus] || "bg-soft-secondary"
          )}
        >
          {camelCaseToRegularCase(request.currentStatus)}
        </span>
        <p className="text-small text-dark text-uppercase mb-0 mt-1">
          VALID UNTIL: {formatISODateToMMDDYY(request.validUntilDate)}
        </p>
      </td>
    </tr>
  );

  const AdminTableRow = ({ request }) => (
    <tr
      onClick={(event) => navigateToDetails(event, request)}
      className="cursor-pointer"
    >
      <td>
        <div className="d-flex flex-column">
          <span className="fs-4 mb-0 text-dark">
            {request.primaryContactName}
          </span>
          <Link
            href={ROUTES.request + "/" + request.serviceConfirmationNumber}
            className="order-no-text"
          >
            of#{request.serviceConfirmationNumber}
          </Link>
          {request.createdByUser?.accountType && (
            <span className="acc-type-text mt-1">
              {USER_ACCOUNT_TYPES[request.createdByUser.accountType]}
            </span>
          )}
        </div>
      </td>

      <td>
        <div className="d-flex flex-column">
          <span className="fs-5 mb-0 text-dark">
            {formatDate(request.scheduledDate)}
          </span>
          <div className="table-text">{request.preferredScheduledTime}</div>
        </div>
      </td>

      <td>
        <div className="table-text fs-4 text-capitalize">
          {request.newInstallationOrReplacement ? (
            <i className="bi bi-check-circle me-1 text-primary"></i>
          ) : (
            <i className="bi bi-x-circle me-1 text-secondary"></i>
          )}
          {request.newInstallationOrReplacement
            ? YES_NO_ANSWERS.yes
            : YES_NO_ANSWERS.no}
        </div>
      </td>
      <td>
        <div className="table-text fs-4 text-capitalize">
          {request.isRush ? (
            <i className="bi bi-check-circle me-1 text-primary"></i>
          ) : (
            <i className="bi bi-x-circle me-1 text-secondary"></i>
          )}
          {request.isRush ? YES_NO_ANSWERS.yes : YES_NO_ANSWERS.no}
        </div>
      </td>

      <td>
        <span className="rank-icon">{request.rank}</span>
      </td>

      <td>
        <span
          className={clsx(
            "badge rounded-pill status-badge",
            {
              pending: "bg-soft-secondary",
              scheduled: "bg-soft-info",
              repairsNeeded: "bg-soft-danger",
              passed: "bg-soft-primary text-primary",
              notAvailable: "bg-soft-danger",
            }[request.currentStatus] || "bg-soft-secondary"
          )}
        >
          {camelCaseToRegularCase(request.currentStatus)}
        </span>
      </td>
    </tr>
  );

  return (
    <>
      <div className="content container">
        <div className="row justify-content-center pt-3 d-nones">
          <div className="col-12 col-lg-12">
            {/* HEADER */}
            <div className="d-flex mb-5 align-items-center justify-content-between">
              <div>
                <h1 className="display-3 me-2 fw-normal">Requests</h1>
              </div>
              {(!user?.isNetPaymentTermRequired ||
                user?.isNetTermsApprovedByAdmin ===
                  IS_NET_TERMS_APPROVED_BY_ADMIN_TYPES.approved) && (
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
              )}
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
                    <select
                      id="statusFilter"
                      className="form-select"
                      value={currentStatus}
                      onChange={(event) => setCurrentStatus(event.target.value)}
                    >
                      <option value="">All requests</option>
                      {TEST_STATUSES.map((status) => (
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
                  <table className="js-table table table-borderless table-thead-bordered table-nowrap table-hover table-align-middle card-table">
                    <thead className="thead-light">
                      <tr>
                        {(user?.role === "admin"
                          ? [
                              {
                                header: "Primary contact",
                                key: "primaryContact",
                              },
                              { header: "Service details", key: "updatedAt" },
                              {
                                header: "New Install/Rep",
                                key: "newInstallationOrReplacement",
                              },
                              { header: "Rush", key: "isRush" },
                              { header: "Priority", key: "rank" },
                              { header: "Status", key: "currentStatus" },
                            ]
                          : [
                              {
                                header: "Service details",
                                key: "jobsite.streetAddress",
                              },
                              { header: "Request date", key: "scheduledDate" },
                              {
                                header: "Request time",
                                key: "preferredScheduledTime",
                              },
                              { header: "Status", key: "currentStatus" },
                            ]
                        ).map((item) => (
                          <th
                            key={item.header}
                            onClick={() => handleSortClick(item.key)}
                          >
                            {item.header}{" "}
                            <i className="bi bi-chevron-expand bi-rotate" />
                          </th>
                        ))}
                      </tr>
                    </thead>
                    <tbody>
                      {data?.results?.map((request) =>
                        user?.role === "admin" ? (
                          <AdminTableRow key={request._id} request={request} />
                        ) : (
                          <UserTableRow key={request._id} request={request} />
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
            {user.isNetTermsApprovedByAdmin ===
              IS_NET_TERMS_APPROVED_BY_ADMIN_TYPES.pending && (
              <div
                className="alert bg-white of-br border border-1 mb-0 fw-light"
                role="alert"
              >
                <i className="bi bi-exclamation-circle-fill ms-2 me-2" />
                {`You can't schedule any tests right now. While you wait for your
                net-terms request to be approved, save some time by adding your `}
                <Link
                  className="text-decoration-underline"
                  href={ROUTES.jobsites}
                >
                  jobsites
                </Link>
                .
              </div>
            )}
          </div>
        </div>
        {/* End Row */}
      </div>
    </>
  );
}

Requests.getLayout = (page) => (
  <DashboardLayout title="All requests - One Flow">{page}</DashboardLayout>
);
