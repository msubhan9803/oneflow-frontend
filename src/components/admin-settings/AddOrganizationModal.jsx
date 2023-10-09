import { FIELD_REQUIRED_MESSAGE } from "@/lib/constants";
import useAllSettings from "@/lib/settings/useAllSettings";
import useUpdateSettings from "@/lib/settings/useUpdateSettings";
import clsx from "clsx";
import { useFormik } from "formik";
import { useEffect } from "react";
import ReactInputMask from "react-input-mask";
import { toast } from "react-toastify";
import * as Yup from "yup";

export default function AddOrganizationModal({
  selectedOrganization,
  setSelectedOrganization,
}) {
  const { data: settings, refetch: refetchSettings } = useAllSettings();
  const { mutate: updateSettings, isLoading: updatingSettings } =
    useUpdateSettings();

  const formik = useFormik({
    initialValues: {
      nameOfOrganization: "",
      organizationAddress: "",
      organizationPhone: "",
      organizationEmail: "",
    },
    validationSchema: Yup.object().shape({
      nameOfOrganization: Yup.string().required(FIELD_REQUIRED_MESSAGE),
      organizationAddress: Yup.string().required(FIELD_REQUIRED_MESSAGE),
      organizationPhone: Yup.string().required(FIELD_REQUIRED_MESSAGE),
      organizationEmail: Yup.string().required(FIELD_REQUIRED_MESSAGE),
    }),
    onSubmit: (values) => {
      const organizationsList = settings.organizationsList;

      if (values._id) {
        organizationsList[organizationsList.indexOf(selectedOrganization)] =
          values;
      } else {
        organizationsList.push(values);
      }

      updateSettings(
        {
          ...settings,
          organizationsList,
        },
        {
          onSuccess: () => {
            toast.success(
              selectedOrganization.nameOfOrganization
                ? "Updated organization"
                : "Organization saved"
            );
            refetchSettings();
            setSelectedOrganization({});
            formik.resetForm();
            document.querySelector("#close-update-org-modal").click();
          },
        }
      );
    },
  });

  useEffect(() => {
    if (selectedOrganization.nameOfOrganization) {
      formik.setValues(selectedOrganization);
    } else {
      formik.setValues(formik.initialValues);
    }

    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [selectedOrganization]);

  return (
    <div
      className="modal fade"
      id="update-org-modal"
      data-bs-backdrop="static"
      data-bs-keyboard="false"
      tabIndex={-1}
      aria-labelledby="update-org-modal"
      aria-hidden="true"
    >
      <div className="modal-dialog modal-dialog-centered modal-dialog-scrollable">
        <div className="modal-content">
          <div className="modal-header">
            <h1 className="fs-1 fw-normal text-center">
              {formik.values._id ? "Edit" : "Add"} organization
            </h1>
            <button
              type="button"
              className="btn-close"
              data-bs-dismiss="modal"
              aria-label="Close"
              id="close-update-org-modal"
              onClick={() => setSelectedOrganization({})}
            />
          </div>
          <div className="modal-body">
            <form id="addOrgForm" onSubmit={formik.handleSubmit}>
              <div className="form-floating mb-4 has-validation">
                <input
                  type="text"
                  className={clsx(
                    "form-control",
                    formik.errors.nameOfOrganization &&
                      formik.touched.nameOfOrganization &&
                      "is-invalid"
                  )}
                  id="name"
                  placeholder="Name"
                  {...formik.getFieldProps("nameOfOrganization")}
                />
                <label htmlFor="name">Name</label>
                <span className="invalid-feedback">
                  {formik.errors.nameOfOrganization}
                </span>
              </div>
              <div className="form-floating mb-4">
                <input
                  type="text"
                  name="Email"
                  className={clsx(
                    "form-control",
                    formik.errors.organizationAddress &&
                      formik.touched.organizationAddress &&
                      "is-invalid"
                  )}
                  id="organizationAddress"
                  placeholder="Address"
                  {...formik.getFieldProps("organizationAddress")}
                />
                <label htmlFor="organizationAddress">Address</label>
                <span className="invalid-feedback">
                  {formik.errors.organizationAddress}
                </span>
              </div>
              <div className="form-floating mb-4">
                <input
                  type="text"
                  name="Email"
                  className={clsx(
                    "form-control",
                    formik.errors.organizationEmail &&
                      formik.touched.organizationEmail &&
                      "is-invalid"
                  )}
                  id="organizationEmail"
                  placeholder="Email"
                  {...formik.getFieldProps("organizationEmail")}
                />
                <label htmlFor="organizationEmail">Email address</label>
                <span className="invalid-feedback">
                  {formik.errors.organizationEmail}
                </span>
              </div>

              <div className="form-floating mb-4">
                <ReactInputMask
                  mask={"(999) 999-9999"}
                  maskChar=" "
                  {...formik.getFieldProps("organizationPhone")}
                >
                  {(inputProps) => (
                    <input
                      type="tel"
                      name="Phone"
                      className={clsx(
                        "form-control phone-mask",
                        formik.errors.organizationPhone &&
                          formik.touched.organizationPhone &&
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
                  {formik.errors.organizationPhone}
                </span>
              </div>
              <div className="d-grid gap-2">
                <button
                  type="submit"
                  className="btn btn-primary btn-lg fs-4 of-br"
                >
                  Save organization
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
