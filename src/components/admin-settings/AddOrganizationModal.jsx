export default function AddOrganizationModal() {
  return (
    <div
      className="modal fade"
      id="as_addOrgModal"
      data-bs-backdrop="static"
      data-bs-keyboard="false"
      tabIndex={-1}
      aria-labelledby="as_addOrgModal"
      aria-hidden="true"
    >
      <div className="modal-dialog modal-dialog-centered modal-dialog-scrollable">
        <div className="modal-content">
          <div className="modal-header">
            <h1 className="fs-1 fw-normal text-center">Add organization</h1>
            <button
              type="button"
              className="btn-close"
              data-bs-dismiss="modal"
              aria-label="Close"
            />
          </div>
          <div className="modal-body">
            <form id="addOrgForm">
              <div className="form-floating mb-4">
                <input
                  defaultValue
                  type="text"
                  name="Organization name"
                  className="form-control"
                  id="as_orgName"
                  placeholder="Name"
                />
                <label htmlFor="as_orgName">Name</label>
                <span className="invalid-feedback">Field required</span>
              </div>
              <div className="form-floating mb-4">
                <input
                  defaultValue
                  type="text"
                  name="Organization address"
                  className="form-control"
                  id="as_orgAddress"
                  placeholder="Address"
                />
                <label htmlFor="as_orgAddress">Address</label>
                <span className="invalid-feedback">Field required</span>
              </div>
              <div className="form-floating mb-4">
                <input
                  defaultValue
                  type="email"
                  name="Organization email"
                  className="form-control"
                  id="as_orgEmail"
                  placeholder="Email"
                />
                <label htmlFor="as_orgEmail">Email</label>
                <span className="invalid-feedback">Field required</span>
              </div>
              <div className="form-floating mb-4">
                <input
                  defaultValue
                  type="text"
                  name="Organization phone"
                  className="form-control org-phone-js"
                  id="as_orgPhone"
                  placeholder="Phone"
                  data-hs-mask-options='{
            "mask": "(000) 000-0000"
          }'
                />
                <label htmlFor="as_orgPhone">Phone</label>
                <span className="invalid-feedback">Field required</span>
              </div>
              <div className="d-grid gap-2">
                <button
                  type="submit"
                  className="btn btn-primary btn-lg fs-4 of-br"
                >
                  Save organization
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
