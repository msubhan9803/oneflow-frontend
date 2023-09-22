import { useFormik } from "formik";

/**
 *
 * @param {object} props
 * @param {import("@/lib/reports/useReport").Report} props.report
 * @returns
 */
export default function ShareReportModal({ report }) {
  const formik = useFormik({
    initialValues: {
      subject: "",
      message: "",
      sendTo: [],
      files: [],
    },
    onSubmit: (values) => console.log(values),
  });

  return (
    <div
      className="modal fade"
      id="ofRep_shareReportModal"
      data-bs-backdrop="static"
      data-bs-keyboard="false"
      tabIndex={-1}
      aria-labelledby="ofRep_shareReportModal"
      aria-hidden="true"
    >
      <div className="modal-dialog modal-dialog-centered modal-dialog-scrollable">
        <div className="modal-content">
          <div className="modal-header">
            <h1 className="fs-1 fw-normal text-center">Share report</h1>
            <button
              type="button"
              className="btn-close"
              data-bs-dismiss="modal"
              aria-label="Close"
            />
          </div>
          <div className="modal-body">
            <form id="shareReportForm">
              {/* DEVICE SERIAL NO. */}
              <div className="form-floating mb-4">
                <input
                  type="text"
                  name="Email subject"
                  className="form-control"
                  id="sr_subject"
                  placeholder="Subject"
                />
                <label htmlFor="sr_subject">Subject</label>
                <span className="invalid-feedback">Field required</span>
              </div>
              {/* Select */}
              <div className="tom-select-custom mb-4">
                <label
                  htmlFor="sr_selectEmails"
                  className="text-intro text-uppercase text-dark mb-2"
                >
                  Send to
                </label>
                <select
                  className="js-report-emails-admin form-select"
                  autoComplete="off"
                  multiple
                >
                  <option value="jteller@calwater.com">
                    jteller@calwater.com
                  </option>
                  <option value="mjones@mesawater.com">
                    mjones@mesawater.com
                  </option>
                </select>
              </div>
              {/* End Select */}
              {/* ATTACHMENTS */}
              <div className="d-flex justify-content-between align-items-center mb-4">
                <span className="text-dark text-uppercase">Attachments</span>
                <a href="#" className="text-primary text-uppercase fs-6">
                  <i className="bi bi-plus-circle me-2" />
                  Add file
                </a>
              </div>
              <div className="d-flex flex-column mb-4">
                <div>
                  <a
                    href="#"
                    className="text-secondary fs-5 text-decoration-underline fw-light me-2"
                  >
                    1242 S Main...pdf
                  </a>{" "}
                  <a href="#">
                    <i className="bi bi-x-lg text-danger" />
                  </a>
                </div>
                <div>
                  <a
                    href="#"
                    className="text-secondary fs-5 text-decoration-underline fw-light me-2"
                  >
                    1242 S Main (2)...pdf
                  </a>{" "}
                  <a href="#">
                    <i className="bi bi-x-lg text-danger" />
                  </a>
                </div>
              </div>
              <span className="divider-start text-dark text-uppercase mb-4">
                Message
              </span>
              <div className="col-12 mb-4">
                <div className="form-floating">
                  <textarea
                    name="Notes"
                    className="form-control"
                    placeholder="Enter details here..."
                    id="sr_emailBody"
                    style={{ height: 250 }}
                    defaultValue={""}
                  />
                  <label htmlFor="sr_emailBody" className="fw-light">
                    Enter details here...
                  </label>
                </div>
              </div>
              <div className="d-grid gap-2">
                <button
                  type="submit"
                  className="btn btn-primary btn-lg fs-4 of-br"
                >
                  Send <i className="bi-chevron-right button-icon" />
                </button>
              </div>
            </form>
          </div>
        </div>
      </div>
    </div>
  );
}
