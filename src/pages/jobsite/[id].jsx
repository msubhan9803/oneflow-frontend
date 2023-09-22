import CreateNote from "@/components/jobsite/CreateNote";
import DeleteNote from "@/components/jobsite/DeleteNote";
import DashboardLayout from "@/components/layout/dashboard";
import { ROUTES } from "@/lib/constants";
import useAuth from "@/lib/hooks/useAuth";
import useJobsite from "@/lib/jobsite/useJobsite";
import useNotes from "@/lib/jobsite/useNotes";
import { formatDateWithTime } from "@/lib/utils";
import Link from "next/link";
import { useState } from "react";

export default function JobsiteDetails({ id }) {
  const { data: jobsite, isLoading } = useJobsite(id);
  const { data: notes, refetch: refetchNotes } = useNotes(id);
  const [noteId, setNoteId] = useState();

  const { user } = useAuth();

  if (isLoading) {
    return (
      <DashboardLayout title="Jobsite Details - One Flow">
        <div class="d-flex vh-100 justify-content-center align-items-center">
          <div class="spinner-border text-primary" role="status">
            <span class="visually-hidden">Loading...</span>
          </div>
        </div>
      </DashboardLayout>
    );
  }

  return (
    <DashboardLayout title="Jobsite Details - One Flow">
      <div className="content container">
        <div className="row justify-content-center pt-3 d-nones">
          <div className="col-12 col-lg-12">
            <div className="mb-5">
              <Link
                href={ROUTES.jobsites}
                className="btn btn-icon btn-soft-primary rounded-pill fw-bold"
              >
                <i className="bi bi-chevron-left" />
              </Link>
            </div>
            {/* HEADER */}
            <div className="d-flex mb-5 align-items-center justify-content-between">
              <div className="col-10">
                <h1 className="display-3 fw-normal">{jobsite?.name}</h1>
              </div>
              <div>
                <a
                  href="#"
                  className="btn btn-soft-primary br-100 d-none d-sm-block"
                  data-bs-toggle="offcanvas"
                  data-bs-target="#backflowReports"
                  aria-controls="backflowReports"
                >
                  <i className="bi bi-file-check-fill me-2" />
                  View reports
                </a>
                <div>
                  <a
                    href="#"
                    className="btn btn-icon btn-soft-primary rounded-pill d-flex d-sm-none"
                    data-bs-toggle="offcanvas"
                    data-bs-target="#backflowReports"
                    aria-controls="backflowReports"
                  >
                    <i className="bi bi-file-check-fill" />
                  </a>
                </div>
              </div>
            </div>
            <div className="card mb-8">
              <div className="row">
                <div className="col-lg-6 border-right">
                  <div className="card shadow-none border-0 mb-7">
                    {/* Header */}
                    <div className="card-header px-4">
                      <div className="d-flex justify-content-between align-items-center">
                        <h3 className="display-5 mb-0 fw-normal">Backflows</h3>
                      </div>
                    </div>
                    {/* End Header */}
                    {/* Table: PENDING */}
                    <div>
                      <div className="justify-content-between px-4 py-3 align-items-center d-flex gap-2">
                        <div className="col-12">
                          <input
                            id="searchInput"
                            type="text"
                            className="form-control"
                            placeholder="Search..."
                            aria-label="Search users"
                          />
                        </div>
                        {/* <div className="d-flex col-sm-2 col-6 justify-content-end">
                          <a
                            href="#"
                            id="resetBtnTable"
                            className="btn btn-icon btn-soft-danger"
                          >
                            <i className="bi bi-x-lg" />
                          </a>
                        </div> */}
                      </div>
                      <div className="table-responsive">
                        <table className="js-table table table-borderless table-thead-bordered table-nowrap table-align-middle card-table">
                          <thead className="thead-light">
                            <tr>
                              <th data-sort="text" data-sort-state={0}>
                                Serial no.
                                <i className="bi bi-chevron-expand bi-rotate" />
                              </th>
                              <th data-sort="text" data-sort-state={0}>
                                Device info
                                <i className="bi bi-chevron-expand bi-rotate" />
                              </th>
                              <th data-sort="text" data-sort-state={0}>
                                Location
                                <i className="bi bi-chevron-expand bi-rotate" />
                              </th>
                              <th data-sort="text" data-sort-state={0}>
                                Last tested{" "}
                                <i className="bi bi-chevron-expand bi-rotate" />
                              </th>
                            </tr>
                          </thead>
                          <tbody>
                            <tr>
                              <td>
                                <a
                                  href="#"
                                  className="mb-0 text-dark serial-no"
                                  data-bs-toggle="offcanvas"
                                  data-bs-target="#backflowReports"
                                  aria-controls="backflowReports"
                                >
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
                                <p className="table-text">Jul 11 2023</p>
                              </td>
                            </tr>
                            <tr>
                              <td>
                                <a
                                  href="#"
                                  className="mb-0 text-dark serial-no"
                                  data-bs-toggle="offcanvas"
                                  data-bs-target="#backflowReports"
                                  aria-controls="backflowReports"
                                >
                                  30021D
                                </a>
                              </td>
                              <td>
                                {/* MAKE + MODEL */}
                                <div className="d-flex flex-column">
                                  <span className="acc-type-text">
                                    Make &amp; Model
                                  </span>
                                  <span>ANCO - 1123Y</span>
                                </div>
                              </td>
                              <td>
                                <p className="table-text">Kitchen</p>
                              </td>
                              <td>
                                <p className="table-text">Jul 22 2023</p>
                              </td>
                            </tr>
                            <tr>
                              <td>
                                <a
                                  href="#"
                                  className="mb-0 text-dark serial-no"
                                  data-bs-toggle="offcanvas"
                                  data-bs-target="#backflowReports"
                                  aria-controls="backflowReports"
                                >
                                  30021D
                                </a>
                              </td>
                              <td>
                                {/* MAKE + MODEL */}
                                <div className="d-flex flex-column">
                                  <span className="acc-type-text">
                                    Make &amp; Model
                                  </span>
                                  <span>ANCO - 1123Y</span>
                                </div>
                              </td>
                              <td>
                                <p className="table-text">Kitchen</p>
                              </td>
                              <td>
                                <p className="table-text">Jul 22 2023</p>
                              </td>
                            </tr>
                            <tr>
                              <td>
                                <a
                                  href="#"
                                  className="mb-0 text-dark serial-no"
                                  data-bs-toggle="offcanvas"
                                  data-bs-target="#backflowReports"
                                  aria-controls="backflowReports"
                                >
                                  30021D
                                </a>
                              </td>
                              <td>
                                {/* MAKE + MODEL */}
                                <div className="d-flex flex-column">
                                  <span className="acc-type-text">
                                    Make &amp; Model
                                  </span>
                                  <span>ANCO - 1123Y</span>
                                </div>
                              </td>
                              <td>
                                <p className="table-text">Kitchen</p>
                              </td>
                              <td>
                                <p className="table-text">Jul 22 2023</p>
                              </td>
                            </tr>
                            <tr>
                              <td>
                                <a
                                  href="#"
                                  className="mb-0 text-dark serial-no"
                                  data-bs-toggle="offcanvas"
                                  data-bs-target="#backflowReports"
                                  aria-controls="backflowReports"
                                >
                                  30021D
                                </a>
                              </td>
                              <td>
                                {/* MAKE + MODEL */}
                                <div className="d-flex flex-column">
                                  <span className="acc-type-text">
                                    Make &amp; Model
                                  </span>
                                  <span>ANCO - 1123Y</span>
                                </div>
                              </td>
                              <td>
                                <p className="table-text">Kitchen</p>
                              </td>
                              <td>
                                <p className="table-text">Jul 22 2023</p>
                              </td>
                            </tr>
                            <tr>
                              <td>
                                <a
                                  href="#"
                                  className="mb-0 text-dark serial-no"
                                  data-bs-toggle="offcanvas"
                                  data-bs-target="#backflowReports"
                                  aria-controls="backflowReports"
                                >
                                  12AC00
                                </a>
                              </td>
                              <td>
                                {/* MAKE + MODEL */}
                                <div className="d-flex flex-column">
                                  <span className="acc-type-text">
                                    Make &amp; Model
                                  </span>
                                  <span>DODR - 4001Y</span>
                                </div>
                              </td>
                              <td>
                                <p className="table-text">Basement</p>
                              </td>
                              <td>
                                <p className="table-text">Aug 15 2023</p>
                              </td>
                            </tr>
                            <tr>
                              <td>
                                <a
                                  href="#"
                                  className="mb-0 text-dark serial-no"
                                  data-bs-toggle="offcanvas"
                                  data-bs-target="#backflowReports"
                                  aria-controls="backflowReports"
                                >
                                  AD4152
                                </a>
                              </td>
                              <td>
                                {/* MAKE + MODEL */}
                                <div className="d-flex flex-column">
                                  <span className="acc-type-text">
                                    Make &amp; Model
                                  </span>
                                  <span>AGTS - 67182</span>
                                </div>
                              </td>
                              <td>
                                <p className="table-text">Kitchen</p>
                              </td>
                              <td>
                                <p className="table-text">Aug 25 2023</p>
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
                        No data...
                      </p>
                      <div className="d-flex align-items-center justify-content-between pb-3">
                        <span>3 Backflows</span>
                        <nav id="paginationNav" aria-label="Page navigation">
                          <ul className="pagination justify-content-end"></ul>
                        </nav>
                      </div>
                      {/* End Pagination */}
                    </div>
                    {/* End Footer */}
                  </div>
                </div>
                <div className="col-lg-6">
                  <div className="card shadow-none border-0 mb-7">
                    {/* Header */}
                    <div class="card-header px-4">
                      <div class="d-flex justify-content-between align-items-center">
                        <h3 class="display-5 mb-0 fw-normal">Notes</h3>
                        {user?.role === "admin" && (
                          <a
                            href="#"
                            data-bs-toggle="modal"
                            data-bs-target="#of_addNoteModal"
                            class="btn btn-icon btn-sm btn-soft-primary rounded-pill"
                          >
                            <i class="bi bi-plus-lg"></i>
                          </a>
                        )}
                      </div>
                    </div>
                    {/* End Header */}
                    <div className="card-body pt-2 pb-0 px-0">
                      <div className="row">
                        <div className="flex-fill w-100">
                          <div className="note-list px-4 pb-sm-3 pb-4">
                            {notes?.length === 0 && !isLoading && (
                              <div className="note-item">
                                <div className="alert alert-light">
                                  <p className="mb-0">
                                    <i className="bi bi-info-circle me-3" />
                                    {"You don't have any notes."}
                                  </p>
                                </div>
                              </div>
                            )}
                            {notes?.map((note) => (
                              <div
                                className="note-item border-bottom"
                                key={note.id}
                              >
                                <div className="row d-flex justify-content-between">
                                  <div className="col-sm-11 col-11">
                                    <div className="note-header d-flex flex-column mb-2">
                                      <span className="fs-4 fw-normal text-dark">
                                        {formatDateWithTime(note.createdAt)}
                                      </span>
                                    </div>
                                    <p className="note-text">{note.noteText}</p>
                                  </div>
                                  {user?.role === "admin" && (
                                    <div className="col-auto col-1">
                                      <a
                                        href="#"
                                        data-bs-toggle="modal"
                                        data-bs-target="#of_deleteNoteModal"
                                        onClick={() => setNoteId(note.id)}
                                      >
                                        <i className="bi bi-x-lg text-secondary " />
                                      </a>
                                    </div>
                                  )}
                                </div>
                              </div>
                            ))}
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
        {/* End Row */}
      </div>

      <div
        className="offcanvas offcanvas-end reports-drawer"
        datas-bs-backdrop="false"
        tabIndex={-1}
        id="backflowReports"
        aria-labelledby="backflowReportsLabel"
      >
        <div className="offcanvas-header">
          <div>
            <h1 id="offcanvasRightLabel" className="fw-normal mb-1">
              Jobsite reports
            </h1>
          </div>
          <button
            type="button"
            className="btn-close"
            data-bs-dismiss="offcanvas"
            aria-label="Close"
          />
        </div>
        <div className="offcanvas-body">
          <div className="row mb-3">
            <div className="col-12">
              {/* <p class="mb-0">Cost breakdown</p> */}
              <div>
                <div className="table-responsive">
                  <table className="table table-nowrap">
                    <thead>
                      <tr>
                        <th>Report no.</th>
                        <th>Received on</th>
                      </tr>
                    </thead>
                    <tbody>
                      <tr>
                        <th>
                          <a href="#" className="order-no-text">
                            23145678
                          </a>
                        </th>
                        <td>Jul 11 2023</td>
                      </tr>
                      <tr>
                        <th>
                          <a href="#" className="order-no-text">
                            12459001
                          </a>
                        </th>
                        <td>Jul 22 2023</td>
                      </tr>
                      <tr>
                        <th>
                          <a href="#" className="order-no-text">
                            33459001
                          </a>
                        </th>
                        <td>Aug 15 2023</td>
                      </tr>
                    </tbody>
                  </table>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      <div>
        <CreateNote id={id} onSuccess={refetchNotes} />
        {/* DELETE NOTE MODAL */}
        <DeleteNote id={noteId} onSuccess={refetchNotes} />
      </div>
    </DashboardLayout>
  );
}

export const getServerSideProps = (ctx) => ({ props: { id: ctx.params.id } });

JobsiteDetails.auth = true;
