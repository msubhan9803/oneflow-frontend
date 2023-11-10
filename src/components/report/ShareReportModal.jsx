import { useState, useEffect } from "react";
import * as Yup from "yup";
import { useFormik } from "formik";
import clsx from "clsx";
import CreatableSelect from "react-select/creatable";
import { omit } from "@/lib/utils";
import { FIELD_REQUIRED_MESSAGE } from "@/lib/constants";
import { FileInput } from "../shared/form/FileInput";
import useShareReport from "@/lib/reports/useShareReport";
import useAllSettings from "@/lib/settings/useAllSettings";

/**
 *
 * @param {object} props
 * @param {import("@/lib/reports/useReport").Report} props.report
 * @returns
 */
export default function ShareReportModal({ report }) {
  const { mutate: shareReport, isLoading } = useShareReport();

  const { data: settings } = useAllSettings();
  const [selectedValues, setSelectedValues] = useState([]);

  const formik = useFormik({
    initialValues: {
      subject: "",
      message: "",
      sendTo: [],
      files: [],
    },
    validationSchema: Yup.object().shape({
      subject: Yup.string().required(FIELD_REQUIRED_MESSAGE),
      message: Yup.string().required(FIELD_REQUIRED_MESSAGE),
      sendTo: Yup.array()
        .required(FIELD_REQUIRED_MESSAGE)
        .min(1, FIELD_REQUIRED_MESSAGE),
      files: Yup.array()
        .required(FIELD_REQUIRED_MESSAGE)
        .min(1, FIELD_REQUIRED_MESSAGE),
    }),
    onSubmit: (values) => {
      shareReport(
        {
          ...values,
          reportId: report?.id,
        },
        {
          onSuccess: () => {
            document.querySelector("#close-share-modal").click();
            formik.resetForm();
          },
        }
      );
    },
  });

  /**
   *
   * @param {string} className
   * @param {keyof (typeof formik)["initialValues"]} field
   * @returns {string}
   */
  const formControlClassName = (className, field) =>
    clsx(
      className,
      formik.errors[field] && formik.touched[field] && "is-invalid"
    );

  useEffect(() => {
    if (settings?.organizationsList) {
      const allValues = settings.organizationsList.map((org) => ({
        label: org.organizationEmail,
        value: org.organizationEmail,
      }));

      setSelectedValues(allValues);
      formik.setFieldValue("sendTo", allValues);
    }
  }, [settings]);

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
              id="close-share-modal"
            />
          </div>
          <div className="modal-body">
            <form id="shareReportForm" onSubmit={formik.handleSubmit}>
              {/* DEVICE SERIAL NO. */}
              <div className="form-floating mb-4">
                <input
                  type="text"
                  name="Email subject"
                  className={formControlClassName("form-control", "subject")}
                  id="sr_subject"
                  placeholder="Subject"
                  {...formik.getFieldProps("subject")}
                />
                <label htmlFor="sr_subject">Subject</label>
                <span className="invalid-feedback">
                  {formik.errors.subject}
                </span>
              </div>
              {/* Select */}
              <div className="tom-select-custom mb-4">
                <label
                  htmlFor="sr_selectEmails"
                  className="text-intro text-uppercase text-dark mb-2"
                >
                  Send to
                </label>
                <label className="d-flex">
                  <CreatableSelect
                    className={formControlClassName("form-control", "sendTo")}
                    placeholder="Select emails"
                    options={settings?.organizationsList.map((org) => ({
                      label: org.organizationEmail,
                      value: org.organizationEmail,
                    }))}
                    value={selectedValues}
                    isMulti
                    styles={{
                      control: () => ({
                        display: "flex",
                        backgroundColor: "transparent",
                        border: "none !important",
                        outline: "none !important",
                        ":focus": {},
                      }),
                      container: (base, state) => ({
                        ...base,
                        borderColor: state.isFocused ? "#25b300" : undefined,
                      }),
                    }}
                    onChange={(value) => formik.setFieldValue("sendTo", value)}
                    {...omit(formik.getFieldProps("sendTo"), ["onChange"])}
                  />
                </label>
                <p
                  className={clsx(
                    "invalid-feedback",
                    formik.errors.sendTo && formik.touched.sendTo
                      ? "d-block"
                      : "d-none"
                  )}
                >
                  {formik.errors.sendTo}
                </p>
              </div>
              {/* End Select */}
              {/* ATTACHMENTS */}
              <div className="d-flex justify-content-between align-items-center mb-4">
                <span className="text-dark text-uppercase">Attachments</span>
                <label
                  htmlFor="sr_files"
                  className="text-primary text-uppercase fs-6 cursor-pointer"
                >
                  <i className="bi bi-plus-circle me-2" />
                  Add file
                </label>
                <FileInput
                  id="sr_files"
                  className="d-none"
                  fileList={formik.values.files}
                  onChange={(files) =>
                    formik.setFieldValue("files", Array.from(files))
                  }
                  multiple
                  {...omit(formik.getFieldProps("files"), [
                    "value",
                    "onChange",
                  ])}
                />
              </div>
              {formik.errors.files && formik.touched.files && (
                <p className="invalid-feedback">{formik.errors.files}</p>
              )}
              <div className="d-flex flex-column mb-4">
                {formik.values.files.map((attachment, i) => (
                  <div key={`attachtment${i}`}>
                    <span
                      href="#"
                      className="text-secondary fs-5 text-decoration-underline fw-light me-2"
                    >
                      {attachment.name}
                    </span>
                    <span
                      className="cursor-pointer"
                      onClick={() =>
                        formik.setFieldValue(
                          "files",
                          formik.values.files.filter((_, index) => index !== i)
                        )
                      }
                    >
                      <i className="bi bi-x-lg text-danger" />
                    </span>
                  </div>
                ))}
              </div>
              <span className="divider-start text-dark text-uppercase mb-4">
                Message
              </span>
              <div className="col-12 mb-4">
                <div className="form-floating">
                  <textarea
                    name="Notes"
                    className={formControlClassName("form-control", "message")}
                    placeholder="Enter details here..."
                    id="sr_emailBody"
                    style={{ height: 250 }}
                    {...formik.getFieldProps("message")}
                  />
                  <label htmlFor="sr_emailBody" className="fw-light">
                    Enter details here...
                  </label>
                  <p className="invalid-feedback">{formik.errors.message}</p>
                </div>
              </div>
              <div className="d-grid gap-2">
                <button
                  type="submit"
                  className="btn btn-primary btn-lg fs-4 of-br"
                  disabled={isLoading}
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
