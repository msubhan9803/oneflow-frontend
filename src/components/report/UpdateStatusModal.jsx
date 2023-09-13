export default function UpdateStatusModal() {
  return (
    <div
      id="repD_updateStatusModal"
      className="modal fade mx-auto"
      data-bs-backdrop="static"
      tabIndex={-1}
      role="dialog"
      aria-labelledby="repD_updateStatusModal"
      aria-hidden="true"
    >
      <div
        className="modal-dialog modal-dialog-centered modal-sm mx-auto"
        role="document"
      >
        <div className="modal-content">
          <div
            className="position-absolute"
            style={{ right: "1.5rem", top: "1.5rem" }}
          >
            <button
              type="button"
              className="btn-close"
              data-bs-dismiss="modal"
              aria-label="Close"
            />
          </div>
          <div className="pt-4">
            <h2 className="fs-1 fw-normal text-center">Update status</h2>
          </div>
          <div className="modal-body">
            <div className="form-floating">
              <select
                name="Update status"
                className="form-select jobsite-select"
                id="cr_status"
              >
                <option selected disabled value>
                  Select status
                </option>
                <option value="PENDING">PENDING</option>
                <option value="COMPLETED">COMPLETED</option>
              </select>
              <label htmlFor="st_selectJobsite">Options</label>
              <span className="invalid-feedback">Field required.</span>
            </div>
          </div>
          <div className="modal-footer justify-content-center p-3">
            <button
              type="button"
              className="btn btn-soft-secondary btn-sm br-100"
              data-bs-dismiss="modal"
            >
              No, cancel
            </button>
            <button type="button" className="btn btn-primary btn-sm br-100">
              Save changes
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
