import DashboardLayout from "@/components/layout/dashboard";
import LoadingScreen from "@/components/shared/LoadingScreen";
import Pagination from "@/components/shared/Pagination";
import { BACKEND_URL, ROUTES } from "@/lib/constants";
import useAuth from "@/lib/hooks/useAuth";
import useAuthHeaders from "@/lib/hooks/useAuthHeaders";
import useDebounce from "@/lib/hooks/useDebounce";
import useCounties from "@/lib/jobsite/useCounties";
import useJobsites from "@/lib/jobsite/useJobsites";
import { formatDate } from "@/lib/utils";
import axios from "axios";
import clsx from "clsx";
import Link from "next/link";
import { useRouter } from "next/router";
import { useEffect } from "react";
import { useState } from "react";
import { useMutation } from "react-query";
import { JOBSITE_STATUS_TYPES } from "@/lib/constants";
import { camelCaseToRegularCase } from "@/lib/utils";
import GreatJob from "@/components/jobsite/GreatJob";

export default function Jobsites() {
  const router = useRouter();

  const authHeaders = useAuthHeaders();
  const { user, role } = useAuth();
  const { data: counties } = useCounties();
  const [sortBy, setSortBy] = useState({
    name: "",
    streetAddress: "",
    billingAddress: "",
    county: "",
    createdAt: "desc",
  });
  const [filters, setFilters] = useState({
    autoTestAnnually: "",
    county: "",
    status: "",
  });
  const [searchTerm, setSearchTerm] = useState("");
  const debouncedSearchTerm = useDebounce(searchTerm, 500);
  const [pageIndex, setPageIndex] = useState(1);
  const { data, isLoading, isFetching, refetch } = useJobsites({
    sortBy,
    searchTerm: debouncedSearchTerm,
    filters,
    pageIndex,
  });

  const [deleteId, setDeleteId] = useState();
  const { mutate, isLoading: isDeleting } = useMutation(
    () =>
      axios.delete(`${BACKEND_URL}/v1/jobsites/deleteJobsite/${deleteId}`, {
        headers: authHeaders,
      }),
    {
      onSuccess: () => {
        refetch();
        setDeleteId(undefined);
        document.querySelector(`[data-bs-dismiss="modal"]`).click();
      },
    }
  );

  const handleSortClick = (field) => {
    let sortField = sortBy[field]
      ? sortBy[field] === "asc"
        ? "desc"
        : ""
      : "asc";
    setSortBy((sort) => ({ ...sort, [field]: sortField }));
  };

  useEffect(() => {
    setPageIndex(1);
  }, [filters, debouncedSearchTerm, sortBy]);

  /**
   * @param {MouseEvent} event
   * @param {import("@/lib/jobsite/useJobsite").Jobsite} jobsite
   */
  const navigateToDetails = (event, jobsite) => {
    event.stopPropagation();

    const clickableElements = ["A", "BUTTON", "INPUT", "I", "SVG", "PATH"];
    const isClickable = clickableElements.includes(event.target.tagName);

    if (isClickable) {
      return;
    }

    router.push(`${ROUTES.jobsite}/${jobsite.id}`);
  };

  const isAdmin = role === "admin";

  return (
    <>
      <div className="content container">
        <div className="row justify-content-center pt-3">
          <div className="col-12 col-lg-12">
            {/* HEADER */}
            <div className="d-flex mb-5 align-items-center justify-content-between">
              <div>
                <h1 className="display-3 me-2 fw-normal">Jobsites</h1>
              </div>
              <div>
                <div className="d-flex align-items-center">
                  <Link
                    href={
                      data
                        ? isAdmin ||
                          data.totalResults <
                            (data.userPlanMaxJobsites < 0
                              ? Infinity
                              : data.userPlanMaxJobsites)
                          ? ROUTES.add_jobsite
                          : ROUTES.upgrade_plan
                        : undefined
                    }
                    className="btn btn-sm btn-soft-primary br-100 fs-4 me-2 d-none d-sm-block"
                  >
                    <i className="bi bi-plus-circle-fill me-2" />
                    Add a jobsite
                  </Link>
                  <>
                    <Link
                      href={ROUTES.add_jobsite}
                      className="btn btn-outline-primary btn-icon btn-sm d-sm-none rounded-pill d-flex me-2"
                    >
                      <i className="bi bi-plus-lg" />
                    </Link>
                    <Link
                      href={ROUTES.schedule_test}
                      className="btn btn-primary btn-sm br-100"
                      data-bs-toggle="tooltip"
                      data-bs-placement="bottom"
                      title="Get more jobsites"
                    >
                      <i className="bi bi-check me-1" /> Schedule test
                    </Link>
                  </>
                </div>
              </div>
            </div>
            {/* ACTIVE TABLE */}
            <div className="card mb-7">
              {/* Header */}
              <div className="card-header">
                <div className="justify-content-between align-items-center d-flex gap-2">
                  <div className="col-sm-4 col-9">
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
                  <div className="d-flex col-sm-2 col-3 justify-content-end">
                    {searchTerm && (
                      <button
                        className="btn btn-icon btn-soft-danger br-100 me-3"
                        onClick={() => {
                          setSearchTerm("");
                        }}
                      >
                        <i className="bi bi-x-lg" />
                      </button>
                    )}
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
                  <table className="js-table-u table table-borderless table-thead-bordered table-nowrap table-hover table-align-middle card-table">
                    <thead className="thead-light">
                      <tr>
                        {Object.keys(sortBy).map((key, index) => (
                          <th key={key} onClick={() => handleSortClick(key)}>
                            {
                              [
                                { user: "Jobsite name", admin: "Jobsite name" },
                                {
                                  user: "Street address",
                                  admin: "Street address",
                                },
                                {
                                  user: "Billing Address",
                                  admin: "Name & Company",
                                },
                                { user: "County", admin: "County" },
                                { user: "Actions", admin: "Actions" },
                              ][index][role]
                            }{" "}
                            <i className="bi bi-chevron-expand bi-rotate" />
                          </th>
                        ))}
                        {/* <th data-sort="text" data-sort-state={0}>
                          Status{" "}
                          <i className="bi bi-chevron-expand bi-rotate" />
                        </th> */}
                        {/* <th>Actions</th> */}
                      </tr>
                    </thead>
                    <tbody>
                      {data.results.map((jobsite) => (
                        <tr
                          key={jobsite.id}
                          className="cursor-pointer"
                          onClick={(event) => navigateToDetails(event, jobsite)}
                        >
                          <td className="d-flex flex-column">
                            <Link
                              href={ROUTES.jobsite + "/" + jobsite.id}
                              className="fs-4 mb-0 text-dark"
                            >
                              {jobsite.name}
                            </Link>
                            <span className="text-small text-uppercase">
                              last test:{" "}
                              {jobsite.lastTestDate
                                ? formatDate(jobsite.lastTestDate)
                                : "N/A"}
                            </span>
                            <span className="text-small text-uppercase">
                              Auto-test:{" "}
                              {jobsite.autoTestAnnually ? "Active" : "OFF"}
                            </span>
                          </td>
                          <td>
                            <p className="table-text">
                              {jobsite?.streetAddress?.slice(0, 37)}
                            </p>
                            <p className="table-text">
                              Lat:{" "}
                              {typeof jobsite.latitude !== "undefined"
                                ? jobsite.latitude
                                : "N/A"}
                              , Long:{" "}
                              {typeof jobsite.longitude !== "undefined"
                                ? jobsite.longitude
                                : "N/A"}
                            </p>
                          </td>
                          <td>
                            {isAdmin && (
                              <p className="table-text">
                                {jobsite.createdByUser?.fullName}
                              </p>
                            )}
                            <p className="table-text">
                              {isAdmin
                                ? jobsite.createdByUser?.companyName
                                : jobsite?.billingAddress?.slice(0, 37)}
                            </p>
                          </td>
                          <td>
                            {
                              counties?.find(
                                (county) => county.id === jobsite.county
                              )?.name
                            }
                          </td>
                          {!isAdmin && (
                            <td>
                              {/* {jobsite.status ===
                               JOBSITE_STATUS_TYPES.in_use ? (
                                 <>
                                   <span
                                     className="badge bg-soft-primary text-primary fw-normal text-uppercase of-br"
                                     style={{ width: "4rem" }}
                                   >
                                     IN USE
                                   </span>
                                   {jobsite.lastTestDate && (
                                     <p className="table-text text-small text-uppercase mt-2">
                                       VALID UNTIL:{" "}
                                       {formatDate(
                                         addDurationToDate(
                                           jobsite.lastTestDate,
                                           1,
                                           "years"
                                         )
                                       )}
                                     </p>
                                   )}
                                 </>
                               ) : ( */}
                              <>
                                <a
                                  href={`${ROUTES.edit_jobsite}?id=${jobsite.id}`}
                                  className="fs-6 text-uppercase me-1 text-gray-700"
                                >
                                  <i className="bi bi-pencil-square" />
                                  &nbsp;Edit
                                </a>
                                {/* <a
                                  href="#"
                                  className="fs-6 text-uppercase text-dark"
                                  data-bs-toggle="modal"
                                  data-bs-target="#of_deleteJobsiteModal"
                                  onClick={() => setDeleteId(jobsite.id)}
                                >
                                  <i className="bi bi-x-circle-fill" />
                                </a> */}
                              </>
                              {/* )} */}
                            </td>
                          )}
                          {isAdmin && (
                            <td>
                              <div className="d-flex justify-content-between">
                                {/* <div>
                                  <span
                                    className={clsx(
                                      "badge fw-normal text-uppercase of-br",
                                      jobsite.status ===
                                        JOBSITE_STATUS_TYPES.in_use
                                        ? "bg-soft-primary text-primary"
                                        : "bg-soft-secondary text-dark"
                                    )}
                                    style={{ width: "4rSem" }}
                                  >
                                    {camelCaseToRegularCase(jobsite.status)}
                                  </span>
                                  {jobsite.lastTestDate && (
                                    <p className="table-text text-small text-uppercase mt-2">
                                      VALID UNTIL:{" "}
                                      {formatDate(
                                        addDurationToDate(
                                          jobsite.lastTestDate,
                                          1,
                                          "years"
                                        )
                                      )}
                                    </p>
                                  )}
                                </div> */}

                                <div className="tw-flex tw-flex-col tw-justify-start">
                                  <div>
                                    {jobsite?.isEditable !== false && (
                                      <Link
                                        href={`${ROUTES.edit_jobsite}?id=${jobsite.id}`}
                                        className="fs-6 text-uppercase text-dark me-3"
                                      >
                                        <i className="bi bi-pencil-square" />
                                        &nbsp;Edit
                                      </Link>
                                    )}
                                    {user?.role === "admin" && (
                                      <a
                                        href="#"
                                        className="fs-6 text-uppercase text-dark"
                                        data-bs-toggle="modal"
                                        data-bs-target="#of_deleteJobsiteModal"
                                        onClick={() => setDeleteId(jobsite.id)}
                                      >
                                        <i className="bi bi-x-circle-fill" />
                                        &nbsp;Delete
                                      </a>
                                    )}
                                  </div>
                                  {JOBSITE_STATUS_TYPES.in_use ===
                                    jobsite.status && (
                                    <span
                                      className={clsx(
                                        "badge fw-normal text-uppercase of-br my-2",
                                        jobsite.status ===
                                          JOBSITE_STATUS_TYPES.in_use
                                          ? "bg-soft-primary text-primary"
                                          : "bg-soft-secondary text-dark"
                                      )}
                                      style={{ width: "4rSem" }}
                                    >
                                      {camelCaseToRegularCase(jobsite.status)}
                                    </span>
                                  )}
                                </div>
                              </div>
                            </td>
                          )}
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
                {!data.totalResults ? (
                  <div
                    id="noResultsMsg"
                    className="text-center mt-2"
                    style={{
                      display: !data?.results?.length ? "block" : "none",
                      position: "relative",
                      paddingTop: isLoading || isFetching ? "4rem" : 0,
                      paddingBottom: !isLoading && !isFetching ? "2rem" : 0,
                      transition: "all 0.35s ease",
                    }}
                  >
                    No results found
                    <LoadingScreen show={isLoading || isFetching} absolute />
                  </div>
                ) : (
                  <div className="tw-flex tw-flex-col tw-gap-2 tw-items-center sm:tw-flex-row sm:tw-justify-between pb-3">
                    <div>
                      {user?.role !== "admin" ? (
                        <p className="mb-0 text-uppercase fs-6">
                          Total Jobsites:{" "}
                          <span className="text-dark fs-5">
                            {data?.totalResults}/
                            {data?.userPlanMaxJobsites !== -1
                              ? data?.userPlanMaxJobsites
                              : "∞"}
                          </span>{" "}
                        </p>
                      ) : (
                        <p className="mb-0 text-uppercase fs-6">
                          Total Jobsites:{" "}
                          <span className="text-dark fs-5">
                            {data?.totalResults}
                          </span>{" "}
                        </p>
                      )}
                    </div>
                    <nav id="paginationNav" aria-label="Page navigation">
                      <Pagination
                        data={data}
                        pageIndex={pageIndex}
                        setPageIndex={setPageIndex}
                      />
                    </nav>
                  </div>
                )}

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
          aria-hidden={!!deleteId}
          // style={{ display: deleteId ? "block" : "none" }}
        >
          <div
            className="modal-dialog modal-dialog-centered modal-sm mx-auto"
            role="document"
            style={{ width: "20rem" }}
          >
            <div className="modal-content text-center">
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
                  src="/assets/img/icons/alert.svg"
                  className="mb-4 w-25"
                  alt="alert"
                />
                <p className="fw-light">
                  {`Are you sure you want to delete this jobsite? This action can't be undone and you will lose all scheduled tests and reports for this jobsite.`}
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
                <button
                  type="button"
                  className="btn btn-primary btn-sm of-br"
                  onClick={mutate}
                  disabled={isDeleting}
                >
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
              <select
                id="autotestFilter"
                className="form-select"
                value={filters.autoTestAnnually}
                onChange={(event) =>
                  setFilters((f) => ({
                    ...f,
                    autoTestAnnually: event.target.value,
                  }))
                }
              >
                <option value="">All</option>
                <option value="true">Active</option>
                <option value="false">Off</option>
              </select>
            </div>
            {/*  COUNTY FILTER */}
            <div className="mb-3">
              <label htmlFor="countyFilter" className="form-label">
                County
              </label>
              <select
                id="countyFilter"
                className="form-select"
                value={filters.county}
                onChange={(event) =>
                  setFilters((f) => ({ ...f, county: event.target.value }))
                }
              >
                <option value="">All</option>
                {counties?.map((county) => (
                  <option key={county.id} value={county.id}>
                    {county.name}
                  </option>
                ))}
              </select>
            </div>
            {/*  STATUS FILTER */}
            {/* <div className="mb-3">
              <label htmlFor="statusFilter" className="form-label">
                Status
              </label>
              <select
                id="statusFilter"
                className="form-select"
                value={filters.status}
                onChange={(event) =>
                  setFilters((f) => ({ ...f, status: event.target.value }))
                }
              >
                <option value="">All</option>
                <option value={JOBSITE_STATUS_TYPES.in_use}>In Use</option>
              </select>
            </div> */}
            <div>
              <button
                id="resetFiltersBtn"
                className="btn btn-soft-primary br-100"
                onClick={() =>
                  setFilters({
                    autoTestAnnually: "",
                    county: "",
                    status: "",
                  })
                }
              >
                <i className="bi bi-x-circle-fill me-2" />
                Reset filters
              </button>
            </div>
          </div>
        </div>
        <GreatJob />
      </div>
    </>
  );
}

Jobsites.getLayout = (page) => (
  <DashboardLayout title="Jobsites - One Flow">{page}</DashboardLayout>
);
