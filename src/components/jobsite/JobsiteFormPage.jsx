import DashboardLayout from "@/components/layout/dashboard";
import { BACKEND_URL, FIELD_REQUIRED_MESSAGE, ROUTES } from "@/lib/constants";
import useAuthHeaders from "@/lib/hooks/useAuthHeaders";
import createJobsite from "@/lib/jobsite/createJobsite";
import useCounties from "@/lib/jobsite/useCounties";
import useJobsites from "@/lib/jobsite/useJobsites";
import { omit } from "@/lib/utils";
import axios from "axios";
import clsx from "clsx";
import { useFormik } from "formik";
import { useRouter } from "next/router";
import { useMutation, useQuery } from "react-query";
import * as Yup from "yup";

export default function JobsiteFormPage({ isEditMode = false }) {
  const requiredStringSchema = Yup.string().required(FIELD_REQUIRED_MESSAGE);
  const router = useRouter();
  const authHeaders = useAuthHeaders();
  const { data: counties } = useCounties();
  const { mutate, isLoading, error } = useMutation(
    (values) =>
      createJobsite(
        omit(
          {
            ...initialData,
            name: values.jobsite_name,
            county: values.county,
            streetAddress: values.street_address,
            latitude: values.lat,
            longitude: values.long,
            billingAddress: values.billing_address,
            autoTestAnnually: values.auto_test,
          },
          values.street_address ? ["latitude", "longitude"] : ["streetAddress"]
        ),
        authHeaders,
        isEditMode
      ),
    {
      onSuccess: () => router.push(ROUTES.jobsites),
      onError: console.log,
    }
  );

  const formik = useFormik({
    initialValues: {
      jobsite_name: "",
      county: "",
      street_address: "",
      lat: "",
      long: "",
      billing_address: "",
      auto_test: true,
    },
    validationSchema: Yup.object().shape({
      jobsite_name: requiredStringSchema,
      county: requiredStringSchema,
      street_address: Yup.string(),
      lat: Yup.number(),
      long: Yup.number(),
      billing_address: requiredStringSchema,
      auto_test: Yup.bool(),
    }),
    validate: (values) => {
      if (!values.street_address && (!values.lat || !values.long)) {
        return {
          street_address: FIELD_REQUIRED_MESSAGE,
        };
      }
    },
    onSubmit: mutate,
  });

  const { data: initialData } = useQuery(
    ["jobsite-edit-details", router.query?.id],
    () =>
      axios
        .get(`${BACKEND_URL}/v1/jobsites/getJobsiteById/${router.query.id}`, {
          headers: authHeaders,
        })
        .then((res) => res.data),
    {
      enabled: isEditMode && !!router.query.id && !!authHeaders.Authorization,
      onSuccess: (jobsite) =>
        Object.entries({
          jobsite_name: jobsite.name,
          county: jobsite.county.id,
          street_address: jobsite.streetAddress,
          lat: jobsite.latitude,
          long: jobsite.longitude,
          billing_address: jobsite.billingAddress,
          auto_test: jobsite.autoTestAnnually,
        }).forEach(([key, value]) => formik.setFieldValue(key, value)),
    }
  );
  const { data: jobsites } = useJobsites();

  return (
    <DashboardLayout
      title={isEditMode ? "Edit Jobsite - One Flow" : "Add Jobsite - One Flow"}
      disableSidebar={jobsites.totalResults < 1}
    >
      <div className="content container mb-10">
        <div className="row justify-content-center pt-3">
          <div className="col-lg-6 col-12">
            {/* HEADER */}
            <div className="mb-4 text-left">
              <div>
                <h1 className="display-3 fw-normal">
                  {isEditMode ? "Update jobsite" : "Add a jobsite"}
                </h1>
              </div>
            </div>
            {/* WELCOME BANNER: EMPTY STATE */}
            <div className="card pt-2 mb-5 of-br zi-3">
              <div className="card-body">
                <form onSubmit={formik.handleSubmit}>
                  {/* JOBSITE NAME */}
                  <div className="form-floating mb-4">
                    <input
                      type="text"
                      name="Jobsite name"
                      className={clsx(
                        "form-control",
                        formik.errors.jobsite_name &&
                          formik.touched.jobsite_name &&
                          "is-invalid"
                      )}
                      id="nj_JobsiteName"
                      placeholder="Jobsite"
                      {...formik.getFieldProps("jobsite_name")}
                    />
                    <label htmlFor="nj_JobsiteName">Jobsite name</label>
                    <p className="pt-2 small">eg. Home, Acme, Inc.</p>
                    <span className="invalid-feedback">Field required</span>
                  </div>
                  <span className="divider-center text-dark text-uppercase mb-4">
                    Jobsite location
                  </span>
                  {/* COUNTY */}
                  <div className="col-12 mb-4">
                    <div
                      className="alert alert-light mb-4 of-br mb-0 d-snone text-gray-700 text-center"
                      role="alert"
                    >
                      <i className="bi bi-check2-circle me-2" />
                      <span className="fw-light">
                        We only service the following counties.
                      </span>
                    </div>
                    <div className="form-floating">
                      <select
                        name="County"
                        className={clsx(
                          "js-select form-select county-select",
                          formik.errors.county &&
                            formik.touched.county &&
                            "is-invalid"
                        )}
                        id="nj_county"
                        autoComplete="off"
                        {...formik.getFieldProps("county")}
                      >
                        <option disabled value="">
                          Select a county
                        </option>
                        {counties
                          ?.sort((a, b) => a.name.localeCompare(b.name))
                          .map((county) => (
                            <option value={county.id} key={county.id}>
                              {county.name}
                            </option>
                          ))}
                      </select>
                      <label htmlFor="nj_county">County</label>
                      <span className="invalid-feedback">Field required</span>
                    </div>
                  </div>
                  {/* STREET ADDRESS */}
                  <div className="form-floating mb-4">
                    <input
                      type="text"
                      name="Jobsite street"
                      className={clsx(
                        "form-control",
                        formik.errors.street_address &&
                          formik.touched.street_address &&
                          "is-invalid"
                      )}
                      id="nj_JobsiteAddress"
                      placeholder="Street Address"
                      {...formik.getFieldProps("street_address")}
                    />
                    <label htmlFor="nj_JobsiteAddress">Street address</label>
                    <span className="invalid-feedback">Field required</span>
                  </div>
                  {!formik.values.street_address && (
                    <>
                      <span className="divider-center text-gray-700 mb-4">
                        OR COORDINATES (OPTIONAL)
                      </span>
                      {/* COORDINATES */}
                      <div className="row">
                        <div className="col-sm-6">
                          <div className="form-floating mb-4">
                            <input
                              type="text"
                              name="Latitude"
                              className={clsx(
                                "form-control",
                                formik.errors.lat &&
                                  formik.touched.lat &&
                                  "is-invalid"
                              )}
                              id="nj_Latitude"
                              placeholder="Latitude"
                              {...formik.getFieldProps("lat")}
                            />
                            <label htmlFor="nj_Latitude">Latitude</label>
                            <span className="invalid-feedback">
                              {formik.errors.lat}
                            </span>
                          </div>
                        </div>
                        <div className="col-sm-6">
                          <div className="form-floating mb-4">
                            <input
                              type="text"
                              name="Longitude"
                              className={clsx(
                                "form-control",
                                formik.errors.long &&
                                  formik.touched.long &&
                                  "is-invalid"
                              )}
                              id="nj_Longitude"
                              placeholder="Longitude"
                              {...formik.getFieldProps("long")}
                            />
                            <label htmlFor="nj_Longitude">Longitude</label>
                            <span className="invalid-feedback">
                              {formik.errors.long}
                            </span>
                          </div>
                        </div>
                      </div>
                    </>
                  )}
                  {/* BILLING ADDRESS */}
                  <div className="form-floating mb-4">
                    <input
                      type="text"
                      name="Billing address"
                      className={clsx(
                        "form-control",
                        formik.errors.billing_address &&
                          formik.touched.billing_address &&
                          "is-invalid"
                      )}
                      id="nj_billingAddress"
                      placeholder="Billing address"
                      {...formik.getFieldProps("billing_address")}
                    />
                    <label htmlFor="nj_billingAddress">Billing address</label>
                    <span className="invalid-feedback">Field required</span>
                  </div>
                  {/* AUTO TEST*/}
                  <div className="form-check mb-5">
                    <input
                      type="checkbox"
                      className="form-check-input"
                      checked={formik.values.auto_test}
                      onChange={(event) =>
                        formik.setFieldValue("auto_test", event.target.checked)
                      }
                    />
                    <label
                      className="form-check-label fw-normal"
                      htmlFor="nj_autoTestCheckbox"
                    >
                      Auto-test annually
                    </label>
                    <div className="text-small-cap">
                      AUTOMATICALLY SCHEDULE AND BILL ME FOR TESTING ALL DEVICES
                      CREATED UNDER THIS JOBSITE BEFORE THE DUE DATE
                    </div>
                  </div>
                  <div className="d-grid gap-2">
                    <button
                      type="submit"
                      className="btn btn-primary btn-lg fs-4 of-br"
                      disabled={isLoading}
                    >
                      {isEditMode ? "Update" : "Create"} jobsite{" "}
                      <i className="bi-chevron-right button-icon" />
                    </button>
                  </div>
                  {error?.response?.data.error && (
                    <div
                      className="alert alert-light br-100 mb-0 mt-4 text-gray-700 text-center"
                      role="alert"
                    >
                      <i className="bi bi-exclamation-circle-fill me-1" />{" "}
                      {error?.response?.data.error}
                    </div>
                  )}
                </form>
              </div>
            </div>
          </div>
        </div>
        {/* End Row */}
      </div>
    </DashboardLayout>
  );
}
