import DashboardLayout from "@/components/layout/dashboard";
import AddNoteModal from "@/components/report/AddNoteModal";
import AddTestModal from "@/components/report/AddTestModal";
import DeleteTestModal from "@/components/report/DeleteTestModal";
import NotesDrawer from "@/components/report/NotesDrawer";
import ShareReportModal from "@/components/report/ShareReportModal";
import UpdateTestModal from "@/components/report/UpdateTestModal";
import UpdateStatusModal from "@/components/request/UpdateStatusModal";
import LoadingScreen from "@/components/shared/LoadingScreen";
import { BACKEND_URL, MEDIA_ENDPOINT, ROUTES } from "@/lib/constants";
import useAuth from "@/lib/hooks/useAuth";
import useReport from "@/lib/reports/useReport";
import { formatDateWithTime, textOverflow } from "@/lib/utils";
import clsx from "clsx";
import Link from "next/link";
import { useRouter } from "next/router";

export default function ReportDetails() {
  const router = useRouter();
  const { role } = useAuth();

  const { data: report, isLoading } = useReport(router.query?.id);

  return (
    <DashboardLayout title="Report Details - One Flow">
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
                  OF#{report?.scheduledTestRef?.serviceConfirmationNumber}
                </h1>
                <h3 className="display-5 mb-0 text-dark fw-light">
                  {textOverflow(report?.jobsiteRef?.streetAddress || "", 50)}
                </h3>
                <p className="fs-4 fw-light text-secondary text-uppercase">
                  {formatDateWithTime(report?.updatedAt)}
                </p>
                <span
                  className={clsx(
                    "badge bg-soft-secondary rounded-pill status-badge",
                    {
                      pending: "bg-soft-secondary",
                      scheduled: "bg-soft-info",
                      repairsNeeded: "bg-soft-danger",
                      passed: "bg-soft-primary",
                      completed: "bg-soft-primary",
                      notAvailable: "bg-soft-danger",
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
                  <a
                    href={`tel:${report?.jobsiteRef?.createdByUser?.phoneNumber}`}
                    className="fs-4 fw-light text-secondary text-uppercase"
                  >
                    {report?.jobsiteRef?.createdByUser?.phoneNumber}
                  </a>
                </p>
                {role === "admin" && (
                  <a
                    href="#"
                    className="btn btn-sm btn-soft-secondary br-100 text-uppercase"
                    data-bs-toggle="modal"
                    data-bs-target="#repD_updateStatusModal"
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
                    <a
                      href="#"
                      className="btn btn-icon btn-outline-primary rounded-pill fw-bold me-3"
                      data-bs-toggle="tooltip"
                      data-bs-placement="bottom"
                      data-bs-title="Attach file"
                    >
                      <i className="bi bi-paperclip fs-2" />
                    </a>
                    {/* SHARE REPORT */}
                    <div
                      className="justify-content-center align-items-center me-3"
                      data-bs-toggle="tooltip"
                      data-bs-placement="bottom"
                      data-bs-title="Share report"
                    >
                      <a
                        href="#"
                        data-bs-toggle="modal"
                        data-bs-target="#ofRep_shareReportModal"
                        className="btn btn-icon btn-outline-primary rounded-pill fw-bold"
                      >
                        <i className="bi bi-envelope-check fs-2" />
                      </a>
                    </div>
                    {/* ADD NOTE */}
                    <div
                      className="justify-content-center align-items-center me-3"
                      data-bs-toggle="tooltip"
                      data-bs-placement="bottom"
                      data-bs-title="Add note"
                    >
                      <a
                        href="#"
                        data-bs-toggle="modal"
                        data-bs-target="#of_addNoteModalReports"
                        className="btn btn-icon btn-outline-primary rounded-pill fw-bold"
                      >
                        <i className="bi bi-journal-plus fs-2" />
                      </a>
                    </div>
                    {/* VIEW NOTES */}
                    <div
                      className="justify-content-center align-items-center"
                      data-bs-toggle="tooltip"
                      data-bs-placement="bottom"
                      data-bs-title="View notes"
                    >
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
                      View notes
                    </a>
                  </div>
                )}
              </div>
              <div className="col-lg-6 col-sm-4 col-12 text-lg-end text-sm-end text-start">
                <h3 className="fs-3 mb-3 text-dark fw-light">Files</h3>
                <div className="d-flex flex-column">
                  {report?.files?.map((file) => (
                    <div key={file}>
                      <a
                        href={`${BACKEND_URL}${MEDIA_ENDPOINT}/${file}`}
                        className="text-secondary fs-5 text-decoration-underline fw-light me-2"
                      >
                        {textOverflow(
                          file.slice(0, file.lastIndexOf(".")),
                          15
                        ) +
                          "." +
                          file.split(".").at(-1)}
                      </a>{" "}
                      {role === "admin" && (
                        <a href="#">
                          <i className="bi bi-x-lg text-danger" />
                        </a>
                      )}
                    </div>
                  ))}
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
                      id="repAD_searchInput"
                      type="text"
                      className="form-control"
                      placeholder="Search..."
                      aria-label="Search users"
                    />
                  </div>
                  <div className="col-sm-3 col-lg-2 col-6">
                    <select id="repAD_statusFilter" className="form-select">
                      <option value>Filter</option>
                      <option value="Passed">Passed</option>
                      <option value="Failed">Failed</option>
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
                          { header: "Serial no.", key: "" },
                          { header: "Device info", key: "" },
                          { header: "Location", key: "" },
                          { header: "Created", key: "" },
                          { header: "Snapshots", key: "" },
                          { header: "Status", key: "" },
                          { header: "Actions", key: "" },
                        ]
                          .slice(0, 6 + +(role === "admin"))
                          .map((item) => (
                            <th key={item.header}>
                              {item.header}
                              {item.key && (
                                <i className="bi bi-chevron-expand bi-rotate" />
                              )}
                            </th>
                          ))}
                      </tr>
                    </thead>
                    <tbody>
                      <tr>
                        <td>
                          <a href="#" className="mb-0 text-dark serial-no">
                            415A1
                          </a>
                        </td>
                        <td>
                          {/* MAKE + MODEL */}
                          <div className="d-flex flex-column">
                            <span className="acc-type-text">
                              Make &amp; Model
                            </span>
                            <span>FEBCO - 825Y</span>
                          </div>
                        </td>
                        <td>
                          <p className="table-text">Basement</p>
                        </td>
                        <td>
                          <p className="table-text">Sep 11, 2023 - 14:23</p>
                        </td>
                        <td>
                          <div className="d-flex flex-column">
                            <a
                              href="#"
                              className="text-secondary fs-6 text-decoration-underline text-uppercase fw-light"
                            >
                              IMG4251424-1.png
                            </a>
                            <a
                              href="#"
                              className="text-secondary fs-6 text-decoration-underline text-uppercase fw-light"
                            >
                              IMG4251424-1.png
                            </a>
                          </div>
                        </td>
                        <td>
                          <span className="badge bg-soft-primary rounded-pill status-badge text-primary">
                            Passed
                          </span>
                        </td>
                        {role === "admin" && (
                          <td>
                            <a
                              href="#"
                              data-bs-toggle="modal"
                              data-bs-target="#ofRep_updateTestModal"
                              className="fs-6 text-uppercase me-1 text-gray-700"
                            >
                              Edit
                            </a>
                            <a
                              href="#"
                              className="fs-6 text-uppercase text-dark"
                              data-bs-toggle="modal"
                              data-bs-target="#of_deleteTestModal"
                            >
                              <i className="bi bi-x-circle-fill" />
                            </a>
                          </td>
                        )}
                      </tr>
                      <tr>
                        <td>
                          <a href="#" className="mb-0 text-dark serial-no">
                            AAY6751
                          </a>
                        </td>
                        <td>
                          {/* MAKE + MODEL */}
                          <div className="d-flex flex-column">
                            <span className="acc-type-text">
                              Make &amp; Model
                            </span>
                            <span>FEBCO - 6725s</span>
                          </div>
                        </td>
                        <td>
                          <p className="table-text">Kitchen</p>
                        </td>
                        <td>
                          <p className="table-text">Sep 7, 2023 - 14:23</p>
                        </td>
                        <td>
                          <div className="d-flex flex-column">
                            <a
                              href="#"
                              className="text-secondary fs-6 text-decoration-underline text-uppercase fw-light"
                            >
                              IMG4251424-1.png
                            </a>
                          </div>
                        </td>
                        <td>
                          <span className="badge bg-soft-danger rounded-pill status-badge">
                            Failed
                          </span>
                        </td>
                        {role === "admin" && (
                          <td>
                            <a
                              href="#"
                              data-bs-toggle="modal"
                              data-bs-target="#ofRep_updateTestModal"
                              className="fs-6 text-uppercase me-1 text-gray-700"
                            >
                              Edit
                            </a>
                            <a
                              href="#"
                              className="fs-6 text-uppercase text-dark"
                              data-bs-toggle="modal"
                              data-bs-target="#of_deleteTestModal"
                            >
                              <i className="bi bi-x-circle-fill" />
                            </a>
                          </td>
                        )}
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
                  id="repAD_noResultsMsg"
                  className="text-center mt-2 fw-light"
                  style={{ display: "none" }}
                >
                  No tests yet for this report
                </p>
                <div className="d-flex justify-content-between pb-3">
                  <span>Total Records: 20</span>
                  <nav id="repAD_paginationNav" aria-label="Page navigation">
                    <ul className="pagination justify-content-end"></ul>
                  </nav>
                </div>
                {/* End Pagination */}
              </div>
              {/* End Footer */}
            </div>
          </div>
        </div>
      </div>

      <AddTestModal />
      <UpdateTestModal />
      <ShareReportModal />
      <UpdateStatusModal />
      <AddNoteModal />
      <DeleteTestModal />
      <NotesDrawer jobsiteId={report?.jobsiteRef?.id} />

      <LoadingScreen show={isLoading} />
    </DashboardLayout>
  );
}
