import { FIELD_REQUIRED_MESSAGE } from "@/lib/constants";
import useAllSettings from "@/lib/settings/useAllSettings";
import useUpdateSettings from "@/lib/settings/useUpdateSettings";
import { useFormik } from "formik";
import ReactInputMask from "react-input-mask";
import * as Yup from "yup";
import clsx from "clsx";
import { useEffect } from "react";
import { toast } from "react-toastify";

export default function AddTechnicianModal({
  selectedTechnician,
  setSelectedTechnician,
}) {
  const { data: settings, refetch: refetchSettings } = useAllSettings();
  const { mutate: updateSettings, isLoading: updatingSettings } =
    useUpdateSettings();

  const formik = useFormik({
    initialValues: {
      technicianName: "",
      technicianPhone: "",
    },
    validationSchema: Yup.object().shape({
      technicianName: Yup.string().required(FIELD_REQUIRED_MESSAGE),
      technicianPhone: Yup.string().required(FIELD_REQUIRED_MESSAGE),
    }),
    onSubmit: (values) => {
      const techniciansList = settings.techniciansList;

      if (values._id) {
        techniciansList[techniciansList.indexOf(selectedTechnician)] = values;
      } else {
        techniciansList.push(values);
      }

      updateSettings(
        {
          ...settings,
          techniciansList,
        },
        {
          onSuccess: () => {
            toast.success(
              selectedTechnician.technicianName
                ? "Changes saved"
                : "Technician saved"
            );
            refetchSettings();
            setSelectedTechnician({});
            formik.resetForm();
            document.querySelector("#close-update-tech-modal").click();
          },
        }
      );
    },
  });

  useEffect(() => {
    if (selectedTechnician.technicianName) {
      formik.setValues(selectedTechnician);
    } else {
      formik.setValues(formik.initialValues);
    }

    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [selectedTechnician]);

  return (
    <div
      className="modal fade"
      id="as_addTechModal"
      data-bs-backdrop="static"
      data-bs-keyboard="false"
      tabIndex={-1}
      aria-labelledby="as_addTechModal"
      aria-hidden="true"
    >
      <div className="modal-dialog modal-dialog-centered modal-dialog-scrollable">
        <div className="modal-content">
          <div className="modal-header">
            <h1 className="fs-1 fw-normal text-center">
              {formik.values._id ? "Edit" : "Add"} technician
            </h1>
            <button
              type="button"
              className="btn-close"
              data-bs-dismiss="modal"
              aria-label="Close"
              id="close-update-tech-modal"
              onClick={() => setSelectedTechnician({})}
            />
          </div>
          <div className="modal-body">
            <form id="addTechForm" onSubmit={formik.handleSubmit}>
              <div className="form-floating mb-4 has-validation">
                <input
                  type="text"
                  className={clsx(
                    "form-control",
                    formik.errors.technicianName &&
                      formik.touched.technicianName &&
                      "is-invalid"
                  )}
                  id="name"
                  placeholder="Name"
                  {...formik.getFieldProps("technicianName")}
                />
                <label htmlFor="name">Name</label>
                <span className="invalid-feedback">
                  {formik.errors.technicianName}
                </span>
              </div>
              <div className="form-floating mb-4">
                <ReactInputMask
                  mask={"(999) 999-9999"}
                  maskChar=" "
                  {...formik.getFieldProps("technicianPhone")}
                >
                  {(inputProps) => (
                    <input
                      type="tel"
                      name="Phone"
                      className={clsx(
                        "form-control phone-mask",
                        formik.errors.technicianPhone &&
                          formik.touched.technicianPhone &&
                          "is-invalid"
                      )}
                      id="phone"
                      placeholder="Phone"
                      {...inputProps}
                    />
                  )}
                </ReactInputMask>
                <label htmlFor="phone">Phone</label>
                <span className="invalid-feedback">
                  {formik.errors.technicianPhone}
                </span>
              </div>
              <div className="d-grid gap-2">
                <button
                  type="submit"
                  className="btn btn-primary btn-lg fs-4 of-br"
                  disabled={updatingSettings}
                >
                  Save technician
                  <i className="bi-chevron-right button-icon ms-1" />
                </button>
              </div>
            </form>
          </div>
        </div>
      </div>
    </div>
  );
}
