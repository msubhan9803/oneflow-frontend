export default function AddCountyModal() {
  return (
    <div
      className="modal fade"
      id="as_addCountyModal"
      data-bs-backdrop="static"
      data-bs-keyboard="false"
      tabIndex={-1}
      aria-labelledby="as_addCountyModal"
      aria-hidden="true"
    >
      <div className="modal-dialog modal-dialog-centered modal-dialog-scrollable">
        <div className="modal-content">
          <div className="modal-header">
            <h1 className="fs-1 fw-normal text-center">Add county</h1>
            <button
              type="button"
              className="btn-close"
              data-bs-dismiss="modal"
              aria-label="Close"
            />
          </div>
          <div className="modal-body">
            <form id="addCountyForm">
              <div className="form-floating mb-4">
                <input
                  defaultValue
                  type="text"
                  name="County name"
                  className="form-control"
                  id="as_countyName"
                  placeholder="Serial no."
                />
                <label htmlFor="as_countyName">County name</label>
                <span className="invalid-feedback">Field required</span>
              </div>
              <div className="d-grid gap-2">
                <button
                  type="submit"
                  className="btn btn-primary btn-lg fs-4 of-br me-1"
                >
                  Save <i className="bi-chevron-right button-icon" />
                </button>
              </div>
            </form>
          </div>
        </div>
      </div>
    </div>
  );
}
