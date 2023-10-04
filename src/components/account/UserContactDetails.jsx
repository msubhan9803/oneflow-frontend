import { FIELD_REQUIRED_MESSAGE, USER_ACCOUNT_TYPES } from "@/lib/constants";
import useAuth from "@/lib/hooks/useAuth";
import useUpdateContactDetails from "@/lib/users/useUpdateContactDetails";
import clsx from "clsx";
import { useFormik } from "formik";
import { useEffect } from "react";
import ReactInputMask from "react-input-mask";
import { toast } from "react-toastify";
import * as Yup from "yup";

export default function UserContactDetails() {
  const { user, refetchUserDetails } = useAuth();

  const { mutate: updateContactDetails, isLoading } = useUpdateContactDetails();

  const formik = useFormik({
    initialValues: {
      first_name: "",
      last_name: "",
      email: "",
      phone: "",
      company: "",
    },
    validationSchema: Yup.object().shape({
      first_name: Yup.string().required(FIELD_REQUIRED_MESSAGE),
      last_name: Yup.string().required(FIELD_REQUIRED_MESSAGE),
      phone: Yup.string().required(FIELD_REQUIRED_MESSAGE),
      email: Yup.string()
        .email("Invalid email.")
        .required(FIELD_REQUIRED_MESSAGE),
    }),
    validate: (values) => {
      if (
        user?.accountType === USER_ACCOUNT_TYPES.commercial &&
        !values.company.length
      )
        return { company: FIELD_REQUIRED_MESSAGE };

      return {};
    },
    onSubmit: (values) => {
      updateContactDetails(
        {
          firstName: values.first_name,
          lastName: values.last_name,
          email: values.email,
          companyName: values.company,
          phoneNumber: values.phone,
          fullName: `${values.first_name.trim()} ${values.last_name.trim()}`,
        },
        {
          onSuccess: () => {
            toast.success("Data updated succuessfully");
            refetchUserDetails();
          },
        }
      );
    },
  });

  useEffect(() => {
    if (!user) return;

    formik.setValues({
      first_name: user.firstName,
      last_name: user.lastName,
      email: user.email,
      phone: user.phoneNumber,
      company: user.companyName,
    });

    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [user]);

  return (
    <div className="col-12 mb-5">
      <div className="card of-br">
        <div className="card-header">
          <div className="d-flex align-items-center justify-content-between">
            <div className="d-flex align-items-center">
              <span className="rd-number me-3 bg-soft-primary p-0">1</span>
              <span className="fs-2 text-dark">Contact information</span>
            </div>
            <div className="d-flex align-items-center">
              <button
                className="btn btn-sm btn-soft-primary br-100 fs-4 d-none d-sm-block"
                type="button"
                onClick={formik.handleSubmit}
                disabled={isLoading}
              >
                <i className="bi bi-check-lg me-1" /> Save
              </button>
              <button
                className="btn btn-primary btn-icon btn-sm d-sm-none rounded-pill d-flex me-2"
                type="button"
                onClick={formik.handleSubmit}
                disabled={isLoading}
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
            {/* FIRST NAME */}
            <div className="col-sm-6">
              <div className="form-floating mb-4 has-validation">
                <input
                  type="text"
                  className={clsx(
                    "form-control",
                    formik.errors.first_name &&
                      formik.touched.first_name &&
                      "is-invalid"
                  )}
                  id="firstName"
                  placeholder="First name"
                  {...formik.getFieldProps("first_name")}
                />
                <label htmlFor="firstName">First name</label>
                <span className="invalid-feedback">
                  {formik.errors.first_name}
                </span>
              </div>
            </div>
            {/* Last Name */}
            <div className="col-sm-6">
              <div className="form-floating mb-4">
                <input
                  type="text"
                  name="Last name"
                  className={clsx(
                    "form-control",
                    formik.errors.last_name &&
                      formik.touched.last_name &&
                      "is-invalid"
                  )}
                  id="lastName"
                  placeholder="Last name"
                  {...formik.getFieldProps("last_name")}
                />
                <label htmlFor="lastName">Last name</label>
                <span className="invalid-feedback">
                  {formik.errors.last_name}
                </span>
              </div>
            </div>

            <div className="col-sm-6">
              <div className="form-floating mb-4">
                <input
                  type="text"
                  name="Email"
                  className={clsx(
                    "form-control",
                    formik.errors.email && formik.touched.email && "is-invalid"
                  )}
                  id="email"
                  placeholder="Email Address"
                  {...formik.getFieldProps("email")}
                />
                <label htmlFor="email">Email address</label>
                <span className="invalid-feedback">{formik.errors.email}</span>
              </div>
            </div>
            <div className="col-sm-6">
              <div className="form-floating mb-4">
                <ReactInputMask
                  mask={"(999) 999-9999"}
                  maskChar=" "
                  {...formik.getFieldProps("phone")}
                >
                  {(inputProps) => (
                    <input
                      type="tel"
                      name="Phone"
                      className={clsx(
                        "form-control phone-mask",
                        formik.errors.phone &&
                          formik.touched.phone &&
                          "is-invalid"
                      )}
                      id="phone"
                      placeholder="Phone"
                      {...inputProps}
                    />
                  )}
                </ReactInputMask>
                <label htmlFor="phone">Phone</label>
                <span className="invalid-feedback">{formik.errors.phone}</span>
              </div>
            </div>

            {user?.accountType === USER_ACCOUNT_TYPES.commercial && (
              <div className="col-sm-6 col-12 mb-4">
                <div className="form-floating mb-4">
                  <input
                    type="text"
                    className={clsx(
                      "form-control",
                      formik.errors.company &&
                        formik.touched.company &&
                        "is-invalid"
                    )}
                    id="company"
                    placeholder="Company name"
                    {...formik.getFieldProps("company")}
                  />
                  <label htmlFor="company">Company name</label>
                  <span className="invalid-feedback">
                    {formik.errors.company}
                  </span>
                </div>
              </div>
            )}
          </div>
        </div>
        {/* End Header */}
      </div>
    </div>
  );
}
