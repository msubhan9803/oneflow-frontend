import clsx from "clsx";
import { useFormik } from "formik";
import * as Yup from "yup";
import { FileInput } from "../shared/form/FileInput";
import { FIELD_REQUIRED_MESSAGE } from "@/lib/constants";
import useAddBackflow from "@/lib/backflows/useAddBackflow";

/**
 *
 * @param {object} props
 * @param {string | undefined} props.reportId
 * @param {fuction | undefined} props.onSuccess
 * @returns
 */
export default function AddTestModal({ reportId, onSuccess }) {
  const requiredStringSchema = Yup.string().required(FIELD_REQUIRED_MESSAGE);

  const { mutate: addBackflow, isLoading } = useAddBackflow();

  const formik = useFormik({
    initialValues: {
      serial_no: "",
      make: "",
      model: "",
      size: "",
      device_location: "",
      test_status: "",
      details: "",
      snapshots: [],
    },
    validationSchema: Yup.object().shape({
      serial_no: requiredStringSchema,
      make: requiredStringSchema,
      model: requiredStringSchema,
      size: requiredStringSchema,
      device_location: requiredStringSchema,
      test_status: requiredStringSchema,
      details: Yup.string(),
      snapshots: Yup.array().max(2, "Max 2 snapshots"),
    }),
    onSubmit: (values) => {
      addBackflow(
        {
          details: values.details,
          make: values.make,
          model: values.model,
          size: values.size,
          serialNumber: values.serial_no,
          deviceLocation: values.device_location,
          reportRef: reportId,
          status: values.test_status,
          files: values.snapshots,
        },
        {
          onSuccess: () => {
            onSuccess && onSuccess();
            formik.resetForm();
            formik.setFieldValue("snapshots", []);
            document.querySelector("#close-add-backflow-modal").click();
          },
        }
      );
    },
  });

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
      id="ofRep_addTestModal"
      data-bs-backdrop="static"
      data-bs-keyboard="false"
      tabIndex={-1}
      aria-labelledby="ofRep_addTestModal"
      aria-hidden="true"
    >
      <div className="modal-dialog modal-dialog-centered modal-dialog-scrollable">
        <div className="modal-content">
          <div className="modal-header">
            <h1 className="fs-1 fw-normal text-center">Add new test</h1>
            <button
              type="button"
              className="btn-close"
              data-bs-dismiss="modal"
              aria-label="Close"
              id="close-add-backflow-modal"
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
                <div className="col-sm-4">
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
                <div className="col-sm-4">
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
                <div className="col-sm-4">
                  <div className="form-floating mb-4">
                    <input
                      type="text"
                      name="Device - size"
                      className={formControlClassName("form-control", "size")}
                      id="rnt_Size"
                      placeholder="Size"
                      {...formik.getFieldProps("size")}
                    />
                    <label htmlFor="rnt_Size">Size</label>
                    <span className="invalid-feedback">
                      {formik.errors.size}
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
                      formik.setFieldValue(
                        "snapshots",
                        Array.from(files).concat(formik.values.snapshots)
                      )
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
                    !formik.values.snapshots?.length && "d-none"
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
                </div>
              </div>
              <div className="d-grid gap-2">
                <button
                  type="submit"
                  className="btn btn-primary btn-lg fs-4 of-br"
                  disabled={isLoading}
                >
                  Add test <i className="bi-chevron-right button-icon" />
                </button>
              </div>
            </form>
          </div>
        </div>
      </div>
    </div>
  );
}
