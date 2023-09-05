export default function ConfirmRequestModal({ id }) {
  return (
    <div
      className="offcanvas offcanvas-end confirm-request"
      datas-bs-backdrop="false"
      tabIndex={-1}
      id="confirmRequest"
      aria-labelledby="confirmRequestLabel"
    >
      <div className="offcanvas-header">
        <div>
          <h1 id="offcanvasRightLabel" className="fw-normal mb-1">
            Confirm request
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
        <form id="confirmRequestForm">
          {/* TITLE */}
          <div className="form-floating mb-4">
            <input
              defaultValue="Charlie Harell - (234) 565-8172"
              type="text"
              name="Title"
              className="form-control"
              id="cr_title"
              placeholder="Title"
            />
            <label htmlFor="cr_title">Title</label>
            <span className="invalid-feedback">Field required.</span>
          </div>
          {/* LOCATION */}
          <div className="form-floating mb-4">
            <input
              defaultValue="3500 E Woodbine Rd, Orange CA 92867"
              type="text"
              name="Location"
              className="form-control"
              id="cr_location"
              placeholder="Location"
            />
            <label htmlFor="cr_location">Location</label>
            <span className="invalid-feedback">Field required.</span>
          </div>
          {/* DATES */}
          <span className="divider-start text-dark text-cap mb-4 py-2">
            Dates
          </span>
          <div className="row d-flex">
            {/* START DATE */}
            <div className="col-sm-6 col-12 mb-4">
              <label htmlFor="cr_startDate" className="mb-1">
                Start date
              </label>
              <input
                defaultValue
                type="text"
                name="Service request date"
                className="form-control js-date bg-light"
                id="cr_startDate"
                placeholder="Select date..."
              />
              <span className="invalid-feedback">Field required.</span>
            </div>
            {/* END DATE */}
            <div className="col-sm-6 col-12 mb-4">
              <label htmlFor="cr_endDate" className="mb-1">
                End date
              </label>
              <input
                defaultValue
                type="text"
                name="Service request date"
                className="form-control js-date bg-light"
                id="cr_endDate"
                placeholder="Select date..."
              />
            </div>
            <span className="invalid-feedback">Field required.</span>
          </div>
          {/* TIMES */}
          <span className="divider-start text-dark text-cap mb-4 py-2">
            Time
          </span>
          <div className="row d-flex">
            {/* START TIME */}
            <div className="col-sm-6 col-12 mb-4">
              <label htmlFor="cr_startTime" className="mb-1">
                Start time
              </label>
              <input
                defaultValue
                type="text"
                name="Start time"
                className="form-control js-time"
                id="cr_startTime"
                placeholder="Start time..."
              />
              <span className="invalid-feedback">Field required.</span>
            </div>
            {/* END TIME */}
            <div className="col-sm-6 col-12 mb-4">
              <label htmlFor="cr_endTime" className="mb-1">
                End time
              </label>
              <input
                defaultValue
                type="text"
                name="End time"
                className="form-control js-time"
                id="cr_endTime"
                placeholder="End time..."
                required
              />
              <span className="invalid-feedback">Field required.</span>
            </div>
          </div>
          {/* NOTES */}
          <div className="form-floating mb-4">
            <textarea
              name="Notes"
              className="form-control"
              placeholder="Notes..."
              id="cr_additionalDetails"
              style={{ height: 100 }}
              defaultValue={""}
            />
            <label htmlFor="cr_additionalDetails">Notes...</label>
          </div>
          <a
            href="./of-check-status.html"
            type="submit"
            className="btn btn-large btn-primary br-100"
          >
            <i className="bi bi-check-circle-fill me-1" />
            Schedule request
          </a>
        </form>
      </div>
    </div>
  );
}
