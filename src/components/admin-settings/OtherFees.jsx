import { FIELD_REQUIRED_MESSAGE } from "@/lib/constants";
import useAllSettings from "@/lib/settings/useAllSettings";
import useUpdateSettings from "@/lib/settings/useUpdateSettings";
import { pick } from "@/lib/utils";
import clsx from "clsx";
import { useFormik } from "formik";
import { useEffect } from "react";
import { toast } from "react-toastify";
import * as Yup from "yup";

export default function OtherFees() {
  const {
    data: settings,
    refetch: refetchSettings,
    isLoading: isLoadingSettings,
  } = useAllSettings();

  const { mutate: updateSettings, isLoading: updatingSettings } =
    useUpdateSettings();

  const formik = useFormik({
    initialValues: {
      rushFee: "",
      serviceFee: "",
      tax: "",
    },
    validationSchema: Yup.object().shape({
      rushFee: Yup.number().required(FIELD_REQUIRED_MESSAGE),
      serviceFee: Yup.number().required(FIELD_REQUIRED_MESSAGE),
      tax: Yup.number().required(FIELD_REQUIRED_MESSAGE),
    }),
    onSubmit: (values) => {
      updateSettings(
        {
          ...settings,
          ...values,
        },
        {
          onSuccess: () => {
            toast.success("Settings updated successfully");
          },
        }
      );
    },
  });

  useEffect(() => {
    settings &&
      formik.setValues(pick(settings, ["rushFee", "serviceFee", "tax"]));

    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [settings]);

  return (
    <form onSubmit={formik.handleSubmit}>
      <span className="divider-start fs-3 text-dark mt-4 mb-4">Other fees</span>
      <div className="row">
        <div className="col-sm-4 col-12">
          {/* RUSH FEE */}
          <div className="form-floating mb-4">
            <input
              type="number"
              className={clsx(
                "form-control",
                formik.errors.rushFee && formik.touched.rushFee && "is-invalid"
              )}
              id="as_rushFee"
              placeholder="Rush/Emergency fee"
              {...formik.getFieldProps("rushFee")}
            />
            <label htmlFor="as_rushFee">Rush/Emergency fee</label>
            <span className="invalid-feedback">{formik.errors.rushFee}</span>
          </div>
        </div>
        <div className="col-sm-4 col-12">
          {/* TAX FEE */}
          <div className="form-floating mb-4">
            <input
              type="number"
              className={clsx(
                "form-control",
                formik.errors.tax && formik.touched.tax && "is-invalid"
              )}
              id="as_taxFee"
              placeholder="Rush/Emergency fee"
              {...formik.getFieldProps("tax")}
            />
            <label htmlFor="as_taxFee">Tax (%)</label>
            <span className="invalid-feedback">{formik.errors.tax}</span>
          </div>
        </div>
        <div className="col-sm-4 col-12">
          {/* SERVICE FEE */}
          <div className="form-floating mb-4">
            <input
              type="number"
              name="Service fee"
              className={clsx(
                "form-control",
                formik.errors.serviceFee &&
                  formik.touched.serviceFee &&
                  "is-invalid"
              )}
              id="as_serviceFee"
              placeholder="Service fee"
              {...formik.getFieldProps("serviceFee")}
            />
            <label htmlFor="as_serviceFee">Service fee (%)</label>
            <span className="invalid-feedback">{formik.errors.serviceFee}</span>
          </div>
        </div>
      </div>
      <button
        type="submit"
        className="btn btn-sm btn-soft-primary br-100 fs-4"
        disabled={updatingSettings}
      >
        <i className="bi bi-check-lg me-1" />
        Save fees
      </button>
    </form>
  );
}
