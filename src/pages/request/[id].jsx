import DashboardLayout from "@/components/layout/dashboard";
import { ROUTES } from "@/lib/constants";
import useAuth from "@/lib/hooks/useAuth";
import Link from "next/link";

export default function RequestDetails() {
  const { role } = useAuth();

  const isAdmin = role === "admin";

  return (
    <DashboardLayout title="Request Details - One Flow">
      <div className="content container">
        <div className="row justify-content-center">
          <div className="col-lg-10 col-12">
            {/* HEADER */}
            <div className="d-flex mb-3 mb-sm-5 align-items-center justify-content-between pb-5 border-bottom border-dark-gray">
              <Link
                href={ROUTES.requests}
                className="btn btn-icon btn-primary me-3 rounded-pill fw-bold"
              >
                <i className="bi bi-chevron-left" />
              </Link>
              <Link
                href={isAdmin ? "#" : ROUTES.check_status}
                className="btn btn-soft-primary br-100"
                data-bs-toggle="offcanvas"
                data-bs-target="#confirmRequest"
                aria-controls="confirmRequest"
              >
                {isAdmin ? (
                  <>
                    <i className="bi bi-check-circle-fill me-1" />
                    Confirm request
                  </>
                ) : (
                  <>
                    <i className="bi bi-info-circle me-1"></i> Check status
                  </>
                )}
              </Link>
            </div>
            <div className="col-12">
              <div className="row justify-content-between">
                <div className="col-lg-6 col-sm-4 col-12 mb-4">
                  <span className="text-intro text-uppercase text-dark">
                    Request no.
                  </span>
                  <h1 className="display-3 mb-3 text-dark fw-light">
                    OF#11012453
                  </h1>
                  <span className="badge bg-soft-secondary rounded-pill status-badge text-dark fw-normal">
                    Pending
                  </span>
                </div>
                <div className="col-lg-6 col-sm-6 col-12 mb-4 text-sm-end text-start">
                  <div className="mb-3">
                    <span className="text-intro text-uppercase text-dark">
                      Service Address
                    </span>
                    <h3 className="display-5 mb-0 text-dark fw-light">
                      3500 E Woodbine Rd, Orange CA 92867
                    </h3>
                  </div>
                  {isAdmin && (
                    <div className="d-flex align-items-center justify-content-lg-end">
                      <a
                        href="#"
                        className="btn btn-sm btn-soft-secondary br-100 text-uppercase"
                        data-bs-toggle="modal"
                        data-bs-target="#rd_updateStatusModal"
                      >
                        Update Status <i className="bi bi-chevron-down ms-3" />
                      </a>
                      <div className="dropdown">
                        <a
                          href="#"
                          className="ms-2 btn btn-icon btn-primary br-100 btn-sm dropdown-toggle"
                          id="moreActions"
                          data-bs-toggle="dropdown"
                          aria-expanded="false"
                        >
                          <i className="bi bi-three-dots" />
                        </a>
                        <div
                          className="dropdown-menu dropdown-menu-end mt-1"
                          aria-labelledby="dropdownMenuButtonWithIcon"
                        >
                          <a
                            className="dropdown-item"
                            href="#"
                            data-bs-toggle="modal"
                            data-bs-target="#rd_tripFeeModal"
                          >
                            <i className="bi-car-front dropdown-item-icon" />{" "}
                            Apply trip fee
                          </a>
                          <a
                            className="dropdown-item"
                            href="#"
                            data-bs-toggle="modal"
                            data-bs-target="#rd_addTestsModal"
                          >
                            <i className="bi-plus-lg dropdown-item-icon" /> Add
                            extra tests
                          </a>
                        </div>
                      </div>
                    </div>
                  )}
                </div>
              </div>
            </div>
            {/*  1 CONTACT DETAILS */}
            <div className="col-12 mb-5">
              <div className="card of-br">
                <div className="card-header">
                  <div className="d-flex align-items-center justify-content-between">
                    <div className="d-flex align-items-center">
                      <span className="rd-number me-3 bg-soft-primary p-0">
                        1
                      </span>
                      <span className="fs-3 text-dark">Contact details</span>
                    </div>
                  </div>
                </div>
                {/* Header */}
                <div className="card-body">
                  {/* CONTACT DETAILS */}
                  <div>
                    <div className="row mb-2">
                      <div className="col-sm-6">
                        <p className="details-label mb-0">
                          Primary contact name
                        </p>
                      </div>
                      <div className="col-sm-6">
                        <p className="details-value">Charlie Harrell</p>
                      </div>
                    </div>
                    <div className="row mb-2">
                      <div className="col-sm-6">
                        <p className="details-label mb-0">Email address</p>
                      </div>
                      <div className="col-sm-6">
                        <p className="details-value">charlieh@gmail.com</p>
                      </div>
                    </div>
                    <div className="row mb-2">
                      <div className="col-sm-6">
                        <p className="details-label mb-0">Phone no.</p>
                      </div>
                      <div className="col-sm-6">
                        <p className="details-value">(234) 565-8172</p>
                      </div>
                    </div>
                  </div>
                </div>
                {/* End Header */}
              </div>
            </div>
            {/*  2 SERVICE REQUESTS DETAILS */}
            <div className="col-12 mb-5">
              <div className="card of-br">
                <div className="card-header">
                  <div className="d-flex align-items-center justify-content-between">
                    <div className="d-flex align-items-center">
                      <span className="rd-number me-3 bg-soft-primary p-0">
                        2
                      </span>
                      <span className="fs-3 text-dark">Service details</span>
                    </div>
                  </div>
                </div>
                {/* Header */}
                <div className="card-body">
                  <div>
                    <div className="row mb-2">
                      <div className="col-sm-6">
                        <p className="details-label mb-0">County</p>
                      </div>
                      <div className="col-sm-6">
                        <p className="details-value">Orange</p>
                      </div>
                    </div>
                    <div className="row mb-2">
                      <div className="col-sm-6">
                        <p className="details-label mb-0">Requested date</p>
                      </div>
                      <div className="col-sm-6">
                        <p className="details-value">Aug 23, 2023</p>
                      </div>
                    </div>
                    <div className="row mb-2">
                      <div className="col-sm-6">
                        <p className="details-label mb-0">Requested time</p>
                      </div>
                      <div className="col-sm-6">
                        <p className="details-value">10:00AM</p>
                      </div>
                    </div>
                    <div className="row mb-2">
                      <div className="col-sm-6">
                        <p className="details-label mb-0">No. of backflows</p>
                      </div>
                      <div className="col-sm-6">
                        <p className="details-value">3</p>
                      </div>
                    </div>
                    <div className="row mb-2">
                      <div className="col-sm-6">
                        <p className="details-label mb-0">Attached report</p>
                      </div>
                      <div className="col-sm-6">
                        <p className="details-value">
                          <a
                            className="text-dark text-decoration-underline"
                            href="#"
                          >
                            View
                          </a>
                        </p>
                      </div>
                    </div>
                    <div className="row mb-2">
                      <div className="col-sm-6">
                        <p className="details-label mb-0">
                          New installation/replacement?
                        </p>
                      </div>
                      <div className="col-sm-6">
                        <p className="details-value">Yes</p>
                      </div>
                    </div>
                  </div>
                  <span className="divider-start text-dark h3 fw-light mb-4 py-3">
                    Accessibility details
                  </span>
                  <div>
                    {/* LOCKED BACKFLOWS? */}
                    <div className="row mb-2">
                      <div className="col-sm-6">
                        <p className="details-label mb-0">
                          Any locked backflow(s)?
                        </p>
                      </div>
                      <div className="col-sm-6">
                        <p className="details-value">Yes</p>
                      </div>
                    </div>
                    {/* LOCKED BACKFLOWS? */}
                    <div className="row mb-2">
                      <div className="col-sm-6">
                        <p className="details-label mb-0">
                          Any locked backflow(s) inside the building?
                        </p>
                      </div>
                      <div className="col-sm-6">
                        <p className="details-value">Yes</p>
                      </div>
                    </div>
                    {/* LOCKED BACKFLOWS? */}
                    <div className="row mb-2">
                      <div className="col-sm-6">
                        <p className="details-label mb-0">
                          Any locked backflow(s) requiring onsite staff to
                          access?
                        </p>
                      </div>
                      <div className="col-sm-6">
                        <p className="details-value">No</p>
                      </div>
                    </div>
                  </div>
                  <span className="divider-start text-dark h3 fw-light mb-4 py-3">
                    If testing fireline
                  </span>
                  <div>
                    {/* LOCKED BACKFLOWS? */}
                    <div className="row mb-2">
                      <div className="col-sm-6">
                        <p className="details-label mb-0">Is there an alarm?</p>
                      </div>
                      <div className="col-sm-6">
                        <p className="details-value">Yes</p>
                      </div>
                    </div>
                    {/* LOCKED BACKFLOWS? */}
                    <div className="row mb-2">
                      <div className="col-sm-6">
                        <p className="details-label mb-0">
                          Do you know how to put it into test mode?
                        </p>
                      </div>
                      <div className="col-sm-6">
                        <p className="details-value">Yes</p>
                      </div>
                    </div>
                  </div>
                  <span className="divider-start text-dark h3 fw-light mb-4 py-3" />
                  <div>
                    {/* ADDITIONAL INFO */}
                    <div className="row mb-2">
                      <div className="col-sm-6">
                        <p className="details-label mb-0">
                          Additional instructions
                        </p>
                      </div>
                      <div className="col-sm-5">
                        <p className="details-value">{`Check in with Kyle at the front desk. he will take you to the backflow
                    room. If he's not there, call him at 734-562-8811`}</p>
                      </div>
                    </div>
                  </div>
                </div>
                {/* End Header */}
              </div>
            </div>
            {/*  3 COST DETAILS */}
            <div className="col-12 mb-5">
              <div className="card of-br">
                <div className="card-header">
                  <div className="d-flex align-items-center justify-content-between">
                    <div className="d-flex align-items-center">
                      <span className="rd-number me-3 bg-soft-primary p-0">
                        3
                      </span>
                      <span className="fs-3 text-dark">Cost summary</span>
                    </div>
                  </div>
                </div>
                {/* Header */}
                <div className="card-body">
                  {/* COST DETAILS */}
                  <div className="row">
                    {/* COST SUMMARY DETAILS */}
                    {/* NO. OF BACKFLOWS */}
                    <div className="d-flex flex-column flex-lg-row justify-content-sm-between mb-sm-2 mb-3">
                      {/* Left: Fee desciption */}
                      <div>
                        <p className="details-label mb-0">
                          No. of backflow tests: (x3)
                        </p>
                      </div>
                      {/* Right: Fees */}
                      <div>
                        <span className="fs-3 text-dark fee">$252.00</span>
                      </div>
                    </div>
                    {/* RUSH/EMERGENCY FEE */}
                    <div className="d-flex flex-column flex-lg-row justify-content-sm-between mb-sm-2 mb-3">
                      {/* Left: Fee desciption */}
                      <div>
                        <p className="details-label mb-0">Rush/emergency fee</p>
                        <span className="text-small text-uppercase">
                          The service request date is less than 48 Hours
                        </span>
                      </div>
                      {/* Right: Fees */}
                      <div>
                        <span className="fs-3 text-dark fee">$135.00</span>
                      </div>
                    </div>
                    {/* TAXES */}
                    <div className="d-flex flex-column flex-lg-row justify-content-sm-between mb-sm-2 mb-3">
                      {/* Left: Fee desciption */}
                      <div>
                        <p className="details-label mb-0">Taxes</p>
                      </div>
                      {/* Right: Fees */}
                      <div>
                        <span className="fs-3 text-dark fee">$5.33</span>
                      </div>
                    </div>
                    {/* SERVICE FEE */}
                    <div className="d-flex flex-column flex-lg-row justify-content-sm-between mb-sm-2 mb-3">
                      {/* Left: Fee desciption */}
                      <div>
                        <p className="details-label mb-0">Service fee</p>
                      </div>
                      {/* Right: Fees */}
                      <div>
                        <span className="fs-3 text-dark fee">$2.50</span>
                      </div>
                    </div>
                    {/* TOTAL FEES*/}
                    <div className="d-flex flex-column flex-lg-row justify-content-sm-between mb-sm-2 mb-3">
                      {/* Left: Fee desciption */}
                      <div>
                        <p className="fw-normal fs-3 text-dark mb-0">Total</p>
                      </div>
                      {/* Right: Fees */}
                      <div>
                        <p className="fs-3 text-dark fee">$394.83</p>
                      </div>
                    </div>
                    {/* COST SUMMARY DETAILS */}
                  </div>
                </div>
                {/* End Header */}
              </div>
            </div>
            {/*  4 CUSTOMER */}
            <div className="col-12 mb-7">
              <div className="card of-br">
                <div className="card-header">
                  <div className="d-flex align-items-center justify-content-between">
                    <div className="d-flex align-items-center">
                      <span className="rd-number me-3 bg-soft-primary p-0">
                        4
                      </span>
                      <span className="fs-3 text-dark">Request log</span>
                    </div>
                  </div>
                </div>
                {/* Header */}
                <div className="card-body">
                  {/* COST DETAILS */}
                  <div className="row">
                    {Array.from({ length: 3 }).map((_, i) => (
                      <div
                        className="d-flex align-items-center justify-content-between mb-4"
                        key={i}
                      >
                        <div className="d-flex flex-column">
                          <span className="text-intro text-uppercase text-black">
                            Charged customer for aditional tests
                          </span>
                          <span className="fs-6 fw-light text-uppercase">
                            3 Tests - $207.00
                          </span>
                        </div>
                        <div className="d-flex flex-column text-end">
                          {isAdmin && (
                            <span className="text-intro text-uppercase text-black">
                              John Stoeckel
                            </span>
                          )}
                          <span className="fs-6 fw-light text-uppercase">
                            Aug 25, 2023 - 2:37PM
                          </span>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
                {/* End Header */}
              </div>
            </div>
          </div>
        </div>
      </div>

      <div>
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
                  of_required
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
                  of_required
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
                    of_required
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
                    of_required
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
                    of_required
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
        {/* MODALS */}
        <div
          id="rd_tripFeeModal"
          className="modal fade mx-auto"
          data-bs-backdrop="static"
          tabIndex={-1}
          role="dialog"
          aria-labelledby="rd_tripFeeModal"
          aria-hidden="true"
        >
          <div
            className="modal-dialog modal-dialog-centered modal-sm mx-auto"
            role="document"
          >
            <div className="modal-content text-center">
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
                <h2 className="fs-1 fw-normal text-center">Apply a trip fee</h2>
              </div>
              <div className="modal-body">
                <img src="./assets/img/icons/alert.svg" className="mb-4 w-25" />
                <p className="fw-normal">
                  Charge Charlie Harrell a trip fee of $50.00?
                </p>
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
                  Yes, charge
                </button>
              </div>
            </div>
          </div>
        </div>
        <div
          id="rd_addTestsModal"
          className="modal fade mx-auto"
          data-bs-backdrop="static"
          tabIndex={-1}
          role="dialog"
          aria-labelledby="rd_addTestsModal"
          aria-hidden="true"
        >
          <div
            className="modal-dialog modal-dialog-centered modal-sm mx-auto"
            role="document"
          >
            <div className="modal-content text-center">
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
                <h2 className="fs-1 fw-normal text-center">Additional tests</h2>
                <p>Enter the amount below</p>
              </div>
              <div className="modal-body">
                <div className="quantity-counter">
                  <div className="js-quantity-counter row align-items-start">
                    <div className="col text-start">
                      <span className="d-block small">No. of backflows</span>
                      <input
                        className="js-result form-control form-control-quantity-counter"
                        min={1}
                        max={5}
                        type="number"
                        defaultValue={1}
                        of_required
                      />
                    </div>
                    {/* End Col */}
                    <div className="col-auto">
                      <a
                        className="js-minus btn btn-outline-secondary btn-xs btn-icon rounded-circle"
                        href="javascript:;"
                      >
                        <i className="bi bi-dash-lg" />
                      </a>
                      <a
                        className="js-plus btn btn-outline-secondary btn-xs btn-icon rounded-circle"
                        href="javascript:;"
                      ></a>
                      <div
                        className="offcanvas offcanvas-end confirm-request"
                        datas-bs-backdrop="false"
                        tabIndex={-1}
                        id="confirmRequest"
                        aria-labelledby="confirmRequestLabel"
                      >
                        <a
                          className="js-plus btn btn-outline-secondary btn-xs btn-icon rounded-circle"
                          href="javascript:;"
                        >
                          <div className="offcanvas-header">
                            <div>
                              <h1
                                id="offcanvasRightLabel"
                                className="fw-normal mb-1"
                              >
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
                        </a>
                        <div className="offcanvas-body">
                          <a
                            className="js-plus btn btn-outline-secondary btn-xs btn-icon rounded-circle"
                            href="javascript:;"
                          ></a>
                          <form id="confirmRequestForm">
                            <a
                              className="js-plus btn btn-outline-secondary btn-xs btn-icon rounded-circle"
                              href="javascript:;"
                            >
                              {/* TITLE */}
                              <div className="form-floating mb-4">
                                <input
                                  defaultValue="Charlie Harell - (234) 565-8172"
                                  type="text"
                                  name="Title"
                                  className="form-control"
                                  id="cr_title"
                                  placeholder="Title"
                                  of_required
                                />
                                <label htmlFor="cr_title">Title</label>
                                <span className="invalid-feedback">
                                  Field required.
                                </span>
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
                                  of_required
                                />
                                <label htmlFor="cr_location">Location</label>
                                <span className="invalid-feedback">
                                  Field required.
                                </span>
                              </div>
                              {/* DATES */}
                              <span className="divider-start text-dark text-cap mb-4 py-2">
                                Dates
                              </span>
                              <div className="row d-flex">
                                {/* START DATE */}
                                <div className="col-sm-6 col-12 mb-4">
                                  <label
                                    htmlFor="cr_startDate"
                                    className="mb-1"
                                  >
                                    Start date
                                  </label>
                                  <input
                                    defaultValue
                                    type="text"
                                    name="Service request date"
                                    className="form-control js-date bg-light"
                                    id="cr_startDate"
                                    placeholder="Select date..."
                                    of_required
                                  />
                                  <span className="invalid-feedback">
                                    Field required.
                                  </span>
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
                                    of_required
                                  />
                                </div>
                                <span className="invalid-feedback">
                                  Field required.
                                </span>
                              </div>
                              {/* TIMES */}
                              <span className="divider-start text-dark text-cap mb-4 py-2">
                                Time
                              </span>
                              <div className="row d-flex">
                                {/* START TIME */}
                                <div className="col-sm-6 col-12 mb-4">
                                  <label
                                    htmlFor="cr_startTime"
                                    className="mb-1"
                                  >
                                    Start time
                                  </label>
                                  <input
                                    defaultValue
                                    type="text"
                                    name="Start time"
                                    className="form-control js-time"
                                    id="cr_startTime"
                                    placeholder="Start time..."
                                    of_required
                                  />
                                  <span className="invalid-feedback">
                                    Field required.
                                  </span>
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
                                  <span className="invalid-feedback">
                                    Field required.
                                  </span>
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
                                <label htmlFor="cr_additionalDetails">
                                  Notes...
                                </label>
                              </div>
                            </a>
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
                      {/* MODALS */}
                      <div
                        id="rd_tripFeeModal"
                        className="modal fade mx-auto"
                        data-bs-backdrop="static"
                        tabIndex={-1}
                        role="dialog"
                        aria-labelledby="rd_tripFeeModal"
                        aria-hidden="true"
                      >
                        <div
                          className="modal-dialog modal-dialog-centered modal-sm mx-auto"
                          role="document"
                        >
                          <div className="modal-content text-center">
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
                              <h2 className="fs-1 fw-normal text-center">
                                Apply a trip fee
                              </h2>
                            </div>
                            <div className="modal-body">
                              <img
                                src="./assets/img/icons/alert.svg"
                                className="mb-4 w-25"
                              />
                              <p className="fw-normal">
                                Charge Charlie Harrell a trip fee of $50.00?
                              </p>
                            </div>
                            <div className="modal-footer justify-content-center p-3">
                              <button
                                type="button"
                                className="btn btn-soft-secondary btn-sm br-100"
                                data-bs-dismiss="modal"
                              >
                                No, cancel
                              </button>
                              <button
                                type="button"
                                className="btn btn-primary btn-sm br-100"
                              >
                                Yes, charge
                              </button>
                            </div>
                          </div>
                        </div>
                      </div>
                      <div
                        id="rd_addTestsModal"
                        className="modal fade mx-auto"
                        data-bs-backdrop="static"
                        tabIndex={-1}
                        role="dialog"
                        aria-labelledby="rd_addTestsModal"
                        aria-hidden="true"
                      >
                        <div
                          className="modal-dialog modal-dialog-centered modal-sm mx-auto"
                          role="document"
                        >
                          <div className="modal-content text-center">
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
                              <h2 className="fs-1 fw-normal text-center">
                                Additional tests
                              </h2>
                              <p>Enter the amount below</p>
                            </div>
                            <div className="modal-body">
                              <div className="quantity-counter">
                                <div className="js-quantity-counter row align-items-start">
                                  <div className="col text-start">
                                    <span className="d-block small">
                                      No. of backflows
                                    </span>
                                    <input
                                      className="js-result form-control form-control-quantity-counter"
                                      min={1}
                                      max={5}
                                      type="number"
                                      defaultValue={1}
                                      of_required
                                    />
                                  </div>
                                  {/* End Col */}
                                  <div className="col-auto">
                                    <a
                                      className="js-minus btn btn-outline-secondary btn-xs btn-icon rounded-circle"
                                      href="javascript:;"
                                    >
                                      <i className="bi bi-dash-lg" />
                                    </a>
                                    <a
                                      className="js-plus btn btn-outline-secondary btn-xs btn-icon rounded-circle"
                                      href="javascript:;"
                                    >
                                      <i className="bi bi-plus-lg" />
                                    </a>
                                    <div
                                      className="offcanvas offcanvas-end confirm-request"
                                      datas-bs-backdrop="false"
                                      tabIndex={-1}
                                      id="confirmRequest"
                                      aria-labelledby="confirmRequestLabel"
                                    >
                                      <a
                                        className="js-plus btn btn-outline-secondary btn-xs btn-icon rounded-circle"
                                        href="javascript:;"
                                      >
                                        <div className="offcanvas-header">
                                          <div>
                                            <h1
                                              id="offcanvasRightLabel"
                                              className="fw-normal mb-1"
                                            >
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
                                      </a>
                                      <div className="offcanvas-body">
                                        <a
                                          className="js-plus btn btn-outline-secondary btn-xs btn-icon rounded-circle"
                                          href="javascript:;"
                                        ></a>
                                        <form id="confirmRequestForm">
                                          <a
                                            className="js-plus btn btn-outline-secondary btn-xs btn-icon rounded-circle"
                                            href="javascript:;"
                                          >
                                            {/* TITLE */}
                                            <div className="form-floating mb-4">
                                              <input
                                                defaultValue="Charlie Harell - (234) 565-8172"
                                                type="text"
                                                name="Title"
                                                className="form-control"
                                                id="cr_title"
                                                placeholder="Title"
                                                of_required
                                              />
                                              <label htmlFor="cr_title">
                                                Title
                                              </label>
                                              <span className="invalid-feedback">
                                                Field required.
                                              </span>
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
                                                of_required
                                              />
                                              <label htmlFor="cr_location">
                                                Location
                                              </label>
                                              <span className="invalid-feedback">
                                                Field required.
                                              </span>
                                            </div>
                                            {/* DATES */}
                                            <span className="divider-start text-dark text-cap mb-4 py-2">
                                              Dates
                                            </span>
                                            <div className="row d-flex">
                                              {/* START DATE */}
                                              <div className="col-sm-6 col-12 mb-4">
                                                <label
                                                  htmlFor="cr_startDate"
                                                  className="mb-1"
                                                >
                                                  Start date
                                                </label>
                                                <input
                                                  defaultValue
                                                  type="text"
                                                  name="Service request date"
                                                  className="form-control js-date bg-light"
                                                  id="cr_startDate"
                                                  placeholder="Select date..."
                                                  of_required
                                                />
                                                <span className="invalid-feedback">
                                                  Field required.
                                                </span>
                                              </div>
                                              {/* END DATE */}
                                              <div className="col-sm-6 col-12 mb-4">
                                                <label
                                                  htmlFor="cr_endDate"
                                                  className="mb-1"
                                                >
                                                  End date
                                                </label>
                                                <input
                                                  defaultValue
                                                  type="text"
                                                  name="Service request date"
                                                  className="form-control js-date bg-light"
                                                  id="cr_endDate"
                                                  placeholder="Select date..."
                                                  of_required
                                                />
                                              </div>
                                              <span className="invalid-feedback">
                                                Field required.
                                              </span>
                                            </div>
                                            {/* TIMES */}
                                            <span className="divider-start text-dark text-cap mb-4 py-2">
                                              Time
                                            </span>
                                            <div className="row d-flex">
                                              {/* START TIME */}
                                              <div className="col-sm-6 col-12 mb-4">
                                                <label
                                                  htmlFor="cr_startTime"
                                                  className="mb-1"
                                                >
                                                  Start time
                                                </label>
                                                <input
                                                  defaultValue
                                                  type="text"
                                                  name="Start time"
                                                  className="form-control js-time"
                                                  id="cr_startTime"
                                                  placeholder="Start time..."
                                                  of_required
                                                />
                                                <span className="invalid-feedback">
                                                  Field required.
                                                </span>
                                              </div>
                                              {/* END TIME */}
                                              <div className="col-sm-6 col-12 mb-4">
                                                <label
                                                  htmlFor="cr_endTime"
                                                  className="mb-1"
                                                >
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
                                                <span className="invalid-feedback">
                                                  Field required.
                                                </span>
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
                                              <label htmlFor="cr_additionalDetails">
                                                Notes...
                                              </label>
                                            </div>
                                          </a>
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
                                    {/* MODALS */}
                                    <div
                                      id="rd_tripFeeModal"
                                      className="modal fade mx-auto"
                                      data-bs-backdrop="static"
                                      tabIndex={-1}
                                      role="dialog"
                                      aria-labelledby="rd_tripFeeModal"
                                      aria-hidden="true"
                                    >
                                      <div
                                        className="modal-dialog modal-dialog-centered modal-sm mx-auto"
                                        role="document"
                                      >
                                        <div className="modal-content text-center">
                                          <div
                                            className="position-absolute"
                                            style={{
                                              right: "1.5rem",
                                              top: "1.5rem",
                                            }}
                                          >
                                            <button
                                              type="button"
                                              className="btn-close"
                                              data-bs-dismiss="modal"
                                              aria-label="Close"
                                            />
                                          </div>
                                          <div className="pt-4">
                                            <h2 className="fs-1 fw-normal text-center">
                                              Apply a trip fee
                                            </h2>
                                          </div>
                                          <div className="modal-body">
                                            <img
                                              src="./assets/img/icons/alert.svg"
                                              className="mb-4 w-25"
                                            />
                                            <p className="fw-normal">
                                              Charge Charlie Harrell a trip fee
                                              of $50.00?
                                            </p>
                                          </div>
                                          <div className="modal-footer justify-content-center p-3">
                                            <button
                                              type="button"
                                              className="btn btn-soft-secondary btn-sm br-100"
                                              data-bs-dismiss="modal"
                                            >
                                              No, cancel
                                            </button>
                                            <button
                                              type="button"
                                              className="btn btn-primary btn-sm br-100"
                                            >
                                              Yes, charge
                                            </button>
                                          </div>
                                        </div>
                                      </div>
                                    </div>
                                    <div
                                      id="rd_addTestsModal"
                                      className="modal fade mx-auto"
                                      data-bs-backdrop="static"
                                      tabIndex={-1}
                                      role="dialog"
                                      aria-labelledby="rd_addTestsModal"
                                      aria-hidden="true"
                                    >
                                      <div
                                        className="modal-dialog modal-dialog-centered modal-sm mx-auto"
                                        role="document"
                                      >
                                        <div className="modal-content text-center">
                                          <div
                                            className="position-absolute"
                                            style={{
                                              right: "1.5rem",
                                              top: "1.5rem",
                                            }}
                                          >
                                            <button
                                              type="button"
                                              className="btn-close"
                                              data-bs-dismiss="modal"
                                              aria-label="Close"
                                            />
                                          </div>
                                          <div className="pt-4">
                                            <h2 className="fs-1 fw-normal text-center">
                                              Additional tests
                                            </h2>
                                            <p>Enter the amount below</p>
                                          </div>
                                          <div className="modal-body">
                                            <div className="quantity-counter">
                                              <div className="js-quantity-counter row align-items-start">
                                                <div className="col text-start">
                                                  <span className="d-block small">
                                                    No. of backflows
                                                  </span>
                                                  <input
                                                    className="js-result form-control form-control-quantity-counter"
                                                    min={1}
                                                    max={5}
                                                    type="number"
                                                    defaultValue={1}
                                                    of_required
                                                  />
                                                </div>
                                                {/* End Col */}
                                                <div className="col-auto">
                                                  <a
                                                    className="js-minus btn btn-outline-secondary btn-xs btn-icon rounded-circle"
                                                    href="javascript:;"
                                                  >
                                                    <i className="bi bi-dash-lg" />
                                                  </a>
                                                  <a
                                                    className="js-plus btn btn-outline-secondary btn-xs btn-icon rounded-circle"
                                                    href="javascript:;"
                                                  >
                                                    <i className="bi bi-plus-lg" />
                                                  </a>
                                                </div>
                                                {/* End Col */}
                                              </div>
                                              {/* End Row */}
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
                                            <button
                                              type="button"
                                              className="btn btn-primary btn-sm br-100"
                                            >
                                              Yes, add
                                            </button>
                                          </div>
                                        </div>
                                      </div>
                                    </div>
                                    <div
                                      id="rd_updateStatusModal"
                                      className="modal fade mx-auto"
                                      data-bs-backdrop="static"
                                      tabIndex={-1}
                                      role="dialog"
                                      aria-labelledby="rd_updateStatusModal"
                                      aria-hidden="true"
                                    >
                                      <div
                                        className="modal-dialog modal-dialog-centered modal-sm mx-auto"
                                        role="document"
                                      >
                                        <div className="modal-content">
                                          <div
                                            className="position-absolute"
                                            style={{
                                              right: "1.5rem",
                                              top: "1.5rem",
                                            }}
                                          >
                                            <button
                                              type="button"
                                              className="btn-close"
                                              data-bs-dismiss="modal"
                                              aria-label="Close"
                                            />
                                          </div>
                                          <div className="pt-4">
                                            <h2 className="fs-1 fw-normal text-center">
                                              Update status
                                            </h2>
                                          </div>
                                          <div className="modal-body">
                                            <div className="form-floating">
                                              <select
                                                name="Update status"
                                                className="js-select form-select jobsite-select"
                                                id="cr_status"
                                                autoComplete="off"
                                                data-hs-tom-select-options='{
"placeholder": "Status",
"hideSearch": true
}'
                                              >
                                                <option selected disabled value>
                                                  Status
                                                </option>
                                                <option value="PENDING">
                                                  PENDING
                                                </option>
                                                <option value="SCHEDULED">
                                                  SCHEDULED
                                                </option>
                                                <option value="MORE TESTS REQUIRED">
                                                  MORE TESTS REQUIRED
                                                </option>
                                                <option value="COMPLETED">
                                                  COMPLETED
                                                </option>
                                                <option value="NOT AVAILABLE">
                                                  NOT AVAILABLE
                                                </option>
                                              </select>
                                              <label htmlFor="st_selectJobsite">
                                                Jobsite
                                              </label>
                                              <span className="invalid-feedback">
                                                Field required.
                                              </span>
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
                                            <button
                                              type="button"
                                              className="btn btn-primary btn-sm br-100"
                                            >
                                              Save changes
                                            </button>
                                          </div>
                                        </div>
                                      </div>
                                    </div>
                                    {/* End MODALS */}
                                  </div>
                                  {/* End Col */}
                                </div>
                                {/* End Row */}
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
                              <button
                                type="button"
                                className="btn btn-primary btn-sm br-100"
                              >
                                Yes, add
                              </button>
                            </div>
                          </div>
                        </div>
                      </div>
                      <div
                        id="rd_updateStatusModal"
                        className="modal fade mx-auto"
                        data-bs-backdrop="static"
                        tabIndex={-1}
                        role="dialog"
                        aria-labelledby="rd_updateStatusModal"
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
                              <h2 className="fs-1 fw-normal text-center">
                                Update status
                              </h2>
                            </div>
                            <div className="modal-body">
                              <div className="form-floating">
                                <select
                                  name="Update status"
                                  className="js-select form-select jobsite-select"
                                  id="cr_status"
                                  autoComplete="off"
                                  data-hs-tom-select-options='{
"placeholder": "Status",
"hideSearch": true
}'
                                >
                                  <option selected disabled value>
                                    Status
                                  </option>
                                  <option value="PENDING">PENDING</option>
                                  <option value="SCHEDULED">SCHEDULED</option>
                                  <option value="MORE TESTS REQUIRED">
                                    MORE TESTS REQUIRED
                                  </option>
                                  <option value="COMPLETED">COMPLETED</option>
                                  <option value="NOT AVAILABLE">
                                    NOT AVAILABLE
                                  </option>
                                </select>
                                <label htmlFor="st_selectJobsite">
                                  Jobsite
                                </label>
                                <span className="invalid-feedback">
                                  Field required.
                                </span>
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
                              <button
                                type="button"
                                className="btn btn-primary btn-sm br-100"
                              >
                                Save changes
                              </button>
                            </div>
                          </div>
                        </div>
                      </div>
                      {/* End MODALS */}
                    </div>
                    {/* End Col */}
                  </div>
                  {/* End Row */}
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
                  Yes, add
                </button>
              </div>
            </div>
          </div>
        </div>
        <div
          id="rd_updateStatusModal"
          className="modal fade mx-auto"
          data-bs-backdrop="static"
          tabIndex={-1}
          role="dialog"
          aria-labelledby="rd_updateStatusModal"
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
                    className="js-select form-select jobsite-select"
                    id="cr_status"
                    autoComplete="off"
                    data-hs-tom-select-options='{
"placeholder": "Status",
"hideSearch": true
}'
                  >
                    <option selected disabled value>
                      Status
                    </option>
                    <option value="PENDING">PENDING</option>
                    <option value="SCHEDULED">SCHEDULED</option>
                    <option value="MORE TESTS REQUIRED">
                      MORE TESTS REQUIRED
                    </option>
                    <option value="COMPLETED">COMPLETED</option>
                    <option value="NOT AVAILABLE">NOT AVAILABLE</option>
                  </select>
                  <label htmlFor="st_selectJobsite">Jobsite</label>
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
      </div>
    </DashboardLayout>
  );
}

RequestDetails.auth = true;
