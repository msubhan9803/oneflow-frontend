export default function UpdateTestModal() {
  return (
    <div
      className="modal fade"
      id="ofRep_updateTestModal"
      data-bs-backdrop="static"
      data-bs-keyboard="false"
      tabIndex={-1}
      aria-labelledby="ofRep_updateTestModal"
      aria-hidden="true"
    >
      <div className="modal-dialog modal-dialog-centered modal-dialog-scrollable">
        <div className="modal-content">
          <div className="modal-header">
            <h1 className="fs-1 fw-normal text-center">Update test</h1>
            <button
              type="button"
              className="btn-close"
              data-bs-dismiss="modal"
              aria-label="Close"
            />
          </div>
          <div className="modal-body">
            <form id="addBackflowTestForm">
              <span className="divider-start text-dark text-uppercase mb-4">
                Device details
              </span>
              {/* DEVICE SERIAL NO. */}
              <div className="form-floating mb-4">
                <input
                  defaultValue="415A1"
                  type="text"
                  name="Device - serial"
                  className="form-control"
                  id="rnt_serialNo"
                  placeholder="Serial no."
                />
                <label htmlFor="rnt_serialNo">Serial no.</label>
                <span className="invalid-feedback">Field required</span>
              </div>
              {/* DEVICE MAKE & MODEL */}
              <div className="row">
                <div className="col-sm-6">
                  <div className="form-floating mb-4">
                    <input
                      defaultValue="FEBCO"
                      type="text"
                      name="Device - make"
                      className="form-control"
                      id="rnt_Make"
                      placeholder="Make"
                    />
                    <label htmlFor="rnt_Make">Make</label>
                  </div>
                </div>
                <div className="col-sm-6">
                  <div className="form-floating mb-4">
                    <input
                      defaultValue="825Y"
                      type="text"
                      name="Device - model"
                      className="form-control"
                      id="rnt_Model"
                      placeholder="Model"
                    />
                    <label htmlFor="rnt_Model">Model</label>
                  </div>
                </div>
              </div>
              {/* DEVICE LOCATION*/}
              <div className="form-floating mb-4">
                <input
                  defaultValue="Basement"
                  type="text"
                  name="Device location on property"
                  className="form-control"
                  id="rnt_DeviceLocation"
                  placeholder="Device location on property"
                />
                <label htmlFor="rnt_DeviceLocation">
                  Device location on property
                </label>
                <span className="invalid-feedback">Field required</span>
              </div>
              {/* TEST STATUS */}
              <div className="col-12 mb-4">
                <div className="form-floating">
                  <select
                    name="Test status"
                    className="form-select county-select"
                    id="rnt_testStatus"
                  >
                    <option disabled value>
                      Select an option
                    </option>
                    <option selected value="PASSED">
                      PASSED
                    </option>
                    <option value="FAILED">FAILED</option>
                  </select>
                  <label htmlFor="rnt_testStatus">Test status</label>
                  <span className="invalid-feedback">Field required</span>
                </div>
              </div>
              {/* NOTES */}
              <div className="col-12 mb-4">
                <div className="form-floating">
                  <textarea
                    name="Notes"
                    className="form-control"
                    placeholder="Enter details here..."
                    id="rnt_reportNotes"
                    style={{ height: 100 }}
                    defaultValue={"This is a note"}
                  />
                  <label htmlFor="rnt_reportNotes">Enter details here...</label>
                </div>
              </div>
              {/* UPLOAD SNAPSHOTS */}
              <div className="col-12 mb-4">
                <div className="d-flex flex-column">
                  <label htmlFor="rnt_attachSnapshots" className="form-label">
                    Upload snapshots (2 max)
                  </label>
                  <input
                    className="form-control form-control-standard"
                    type="file"
                    id="rnt_attachSnapshots"
                  />
                </div>
                <div className="d-flex flex-column mt-4">
                  <div className="snapshot-item mb-2">
                    <span className="text-uppercase fs-6 fw-normal">
                      IMG14245152.jpg
                    </span>
                    <a href="#">
                      <i className="bi bi-x-lg text-danger" />
                    </a>
                  </div>
                  <div className="snapshot-item mb-2">
                    <span className="text-uppercase fs-6 fw-normal">
                      IMG142487152.jpg
                    </span>
                    <a href="#">
                      <i className="bi bi-x-lg text-danger" />
                    </a>
                  </div>
                </div>
              </div>
              <div className="d-grid gap-2">
                <button
                  type="submit"
                  className="btn btn-primary btn-lg fs-4 of-br"
                >
                  Update test <i className="bi-chevron-right button-icon" />
                </button>
              </div>
            </form>
          </div>
        </div>
      </div>
    </div>
  );
}
