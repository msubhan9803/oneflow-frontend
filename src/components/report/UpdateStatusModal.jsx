import * as Yup from "yup";
import useUpdateStatus from "@/lib/reports/useUpdateStatus";
import { useFormik } from "formik";
import { FIELD_REQUIRED_MESSAGE, TEST_STATUSES } from "@/lib/constants";
import clsx from "clsx";
import { camelCaseToRegularCase } from "@/lib/utils";
import { toast } from "react-toastify";

export default function UpdateStatusModal({ onSuccess, id }) {
  const formik = useFormik({
    initialValues: {
      status: "",
    },
    validationSchema: Yup.object().shape({
      status: Yup.string().required(FIELD_REQUIRED_MESSAGE),
    }),

    onSubmit: (values) => {
      updateStatus([id, values.status], {
        onSuccess: () => {
          formik.resetForm();
          document.querySelector("#close-update-status-modal").click();
          onSuccess && onSuccess();
          toast.success("Status updated successfully");
        },
      });
    },
  });

  const { mutate: updateStatus, isLoading: updatingStatus } = useUpdateStatus();

  return (
    <div
      id="updateStatusModal"
      className="modal fade mx-auto"
      data-bs-backdrop="static"
      tabIndex={-1}
      role="dialog"
      aria-labelledby="updateStatusModal"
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
                {["pending", "completed"]
                  .filter((status) => status !== "scheduled")
                  .map((status) => (
                    <option key={status} value={status}>
                      {camelCaseToRegularCase(status).toUpperCase()}
                    </option>
                  ))}
              </select>
              <label htmlFor="cr_status">Status</label>
              <span className="invalid-feedback">{formik.errors.status}</span>
            </div>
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
