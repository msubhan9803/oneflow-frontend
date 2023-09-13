export default function NotesDrawer() {
  return (
    <div
      className="offcanvas offcanvas-end reports-drawer"
      datas-bs-backdrop="false"
      tabIndex={-1}
      id="reportNotes"
      aria-labelledby="reportNotesLabel"
    >
      <div className="offcanvas-header">
        <div>
          <h1 id="offcanvasRightLabel" className="fw-normal mb-1">
            Notes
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
            <div className="note-item border-bottom">
              <div className="row d-flex justify-content-between">
                <div className="col-sm-10 col-11">
                  <div className="note-header d-flex flex-column mb-2">
                    <span className="fs-4 fw-normal text-dark">
                      Wed, Aug 8 2023 - 05:39PM
                    </span>
                  </div>
                  <p className="note-text">
                    Lorem ipsum dolor sit amet consectetur adipisicing elit.
                    Perspiciatis error, qui reiciendis cumque dolor quam?
                  </p>
                </div>
                <div className="col-auto col-1">
                  <a href="#">
                    <i className="bi bi-trash3 text-secondary" />
                  </a>
                </div>
                <div className="p-3 d-flex align-items-center justify-content-between mt-3 text-intro text-dark badge bg-light">
                  <span>Delete note?</span>
                  <div>
                    <a href="#" className="text-secondary me-3">
                      <i className="bi bi-check-lg text-primary me-1" />
                      YES
                    </a>
                    <a href="#" className="text-secondary">
                      <i className="bi bi-x-lg text-danger me-1" />
                      NO
                    </a>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
