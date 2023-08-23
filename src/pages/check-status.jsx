import DashboardLayout from "@/components/layout/dashboard";
import Tooltip from "@/components/shared/Tooltip";
import { FIELD_REQUIRED_MESSAGE } from "@/lib/constants";
import clsx from "clsx";
import { useState } from "react";
import { string } from "yup";

export default function CheckStatus() {
  const [reqNum, setReqNum] = useState();
  const [reqNumError, setReqNumError] = useState();

  const handleCheckSubmit = (event) => {
    event.preventDefault();
    event.stopPropagation();

    string()
      .required(FIELD_REQUIRED_MESSAGE)
      .min(8, "Invalid request number.")
      .validate(reqNum)
      .then((data) => {
        console.log(data);
        setReqNumError(null);
      })
      .catch((error) => {
        setReqNumError(error);
      });
  };

  return (
    <DashboardLayout title="Check Status - One Flow">
      <div className="content container mb-10">
        <div className="row justify-content-center pt-3">
          <div className="col-lg-6 col-12">
            {/* HEADER */}
            <div className="mb-4 text-left">
              <div>
                <h1 className="display-3 fw-normal">Check status</h1>
              </div>
            </div>
            {/* WELCOME BANNER: EMPTY STATE */}
            <div className="card pt-2 mb-5 of-br zi-3">
              <div className="card-body pt-3">
                <form
                  id="checkStatusForm"
                  className="js-validate needs-validation"
                  onSubmit={handleCheckSubmit}
                >
                  {/* JOBSITE NAME */}
                  <div className="form-floating mb-4">
                    <input
                      type="text"
                      name="Jobsite name"
                      className={clsx(
                        "form-control fs-3",
                        reqNumError?.errors?.[0] && "is-invalid"
                      )}
                      id="of_JobsiteName"
                      placeholder="Enter no."
                      value={reqNum}
                      onChange={(event) => {
                        const value = event.target.value;
                        setReqNum(value.replace(/\D/g, "").slice(0, 8));
                      }}
                    />
                    <label
                      className="mb-3 text-smalsl text-uppercase text-dark"
                      htmlFor="of_JobsiteName"
                    >
                      Enter request confirmation no.
                    </label>
                    <span className="invalid-feedback">
                      {reqNumError?.errors?.[0]}
                    </span>
                  </div>
                  <div className="d-grid gap-2">
                    <button
                      type="submit"
                      className="btn btn-primary btn-lg fs-4 of-br"
                    >
                      Check Status{" "}
                      <i className="bi-chevron-right button-icon" />
                    </button>
                    <p className="fs-light fs-6 pt-2 mb-0">
                      Where to find{" "}
                      <Tooltip text="Check your requests or email">
                        <i className=" ms-1 bi bi-question-circle-fill" />
                      </Tooltip>
                    </p>
                  </div>
                </form>
              </div>
            </div>
            <div className="card">
              <div className="card-body pt-3">
                <div className="row">
                  <div className="col-sm-4 col-12 mb-4">
                    <span className="text-small text-uppercase text-dark">
                      SERVICE REQUEST DATE
                    </span>
                    <h3 className="fs-2 mb-0 text-dark fw-normal">
                      Aug 24, 2023
                    </h3>
                  </div>
                  <div className="col-sm-4 col-12 mb-4">
                    <span className="text-small text-uppercase text-dark">
                      SERVICE REQUEST Time
                    </span>
                    <h3 className="fs-2 mb-0 text-dark fw-normal">9:00am</h3>
                  </div>
                </div>
                <span className="divider-start text-cap text-dark mb-4 pt-4">
                  Test Status
                </span>
                {/* STATUS: PENDING */}
                <div id="status-pending" className="d-flex flex-column">
                  <div className="d-flex align-items-center mb-3">
                    <span className="status-icon me-3 bg-secondary p-3">
                      <i className="bi bi-question-lg" />
                    </span>
                    <p className="mb-0 fs-3 text-dark">Pending</p>
                  </div>
                  <div className="col-sm-4 col-8">
                    <p className="status-text">
                      Your backflow service request has not been confirmed as
                      yet.
                    </p>
                  </div>
                </div>
                <div className="d-nosne">
                  {/* STATUS: SCHEDULED */}
                  <div id="status-scheduled" className="d-flex flex-column">
                    <div className="d-flex align-items-center mb-3">
                      <span className="status-icon me-3 bg-info p-3">
                        <i className="bi bi-clipboard2-check-fill" />
                      </span>
                      <p className="mb-0 fs-3 text-dark">Scheduled</p>
                    </div>
                    <div className="col-sm-4 col-8">
                      <p className="status-text">
                        {`Your backflow service request has been confirmed. We'll
                        see you soon.`}
                      </p>
                    </div>
                  </div>
                  {/* STATUS: MORE TESTS REQUIRED */}
                  <div id="status-failed" className="d-flex flex-column">
                    <div className="d-flex align-items-center mb-3">
                      <span className="status-icon me-3 bg-danger p-3">
                        <i className="bi bi-exclamation-triangle-fill" />
                      </span>
                      <p className="mb-0 fs-3 text-dark">More tests required</p>
                    </div>
                    <div className="col-sm-4 col-8">
                      <p className="status-text">
                        Your technician will be in touch soon with more details.
                      </p>
                    </div>
                  </div>
                  {/* STATUS: COMPLETED */}
                  <div id="status-passed" className="d-flex flex-column">
                    <div className="d-flex align-items-center mb-3">
                      <span className="status-icon me-3 bg-primary p-3">
                        <i className="bi bi-shield-fill-check" />
                      </span>
                      <p className="mb-0 fs-3 text-dark">Completed</p>
                    </div>
                    <div className="col-sm-4 col-8">
                      <p className="status-text">
                        Your technician will be in touch soon with more details.
                      </p>
                    </div>
                  </div>
                  {/* STATUS: RESCHEDULE */}
                  <div id="status-reschedule" className="d-flex flex-column">
                    <div className="d-flex align-items-center mb-3">
                      <span className="status-icon me-3 bg-dark p-3">
                        <i className="bi bi-person-x-fill" />
                      </span>
                      <p className="mb-0 fs-3 text-dark">Oops!</p>
                    </div>
                    <div className="col-sm-6 col-12 mb-2">
                      <p className="status-text">{`You weren't ready for your appointment. You have been charged a
                  trip fee ($25) and will need to reschedule.`}</p>
                    </div>
                    <a
                      href="#"
                      className="btn btn-sm btn-outline-dark br-100 me-4 w-sm-25 w-100"
                    >
                      <i className="bi bi-check-circle-fill me-1" />
                      Reschedule
                    </a>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
        {/* End Row */}
      </div>
    </DashboardLayout>
  );
}

CheckStatus.auth = true;
