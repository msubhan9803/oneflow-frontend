import useChangePassword from "@/lib/account/useChangePassword";
import { FIELD_REQUIRED_MESSAGE } from "@/lib/constants";
import clsx from "clsx";
import { useFormik } from "formik";
import { useState } from "react";
import { toast } from "react-toastify";
import * as Yup from "yup";

export default function UpdatePassword() {
  const [showPassword, setShowPassword] = useState(false);

  const {
    mutate: changePassword,
    isLoading: changingPassword,
    data,
    error,
  } = useChangePassword();

  console.log(data, error);

  const formik = useFormik({
    initialValues: {
      currentPassword: "",
      newPassword: "",
      confirmPassword: "",
    },
    validationSchema: Yup.object().shape({
      currentPassword: Yup.string().required(FIELD_REQUIRED_MESSAGE),
      newPassword: Yup.string()
        .min(8, "8+ characters required")
        .required(FIELD_REQUIRED_MESSAGE),
      confirmPassword: Yup.string()
        .oneOf([Yup.ref("newPassword"), null], "Passwords don't match")
        .required(FIELD_REQUIRED_MESSAGE),
    }),
    onSubmit: (values) => {
      changePassword(
        {
          currentPassword: values.currentPassword,
          newPassword: values.newPassword,
        },
        {
          onSuccess: (data) => {
            toast.success(data.message);
            formik.resetForm();
          },
          onError: (error) => {
            if (error.error) toast.error(error.error);
          },
        }
      );
    },
  });

  return (
    <form className="col-12 mb-5" onSubmit={formik.handleSubmit}>
      <div className="card of-br">
        <div className="card-header">
          <div className="d-flex align-items-center justify-content-between">
            <div className="d-flex align-items-center">
              <span className="rd-number me-3 bg-soft-primary p-0">2</span>
              <span className="fs-2 text-dark">Change password</span>
            </div>
            <div className="d-flex align-items-center">
              <button
                type="submit"
                className="btn btn-sm btn-soft-primary br-100 fs-4 d-none d-sm-block"
                disabled={changingPassword}
              >
                <i className="bi bi-check-lg me-1" /> Update password
              </button>
              <button
                type="submit"
                className="btn btn-primary btn-icon btn-sm d-sm-none rounded-pill d-flex me-2"
                disabled={changingPassword}
              >
                <i className="bi bi-check-lg" />
              </button>
            </div>
          </div>
        </div>
        {/* Header */}
        <div className="card-body">
          {/* CONTACT DETAILS */}
          <div className="row mb-2">
            {/* Current Password */}
            <div className="col-sm-6 col-12 mb-4">
              <div className="mb-1">
                <div className="input-group input-group-merge">
                  <div className="form-floating">
                    <input
                      type={showPassword ? "text" : "password"}
                      placeholder="Current Password"
                      className={clsx(
                        "toggle-password form-control form-control-lg",
                        formik.errors.currentPassword &&
                          formik.touched.currentPassword &&
                          "is-invalid"
                      )}
                      id="signupPassword"
                      aria-label="8+ characters required"
                      minLength={8}
                      {...formik.getFieldProps("currentPassword")}
                    />
                    <label htmlFor="signupPassword">Current Password</label>
                    <a
                      className="password-target input-group-append input-group-text"
                      onClick={() => {
                        setShowPassword((show) => !show);
                      }}
                      href="javascript:void(0);"
                    >
                      <i
                        className={`password-show-icon ${
                          showPassword ? "bi-eye" : "bi-eye-slash"
                        }`}
                      />
                    </a>
                  </div>
                </div>
                {formik.errors.currentPassword &&
                  formik.touched.currentPassword && (
                    <div
                      className="invalid-feedback d-block"
                      aria-describedby="signupPassword"
                    >
                      {formik.errors.currentPassword}
                    </div>
                  )}
              </div>

              <div className="input-group input-group-merge mb-3">
                <div className="form-floating">
                  <input
                    type={showPassword ? "text" : "password"}
                    placeholder="New Password"
                    className={clsx(
                      "toggle-password form-control form-control-lg",
                      formik.errors.newPassword &&
                        formik.touched.newPassword &&
                        "is-invalid"
                    )}
                    id="newPassword"
                    aria-label="8+ characters required"
                    {...formik.getFieldProps("newPassword")}
                  />
                  <label htmlFor="newPassword">New Password</label>
                  <a
                    className="password-target input-group-append input-group-text"
                    onClick={() => {
                      setShowPassword((show) => !show);
                    }}
                    href="javascript:void(0);"
                  >
                    <i
                      className={`password-show-icon ${
                        showPassword ? "bi-eye" : "bi-eye-slash"
                      }`}
                    />
                  </a>
                </div>
              </div>
              <div className="input-group input-group-merge">
                <div className="form-floating">
                  <input
                    type={showPassword ? "text" : "password"}
                    placeholder="Confirm Password"
                    className={clsx(
                      "toggle-password form-control form-control-lg",
                      formik.errors.confirmPassword &&
                        formik.touched.confirmPassword &&
                        "is-invalid"
                    )}
                    id="confirmPassword"
                    aria-label="8+ characters required"
                    {...formik.getFieldProps("confirmPassword")}
                  />
                  <label htmlFor="confirmPassword">Cofirm Password</label>
                  <a
                    className="password-target input-group-append input-group-text"
                    onClick={() => {
                      setShowPassword((show) => !show);
                    }}
                    href="javascript:void(0);"
                  >
                    <i
                      className={`password-show-icon ${
                        showPassword ? "bi-eye" : "bi-eye-slash"
                      }`}
                    />
                  </a>
                </div>
              </div>
            </div>
            {/* Confirm New Password */}
            <div className="col-sm-6 col-12" />
          </div>
        </div>
        {/* End Header */}
      </div>
    </form>
  );
}
