import clsx from "clsx";
import * as Yup from "yup";
import { FileInput } from "../shared/form/FileInput";
import { FIELD_REQUIRED_MESSAGE } from "@/lib/constants";
import { useFormik } from "formik";
import { useEffect } from "react";
import useUpdateBackflow from "@/lib/backflows/useUpdateBackflow";

/**
 * @param {object} props
 * @param {import("@/lib/backflows/useBackflows").BackflowResult | undefined} props.selectedBackflow
 * @param {function | undefined} onSuccess
 */
export default function UpdateTestModal({ selectedBackflow, onSuccess }) {
  const requiredStringSchema = Yup.string().required(FIELD_REQUIRED_MESSAGE);

  const { mutate: updatedBackflow, isLoading } = useUpdateBackflow();

  const formik = useFormik({
    initialValues: {
      serial_no: "",
      make: "",
      model: "",
      device_location: "",
      test_status: "",
      details: "",
      snapshots: [],
      snapshots_o: [],
    },
    validationSchema: Yup.object().shape({
      serial_no: requiredStringSchema,
      make: requiredStringSchema,
      model: requiredStringSchema,
      device_location: requiredStringSchema,
      test_status: requiredStringSchema,
      details: Yup.string(),
    }),
    validate: (values) => {
      if (values.snapshots.length + values.snapshots_o.length > 2)
        return {
          snapshots: "Maximum 2 snapshots",
        };
      else return {};
    },
    onSubmit: (values) => {
      updatedBackflow(
        {
          details: values.details,
          make: values.make,
          model: values.model,
          serialNumber: values.serial_no,
          deviceLocation: values.device_location,
          reportRef: selectedBackflow.reportRef,
          status: values.test_status,
          files: values.snapshots,
          deletedSnapshots: selectedBackflow?.snapshots.filter(
            (snapshot) => values.snapshots_o.indexOf(snapshot) === -1
          ),
          id: selectedBackflow._id,
        },
        {
          onSuccess: () => {
            onSuccess && onSuccess();
            formik.setFieldValue("snapshots", []);
            document.querySelector("#close-update-backflow-modal").click();
          },
        }
      );
    },
  });

  useEffect(() => {
    if (selectedBackflow) {
      formik.setFieldValue("serial_no", selectedBackflow.serialNumber);
      formik.setFieldValue("make", selectedBackflow.make);
      formik.setFieldValue("model", selectedBackflow.model);
      formik.setFieldValue("device_location", selectedBackflow.deviceLocation);
      formik.setFieldValue("test_status", selectedBackflow.status);
      formik.setFieldValue("details", selectedBackflow.details);
      formik.setFieldValue("snapshots_o", selectedBackflow.snapshots);
    }

    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [selectedBackflow]);

  /**
   *
   * @param {string} className
   * @param {string} field
   * @returns {string}
   */
  const formControlClassName = (className, field) =>
    clsx(
      className,
      formik.errors[field] && formik.touched[field] && "is-invalid"
    );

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
              id="close-update-backflow-modal"
            />
          </div>
          <div className="modal-body">
            <form id="addBackflowTestForm" onSubmit={formik.handleSubmit}>
              <span className="divider-start text-dark text-uppercase mb-4">
                Device details
              </span>
              {/* DEVICE SERIAL NO. */}
              <div className="form-floating mb-4">
                <input
                  type="text"
                  name="Device - serial"
                  className={formControlClassName("form-control", "serial_no")}
                  id="rnt_serialNo"
                  placeholder="Serial no."
                  {...formik.getFieldProps("serial_no")}
                />
                <label htmlFor="rnt_serialNo">Serial no.</label>
                <span className="invalid-feedback">
                  {formik.errors.serial_no}
                </span>
              </div>
              {/* DEVICE MAKE & MODEL */}
              <div className="row">
                <div className="col-sm-6">
                  <div className="form-floating mb-4">
                    <input
                      type="text"
                      name="Device - make"
                      className={formControlClassName("form-control", "make")}
                      id="rnt_Make"
                      placeholder="Make"
                      {...formik.getFieldProps("make")}
                    />
                    <label htmlFor="rnt_Make">Make</label>
                    <span className="invalid-feedback">
                      {formik.errors.make}
                    </span>
                  </div>
                </div>
                <div className="col-sm-6">
                  <div className="form-floating mb-4">
                    <input
                      type="text"
                      name="Device - model"
                      className={formControlClassName("form-control", "model")}
                      id="rnt_Model"
                      placeholder="Model"
                      {...formik.getFieldProps("model")}
                    />
                    <label htmlFor="rnt_Model">Model</label>
                    <span className="invalid-feedback">
                      {formik.errors.model}
                    </span>
                  </div>
                </div>
              </div>
              {/* DEVICE LOCATION*/}
              <div className="form-floating mb-4">
                <input
                  type="text"
                  name="Device location on property"
                  className={formControlClassName(
                    "form-control",
                    "device_location"
                  )}
                  id="rnt_DeviceLocation"
                  placeholder="Device location on property"
                  {...formik.getFieldProps("device_location")}
                />
                <label htmlFor="rnt_DeviceLocation">
                  Device location on property
                </label>
                <span className="invalid-feedback">
                  {formik.errors.device_location}
                </span>
              </div>
              {/* TEST STATUS */}
              <div className="col-12 mb-4">
                <div className="form-floating">
                  <select
                    name="Test status"
                    className={formControlClassName(
                      "form-select county-select",
                      "test_status"
                    )}
                    id="rnt_testStatus"
                    {...formik.getFieldProps("test_status")}
                  >
                    <option disabled value="">
                      Select an option
                    </option>
                    <option value="passed">PASSED</option>
                    <option value="failed">FAILED</option>
                  </select>
                  <label htmlFor="rnt_testStatus">Test status</label>
                  <span className="invalid-feedback">
                    {formik.errors.test_status}
                  </span>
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
                    {...formik.getFieldProps("details")}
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
                  <FileInput
                    className={formControlClassName(
                      "form-control form-control-standard",
                      "snapshots"
                    )}
                    onChange={(files) =>
                      formik.setFieldValue("snapshots", Array.from(files).concat(formik.values.snapshots))
                    }
                    // fileList={formik.values.snapshots}
                  />
                  <div className="invalid-feedback">
                    {formik.errors.snapshots}
                  </div>
                </div>
                <div
                  className={clsx(
                    "d-flex flex-column mt-4",
                    !formik.values.snapshots?.length &&
                      !formik.values.snapshots_o.length &&
                      "d-none"
                  )}
                >
                  {formik.values.snapshots?.map(
                    /**
                     *
                     * @param {File} file
                     * @param {number} index
                     * @returns {React.JSX}
                     */
                    (file, i) => (
                      <div key={`snapshot-${i}`} className="snapshot-item mb-2">
                        <span className="text-uppercase fs-6 fw-normal">
                          {file.name}
                        </span>
                        <span
                          onClick={() =>
                            formik.setFieldValue(
                              "snapshots",
                              formik.values.snapshots.filter((f) => f !== file)
                            )
                          }
                          className="cursor-pointer ms-2"
                        >
                          <i className="bi bi-x-lg text-danger" />
                        </span>
                      </div>
                    )
                  )}
                  {formik.values.snapshots_o?.map(
                    /**
                     *
                     * @param {string} file
                     * @param {number} index
                     * @returns {React.JSX}
                     */
                    (file, i) => (
                      <div
                        key={`snapshot-${i + 5}`}
                        className="snapshot-item mb-2"
                      >
                        <span className="text-uppercase fs-6 fw-normal">
                          {file}
                        </span>
                        <span
                          onClick={() =>
                            formik.setFieldValue(
                              "snapshots_o",
                              formik.values.snapshots_o.filter(
                                (f) => f !== file
                              )
                            )
                          }
                          className="cursor-pointer ms-2"
                        >
                          <i className="bi bi-x-lg text-danger" />
                        </span>
                      </div>
                    )
                  )}
                </div>
              </div>
              <div className="d-grid gap-2">
                <button
                  type="submit"
                  className="btn btn-primary btn-lg fs-4 of-br"
                  disabled={isLoading}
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
