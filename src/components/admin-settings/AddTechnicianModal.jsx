export default function AddTechnicianModal() {
  return (
    <div
      className="modal fade"
      id="as_addTechModal"
      data-bs-backdrop="static"
      data-bs-keyboard="false"
      tabIndex={-1}
      aria-labelledby="as_addTechModal"
      aria-hidden="true"
    >
      <div className="modal-dialog modal-dialog-centered modal-dialog-scrollable">
        <div className="modal-content">
          <div className="modal-header">
            <h1 className="fs-1 fw-normal text-center">Add technician</h1>
            <button
              type="button"
              className="btn-close"
              data-bs-dismiss="modal"
              aria-label="Close"
            />
          </div>
          <div className="modal-body">
            <form id="addTechForm">
              <div className="form-floating mb-4">
                <input
                  defaultValue
                  type="text"
                  name="Technician name"
                  className="form-control"
                  id="as_techName"
                  placeholder="Name"
                />
                <label htmlFor="as_techName">Name</label>
                <span className="invalid-feedback">Field required</span>
              </div>
              <div className="form-floating mb-4">
                <input
                  defaultValue
                  type="text"
                  name="Technician phone"
                  className="form-control tech-phone-js"
                  id="as_techPhone"
                  placeholder="Phone"
                  data-hs-mask-options='{
            "mask": "(000) 000-0000"
          }'
                />
                <label htmlFor="as_techPhone">Phone</label>
                <span className="invalid-feedback">Field required</span>
              </div>
              <div className="d-grid gap-2">
                <button
                  type="submit"
                  className="btn btn-primary btn-lg fs-4 of-br"
                >
                  Save technician
                  <i className="bi-chevron-right button-icon ms-1" />
                </button>
              </div>
            </form>
          </div>
        </div>
      </div>
    </div>
  );
}
