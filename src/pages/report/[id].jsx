// components
import CreateNote from "@/components/jobsite/CreateNote";
import DashboardLayout from "@/components/layout/dashboard";
import AddTestModal from "@/components/report/AddTestModal";
import DeleteTestModal from "@/components/report/DeleteTestModal";
import NotesDrawer from "@/components/report/NotesDrawer";
import ShareReportModal from "@/components/report/ShareReportModal";
import UpdateTestModal from "@/components/report/UpdateTestModal";
import UpdateStatusModal from "@/components/report/UpdateStatusModal";
import LoadingScreen from "@/components/shared/LoadingScreen";
import Link from "next/link";

// hooks
import useReport from "@/lib/reports/useReport";
import useBackflows from "@/lib/backflows/useBackflows";
import useAuth from "@/lib/hooks/useAuth";
import useDebounce from "@/lib/hooks/useDebounce";
import { useRouter } from "next/router";
import { useState } from "react";

// utils
import { formatDateWithTime, textOverflow } from "@/lib/utils";
import clsx from "clsx";

// constants
import { BACKEND_URL, MEDIA_ENDPOINT, ROUTES } from "@/lib/constants";
import useDeleteFile from "@/lib/reports/useDeleteFile";
import Tooltip from "@/components/shared/Tooltip";
import AttachFile from "@/components/report/AttachFile";
import useNotes from "@/lib/jobsite/useNotes";
import { useEffect } from "react";
import Pagination from "@/components/shared/Pagination";
import useReportLogs from "@/lib/reports/useReportLog";

