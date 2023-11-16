import * as Yup from "yup";
import useUpdateStatus from "@/lib/tests/useUpdateStatus";
import { useFormik } from "formik";
import { FIELD_REQUIRED_MESSAGE, TEST_STATUSES } from "@/lib/constants";
import clsx from "clsx";
import { camelCaseToRegularCase } from "@/lib/utils";
import { toast } from "react-toastify";

export default function UpdateStatusModal({ onSuccess, id }) {
  const formik = useFormik({
    initialValues: {
      status: "",
      details: "",
    },
    validationSchema: Yup.object().shape({
      status: Yup.string().required(FIELD_REQUIRED_MESSAGE),
      details: Yup.string(),
    }),
    validate: (values) => {
      const errors = {};

      if (values.status === "repairsNeeded" && !values.details.length) {
        errors.details = FIELD_REQUIRED_MESSAGE;
      }

      return errors;
    },
    onSubmit: (values) => {
      updateStatus([id, values.status, values.details], {
        onSuccess: (data) => {
          formik.resetForm();
          toast.success(data.message);
          document.querySelector("#close-update-status-modal").click();
          onSuccess && onSuccess();
        },
      });
    },
  });

  const { mutate: updateStatus, isLoading: updatingStatus } = useUpdateStatus();

  return (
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
        <form className="modal-content" onSubmit={formik.handleSubmit}>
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
                className={clsx(
                  "js-select form-select jobsite-select",
                  formik.errors.status && formik.touched.status && "is-invalid"
                )}
                id="cr_status"
                autoComplete="off"
                {...formik.getFieldProps("status")}
              >
                <option value="" disabled>
                  Status
                </option>
                {TEST_STATUSES.filter((status) => status !== "scheduled").map(
                  (status) => (
                    <option key={status} value={status}>
                      {camelCaseToRegularCase(status).toUpperCase()}
                    </option>
                  )
                )}
              </select>
              <label htmlFor="cr_status">Status</label>
              <span className="invalid-feedback">{formik.errors.status}</span>
            </div>
            {formik.values.status === "repairsNeeded" && (
              <div className="form-floating">
                <textarea
                  name="details"
                  className={clsx(
                    "form-control mt-3",
                    formik.errors.details &&
                      formik.touched.details &&
                      "is-invalid"
                  )}
                  autoComplete={false}
                  style={{ height: "80px" }}
                  {...formik.getFieldProps("details")}
                ></textarea>
                <label htmlFor="st_selectJobsite">Details</label>
                <span className="invalid-feedback">
                  {formik.errors.details}
                </span>
              </div>
            )}
          </div>
          <div className="modal-footer justify-content-center p-3">
            <button
              type="button"
              className="btn btn-soft-secondary btn-sm br-100"
              id="close-update-status-modal"
              data-bs-dismiss="modal"
            >
              No, cancel
            </button>
            <button
              type="submit"
              className="btn btn-primary btn-sm br-100"
              disabled={updatingStatus}
            >
              Save changes
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