export default function ReportDetails() {
  const router = useRouter();
  const { role } = useAuth();

  const {
    data: report,
    isLoading,
    refetch: refetchReport,
  } = useReport(router.query?.id);

  const { data: notes, refetch: refetchNotes } = useNotes(
    report?.jobsiteRef?.id
  );

  const [reportLogsPageIndex, setReportLogsPageIndex] = useState(1);

  const {
    data: reportLogs,
    isLoading: isReportLogsLoading,
    isFetching: isReportLogsFetching,
    refetch 
  } = useReportLogs(router.query?.id, 1);
  
  const [searchTerm, setSearchTerm] = useState("");
  const debouncedSearchTerm = useDebounce(searchTerm, 500);

  const [pageIndex, setPageIndex] = useState(1);

  const [status, setStatus] = useState("");

  const [sortBy, setSortBy] = useState({
    field: "",
    direction: "",
  });

  const [selectedBackflow, setSelectedBackflow] = useState();

  const {
    data: backflows,
    isLoading: isBackflowsLoading,
    isFetching: isBackflowsFetching,
    refetch: refetchBackflows,
  } = useBackflows(router.query?.id, "report_id", {
    searchTerm: debouncedSearchTerm,
    filters: {
      status,
    },
    pageIndex,
    sortBy,
  });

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

  const { mutate: deleteFile } = useDeleteFile({
    onSuccess: () => refetchReport(),
  });

  useEffect(() => {
    setPageIndex(1);
  }, [status, debouncedSearchTerm, sortBy]);

  return (
    <>
      <div className="content container">
        <div className="row justify-content-center">
          <div className="col-lg-12 col-12">
            {/* HEADER */}
            <div className="d-flex mb-3 mb-sm-5 align-items-center justify-content-between">
              <button
                onClick={router.back}
                className="btn btn-icon btn-primary rounded-pill fw-bold"
              >
                <i className="bi bi-chevron-left" />
              </button>
              <Link
                href={`${ROUTES.check_status}?id=${report?.scheduledTestRef?.serviceConfirmationNumber}`}
                className="btn btn-soft-primary br-100"
              >
                <i className="bi bi-info-circle me-1" />
                Check status
              </Link>
            </div>
            <div className="row justify-content-between">
              <div className="col-lg-6 col-sm-6 col-12 mb-sm-4 mb-8">
                <span className="text-intro text-uppercase text-dark">
                  Service details
                </span>
                <h1 className="display-3 text-dark fw-light">
                  <a
                    href={`${ROUTES.request}/${report?.scheduledTestRef?.serviceConfirmationNumber}`}
                  >
                    OF#{report?.scheduledTestRef?.serviceConfirmationNumber}
                  </a>
                </h1>
                <h3 className="display-5 mb-0 text-dark fw-light">
                  {textOverflow(report?.jobsiteRef?.streetAddress || "", 50)}
                </h3>
                <p className="fs-4 fw-light text-secondary text-uppercase">
                  {"Updated on: " + formatDateWithTime(report?.updatedAt)}
                </p>
                <span
                  className={clsx(
                    "badge rounded-pill status-badge",
                    {
                      pending: "bg-soft-secondary",
                      completed: "bg-soft-primary text-primary",
                    }[report?.status] || "bg-soft-secondary"
                  )}
                >
                  {report?.status}
                </span>
              </div>
              <div className="col-lg-6 col-sm-6 col-12 text-sm-end text-start">
                <span className="text-intro text-uppercase text-dark">
                  {role === "admin" ? "Customer" : "Contact"} details
                </span>
                <h3 className="display-4 mb-0 text-dark fw-light">
                  {report?.scheduledTestRef?.primaryContactName}
                </h3>
                <p>
                  <a className="fs-4 fw-light text-secondary">
                    {report?.scheduledTestRef?.email}
                  </a>
                </p>
                <p>
                  <a
                    href={`tel:${report?.scheduledTestRef?.phoneNumber}`}
                    className="fs-4 fw-light text-secondary text-uppercase"
                  >
                    {report?.scheduledTestRef?.phoneNumber}
                  </a>
                </p>
                {role === "admin" && (
                  <a
                    href="#"
                    className="btn btn-sm btn-soft-secondary br-100 text-uppercase"
                    data-bs-toggle="modal"
                    data-bs-target="#updateStatusModal"
                  >
                    Update Status <i className="bi bi-chevron-down ms-3" />
                  </a>
                )}
              </div>
            </div>
            <div className="border border-1 my-5" />
            <div className="row mb-5">
              <div className="col-lg-6 col-sm-8 col-12 mb-sm-0 mb-5">
                {role === "admin" ? (
                  <div className="d-flex">
                    {/* NEW TEST */}
                    <a
                      href="#"
                      data-bs-toggle="modal"
                      data-bs-target="#ofRep_addTestModal"
                      className="btn btn-outline-primary br-100 me-3 d-none d-sm-flex"
                    >
                      <i className="bi bi-plus-lg me-3" />
                      Add test
                    </a>
                    {/* NEW TEST - MOBILE */}

                    <a
                      href="#"
                      data-bs-toggle="modal"
                      data-bs-target="#ofRep_addTestModal"
                      className="btn btn-icon btn-outline-primary rounded-pill fw-bold me-3 d-flex d-sm-none"
                    >
                      <i className="bi bi-plus-lg fs-2" />
                    </a>

                    {/* ATTACH FILE */}
                    <Tooltip text="Attach file">
                      <a
                        href="#"
                        className="btn btn-icon btn-outline-primary rounded-pill fw-bold me-3"
                        data-bs-toggle="modal"
                        data-bs-target="#attach-file-modal"
                      >
                        <i className="bi bi-paperclip fs-2" />
                      </a>
                    </Tooltip>
                    {/* SHARE REPORT */}
                    <Tooltip text="Share report">
                      <div className="justify-content-center align-items-center me-3">
                        <a
                          href="#"
                          data-bs-toggle="modal"
                          data-bs-target="#ofRep_shareReportModal"
                          className="btn btn-icon btn-outline-primary rounded-pill fw-bold"
                        >
                          <i className="bi bi-envelope-check fs-2" />
                        </a>
                      </div>
                    </Tooltip>
                    {/* ADD NOTE */}
                    <Tooltip text="Add note">
                      <div className="justify-content-center align-items-center pe-3">
                        <a
                          href="#"
                          data-bs-toggle="modal"
                          data-bs-target="#of_addNoteModal"
                          className="btn btn-icon btn-outline-primary rounded-pill fw-bold"
                        >
                          <i className="bi bi-journal-plus fs-2" />
                        </a>
                      </div>
                    </Tooltip>
                    {/* VIEW NOTES */}
                    <Tooltip text="View notes">
                      <div className="justify-content-center align-items-center">
                        <a
                          href="#"
                          data-bs-toggle="offcanvas"
                          data-bs-target="#reportNotes"
                          aria-controls="reportNotes"
                          className="btn btn-icon btn-outline-primary rounded-pill fw-bold"
                        >
                          <i className="bi bi-chat-left-text-fill fs-2" />
                        </a>
                      </div>
                    </Tooltip>
                  </div>
                ) : (
                  <div className="d-flex">
                    <a
                      href="#"
                      data-bs-toggle="offcanvas"
                      data-bs-target="#reportNotes"
                      aria-controls="reportNotes"
                      className="btn btn-outline-primary br-100"
                    >
                      <i className="bi bi-chat-left-text-fill me-1" />
                      View notes ({notes?.length || 0})
                    </a>
                  </div>
                )}
              </div>
              <div className="col-lg-6 col-sm-4 col-12 text-lg-end text-sm-end text-start">
                <h3 className="fs-3 mb-3 text-dark fw-light cursor-pointer">
                  View report
                </h3>
                <div className="d-flex flex-column">
                  {report?.files?.map((file) => (
                    <div key={file}>
                      <a
                        href={`${BACKEND_URL}${MEDIA_ENDPOINT}/${file}`}
                        className="text-secondary fs-5 text-decoration-underline fw-light me-2"
                        target="_blank"
                      >
                        {textOverflow(
                          file.slice(0, file.lastIndexOf(".")),
                          15
                        ) +
                          "." +
                          file.split(".").at(-1)}
                      </a>{" "}
                      {role === "admin" && (
                        <span
                          className="cursor-pointer"
                          onClick={() => deleteFile([report.id, file])}
                        >
                          <i className="bi bi-x-lg text-danger" />
                        </span>
                      )}
                    </div>
                  ))}
                </div>
              </div>
            </div>
            {/* ACTIVE TABLE */}
            <div className="card mb-5">
              {/* Header */}
              <div className="card-header">
                <div className="justify-content-between align-items-center d-flex gap-2">
                  <div className="col-sm-6 col-lg-4 col-6">
                    <input
                      id="repAD_searchInput"
                      type="text"
                      className="form-control"
                      placeholder="Search serial no."
                      aria-label="Search users"
                      value={searchTerm}
                      onChange={(event) => setSearchTerm(event.target.value)}
                    />
                  </div>
                  <div className="col-sm-3 col-lg-2 col-6">
                    <select
                      id="repAD_statusFilter"
                      className="form-select"
                      value={status}
                      onChange={(event) => setStatus(event.target.value)}
                    >
                      <option value="">All tests</option>
                      <option value="passed">Passed</option>
                      <option value="failed">Failed</option>
                    </select>
                  </div>
                </div>
              </div>
              {/* End Header */}
              {/* Table: PENDING */}
              <div>
                <div className="table-responsive">
                  <table className="repAD_js-table table table-borderless table-thead-bordered table-nowrap table-align-middle card-table">
                    <thead className="thead-light">
                      <tr>
                        {[
                          { header: "Serial no.", key: "serialNumber" },
                          { header: "Device info", key: "makeModelSize" },
                          { header: "Location", key: "deviceLocation" },
                          { header: "Created", key: "createdAt" },
                          { header: "Snapshots", key: "snapshotsLength" },
                          { header: "Status", key: "status" },
                          { header: "Actions", key: "" },
                        ]
                          .slice(0, 6 + +(role === "admin"))
                          .map((item) => (
                            <th
                              key={item.header}
                              onClick={() => handleSortClick(item.key)}
                            >
                              {item.header}
                              {item.key && (
                                <i className="bi bi-chevron-expand bi-rotate" />
                              )}
                            </th>
                          ))}
                      </tr>
                    </thead>
                    <tbody>
                      {backflows?.results?.map((backflow) => (
                        <tr key={backflow._id}>
                          <td>
                            <a href="#" className="mb-0 text-dark serial-no">
                              {backflow.serialNumber}
                            </a>
                          </td>
                          <td>
                            {/* MAKE + MODEL */}
                            <div className="d-flex flex-column">
                              <span className="acc-type-text">
                                Make ∙ Model ∙ Size
                              </span>
                              <span>{backflow.makeModelSize}</span>
                            </div>
                          </td>
                          <td>
                            <p className="table-text">
                              {backflow.deviceLocation}
                            </p>
                          </td>
                          <td>
                            <p className="table-text">
                              {formatDateWithTime(backflow.createdAt)}
                            </p>
                          </td>
                          <td>
                            <div className="d-flex flex-column">
                              {backflow.snapshots?.length ? (
                                backflow.snapshots?.map((snapshot) => (
                                  <Link
                                    href={`${BACKEND_URL}${MEDIA_ENDPOINT}/${snapshot}`}
                                    key={snapshot}
                                    className="text-secondary fs-6 text-decoration-underline text-uppercase fw-light"
                                    target="_blank"
                                  >
                                    {snapshot}
                                  </Link>
                                ))
                              ) : (
                                <span className="text-secondary fs-6 text-uppercase fw-light">
                                  No snapshots
                                </span>
                              )}
                            </div>
                          </td>
                          <td>
                            <span
                              className={clsx(
                                "badge  rounded-pill status-badge",
                                backflow.status === "passed"
                                  ? "bg-soft-primary text-primary"
                                  : "bg-soft-danger"
                              )}
                            >
                              {backflow.status}
                            </span>
                          </td>
                          {role === "admin" && (
                            <td>
                              <a
                                href="#"
                                data-bs-toggle="modal"
                                data-bs-target="#ofRep_updateTestModal"
                                className="fs-6 text-uppercase me-1 text-gray-700"
                                onClick={() => setSelectedBackflow(backflow)}
                              >
                                Edit
                              </a>
                              <a
                                href="#"
                                className="fs-6 text-uppercase text-dark"
                                data-bs-toggle="modal"
                                data-bs-target="#of_deleteTestModal"
                                onClick={() => setSelectedBackflow(backflow)}
                              >
                                <i className="bi bi-x-circle-fill" />
                              </a>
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
                <div
                  id="noResultsMsg"
                  className="text-center mt-2"
                  style={{
                    display: !backflows.results?.length ? "block" : "none",
                    position: "relative",
                    paddingTop:
                      isBackflowsLoading || isBackflowsFetching ? "4rem" : 0,
                    transition: "all 0.35s ease",
                  }}
                >
                  {isBackflowsLoading || isBackflowsFetching
                    ? "Loading..."
                    : "No reports found"}
                  <LoadingScreen
                    show={isBackflowsLoading || isBackflowsFetching}
                    absolute
                  />
                </div>
                <div className="tw-flex tw-flex-col tw-gap-2 tw-items-center sm:tw-flex-row sm:tw-justify-between pb-3">
                  <span>
                    Total Records: {JSON.stringify(backflows?.totalResults)}
                  </span>
                  <nav id="paginationNav" aria-label="Page navigation">
                    <Pagination
                      data={backflows}
                      pageIndex={pageIndex}
                      setPageIndex={setPageIndex}
                    />
                  </nav>
                </div>
                {/* End Pagination */}
              </div>
              {/* End Footer */}
            </div>
          </div>
        </div>

        {role === "admin" && (
          <div className="col-12 mb-7">
            <div className="card of-br">
              <div className="card-header">
                <div className="d-flex align-items-center justify-content-between">
                  <div className="d-flex align-items-center">
                    <span className="fs-3 text-dark">Report log</span>
                  </div>
                </div>
              </div>
              {/* Header */}
              <div className="card-body">
                {/* COST DETAILS */}
                <div className="row">
                  {reportLogs?.results?.map((log) => (
                    <div
                      className="d-flex align-items-center justify-content-between mb-4"
                      key={log.id}
                    >
                      <div className="d-flex flex-column">
                        <span className="text-intro text-uppercase text-black">
                          Report sent
                        </span>
                        <span className="text-small text-uppercase">
                          Sent to:{" "}
                          {log.sentTo
                            .map((user) => user.value.organizationEmail)
                            .join(", ")}
                        </span>
                        <span className="text-small text-uppercase">
                          cc: {log.cc.map((user) => user.value).join(", ")}
                        </span>
                      </div>
                      <div className="d-flex flex-column text-end">
                        {role === "admin" && (
                          <span className="text-intro text-uppercase text-black">
                            {log?.createdByUser}
                          </span>
                        )}
                        <span className="fs-6 fw-light text-uppercase">
                          {formatDateWithTime(log.updatedAt)}
                        </span>
                        <ul className="d-flex flex-column text-small text-uppercase">
                          {log.files.map((file) => (
                            <Link href="#" key={file.fileKey} target="_blank">
                              {file.fileKey}
                            </Link>
                          ))}
                        </ul>
                      </div>
                    </div>
                  ))}
                </div>
                <div className="card-footer mb-0 pb-0">
                  {/* Pagination */}
                  <div
                    id="noResultsMsg"
                    className="text-center mt-2"
                    style={{
                      display: !reportLogs?.results?.length ? "block" : "none",
                      position: "relative",
                      paddingTop:
                        isReportLogsLoading || isReportLogsFetching
                          ? "4rem"
                          : 0,
                      transition: "all 0.35s ease",
                    }}
                  >
                    {isReportLogsLoading || isReportLogsFetching
                      ? "Loading..."
                      : "No reports found"}
                    <LoadingScreen
                      show={isReportLogsLoading || isReportLogsFetching}
                      absolute
                    />
                  </div>
                  <div className="tw-flex tw-flex-col tw-gap-2 tw-items-center sm:tw-flex-row sm:tw-justify-between">
                    <span>
                      Total Records: {JSON.stringify(reportLogs?.totalResults)}
                    </span>
                    <nav id="paginationNav" aria-label="Page navigation">
                      <Pagination
                        data={reportLogs}
                        pageIndex={reportLogsPageIndex}
                        setPageIndex={setReportLogsPageIndex}
                      />
                    </nav>
                  </div>
                  {/* End Pagination */}
                </div>
              </div>
            </div>
          </div>
        )}
      </div>

      <AddTestModal reportId={report?.id} onSuccess={refetchBackflows} />
      <UpdateTestModal
        selectedBackflow={backflows?.results?.find(
          (backflow) => backflow._id === selectedBackflow?._id
        )}
        onSuccess={refetchBackflows}
      />
      <ShareReportModal report={report} refetch={refetch}/>
      <UpdateStatusModal id={report?.id} onSuccess={refetchReport} />
      <CreateNote id={report?.jobsiteRef?.id} onSuccess={refetchNotes} />
      <AttachFile id={report?.id} onSuccess={refetchReport} />
      <DeleteTestModal
        selectedBackflow={selectedBackflow}
        onSuccess={refetchBackflows}
      />
      <NotesDrawer jobsiteId={report?.jobsiteRef?.id} />

      <LoadingScreen show={isLoading || !report} />
    </>
  );
}

ReportDetails.getLayout = (page) => (
  <DashboardLayout title="Report Details - One Flow">{page}</DashboardLayout>
);
