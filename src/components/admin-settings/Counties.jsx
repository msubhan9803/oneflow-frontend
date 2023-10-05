import useCounties from "@/lib/jobsite/useCounties";
import { useAutoAnimate } from "@formkit/auto-animate/react";
import { useState } from "react";
import { slugify } from "@/lib/utils";
import clsx from "clsx";
import LoadingScreen from "../shared/LoadingScreen";
import useAllSettings from "@/lib/settings/useAllSettings";
import { useEffect } from "react";
import { useFormik } from "formik";
import { FIELD_REQUIRED_MESSAGE } from "@/lib/constants";
import useUpdateCounty from "@/lib/jobsite/useUpdateCounty";
import { toast } from "react-toastify";

export default function Counties() {
  const {
    data: counties,
    isLoading: countiesLoading,
    refetch: refetchCounties,
  } = useCounties();
  const { data: settings } = useAllSettings();
  const { mutate: updateCounty, isLoading: updatingCounty } = useUpdateCounty();
  const [tabIndex, setTabIndex] = useState(0);

  const selectedCounty = counties?.[tabIndex] || {};

  const formik = useFormik({
    initialValues: {
      residentialRateList: [],
      commercialRateList: [],
    },
    validate: (values) => {
      const errors = {
        residentialRateList: [],
        commercialRateList: [],
      };

      values.residentialRateList.forEach((rate, index) => {
        if (!rate) {
          errors.residentialRateList[index] = FIELD_REQUIRED_MESSAGE;
        } else if (isNaN(+rate)) {
          errors.residentialRateList[index] = "Invalid value";
        }
      });

      values.commercialRateList.forEach((rate, index) => {
        if (!rate) {
          errors.commercialRateList[index] = FIELD_REQUIRED_MESSAGE;
        } else if (isNaN(+rate)) {
          errors.commercialRateList[index] = "Invalid value";
        }
      });

      if (errors.residentialRateList.length === 0) {
        delete errors.residentialRateList;
      }

      if (errors.commercialRateList.length === 0) {
        delete errors.commercialRateList;
      }

      return errors;
    },
    onSubmit: (values) => {
      updateCounty(
        {
          residentialRateList: values.residentialRateList.map(Number),
          commercialRateList: values.commercialRateList.map(Number),
          _id: selectedCounty.id,
          name: selectedCounty.name,
        },
        {
          onSuccess: () => {
            refetchCounties();
            toast.success("Updated County successfully");
          },
        }
      );
    },
  });

  useEffect(() => {
    if (counties?.[tabIndex]) {
      const county = counties[tabIndex];
      formik.setValues({
        residentialRateList: county.residentialRateList,
        commercialRateList: county.commercialRateList,
      });
    }

    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [tabIndex, counties]);

  const [parent] = useAutoAnimate();

  return (
    <div className="col-12 mb-5">
      <div className="card of-br">
        <div className="card-header">
          <div className="d-flex align-items-center justify-content-between">
            <div className="d-flex align-items-center">
              <span className="rd-number me-3 bg-soft-primary p-0">1</span>
              <span className="fs-2 text-dark">Rates &amp; Fees</span>
            </div>
            <div className="d-flex align-items-center">
              <a
                href="./of-schedule-test.html"
                data-bs-toggle="modal"
                data-bs-target="#as_addCountyModal"
                className="btn btn-sm btn-outline-primary br-100 fs-4 me-3 d-none d-sm-block"
              >
                <i className="bi bi-plus-lg me-1" />
                Add county
              </a>
              <button
                className="btn btn-sm btn-soft-primary br-100 fs-4 d-none d-sm-block"
                type="button"
                onClick={formik.handleSubmit}
                disabled={updatingCounty}
              >
                <i className="bi bi-check-lg me-1" />
                Save rates
              </button>
              {/* MOBILE ONLY - ADD COUNTY */}
              <a
                data-bs-toggle="modal"
                data-bs-target="#as_addCountyModal"
                className="btn btn-outline-primary btn-icon btn-sm d-sm-none rounded-pill d-flex me-2"
              >
                <i className="bi bi-plus-lg" />
              </a>
              {/* MOBILE ONLY - SAVE FEES */}
              <button
                className="btn btn-primary btn-icon btn-sm d-sm-none rounded-pill d-flex"
                type="button"
                onClick={formik.handleSubmit}
                disabled={updatingCounty}
              >
                <i className="bi bi-check-lg" />
              </button>
            </div>
          </div>
        </div>
        {/* Header */}
        <div className="card-body">
          <div className="row">
            <div className="d-flex align-items-start flex-sm-row flex-lg-row flex-column">
              <div className="col-sm-3 col-12 mb-4 mb-sm-0">
                <div
                  className="nav flex-column nav-pills me-3 fs-4"
                  id="v-pills-tab"
                  role="tablist"
                  aria-orientation="vertical"
                >
                  {counties?.map((county, index) => (
                    <button
                      key={"tab" + county.id}
                      className={clsx(
                        "nav-link text-start mb-2",
                        tabIndex === index && "active"
                      )}
                      id={slugify(county.name) + "-tab"}
                      // data-bs-toggle="pill"
                      // data-bs-target={"#" + slugify(county.name)}
                      type="button"
                      role="tab"
                      aria-controls={slugify(county.name)}
                      onClick={() => setTabIndex(index)}
                    >
                      {county.name}
                    </button>
                  ))}
                </div>
              </div>
              <div className="col-sm-9 col-12">
                <div
                  className="tab-content"
                  id="v-pills-tabContent"
                  ref={parent}
                >
                  <div
                    key={selectedCounty.id}
                    className="tab-pane fade show active"
                    id={slugify(selectedCounty.name)}
                    role="tabpanel"
                    aria-labelledby={slugify(selectedCounty.name) + "-tab"}
                  >
                    <div className="card shadow-none p-4 bg-light w-100">
                      <div className="row">
                        {/* Orange County - Commercial */}
                        <div className="col-sm-6 col-12 mb-5 mb-sm-0">
                          <h4 className="fw-normal fs-4">
                            <i className="bi bi-building me-1" />
                            Commercial
                          </h4>
                          <div>
                            <table className="table table-borderless align-middle">
                              <thead>
                                <tr>
                                  <th
                                    className="text-dark ps-0"
                                    scope="col"
                                    style={{ width: 80 }}
                                  >
                                    Tests
                                  </th>
                                  <th className="text-dark" scope="col">
                                    Price
                                  </th>
                                </tr>
                              </thead>
                              <tbody>
                                {formik.values.commercialRateList?.map(
                                  (rate, index, { length }) => (
                                    <tr key={"commercial-rate" + index}>
                                      <th scope="row">
                                        {index +
                                          1 +
                                          (length === index + 1 ? "+" : "")}
                                      </th>
                                      <td>
                                        <div>
                                          <input
                                            type="number"
                                            name="1 bf-orc-com"
                                            className={clsx(
                                              "form-control",
                                              formik.errors
                                                .commercialRateList?.[index] &&
                                                "is-invalid"
                                            )}
                                            id="1bf-orc-com"
                                            placeholder="Set price"
                                            style={{ width: 80 }}
                                            value={
                                              formik.values.commercialRateList[
                                                index
                                              ]
                                            }
                                            onChange={(event) => {
                                              const rates =
                                                formik.values
                                                  .commercialRateList;
                                              rates[index] = event.target.value;
                                              formik.setFieldValue(
                                                "commercialRateList",
                                                rates
                                              );
                                            }}
                                          />
                                        </div>
                                      </td>
                                    </tr>
                                  )
                                )}
                              </tbody>
                            </table>
                          </div>
                        </div>
                        <div className="col-sm-6 col-12">
                          {/* Orange County - Residential */}
                          <h4 className="fw-normal fs-4">
                            <i className="bi bi-house me-1" /> Residential
                          </h4>
                          <div>
                            <table className="table table-borderless align-middle">
                              <thead>
                                <tr>
                                  <th
                                    className="text-dark ps-0"
                                    scope="col"
                                    style={{ width: 80 }}
                                  >
                                    Tests
                                  </th>
                                  <th className="text-dark" scope="col">
                                    Price
                                  </th>
                                </tr>
                              </thead>
                              <tbody>
                                {formik.values.residentialRateList?.map(
                                  (rate, index, { length }) => (
                                    <tr key={"residential-rate" + index}>
                                      <th scope="row">
                                        {index +
                                          1 +
                                          (length === index + 1 ? "+" : "")}
                                      </th>
                                      <td>
                                        <div>
                                          <input
                                            type="number"
                                            name="1 bf-orc-com"
                                            className={clsx(
                                              "form-control",
                                              formik.errors
                                                .residentialRateList?.[index] &&
                                                "is-invalid"
                                            )}
                                            id="1bf-orc-com"
                                            placeholder="Set price"
                                            style={{ width: 80 }}
                                            value={
                                              formik.values.residentialRateList[
                                                index
                                              ]
                                            }
                                            onChange={(event) => {
                                              const rates =
                                                formik.values
                                                  .residentialRateList;
                                              rates[index] = event.target.value;
                                              formik.setFieldValue(
                                                "residentialRateList",
                                                rates
                                              );
                                            }}
                                          />
                                        </div>
                                      </td>
                                    </tr>
                                  )
                                )}
                              </tbody>
                            </table>
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
          <span className="divider-start fs-3 text-dark mt-4 mb-4">
            Other fees
          </span>
          <div className="row">
            <div className="col-sm-4 col-12">
              {/* RUSH FEE */}
              <div className="form-floating mb-4">
                <input
                  type="text"
                  name="Rush fee"
                  className="form-control"
                  id="as_rushFee"
                  placeholder="Rush/Emergency fee"
                  value={settings?.rushFee}
                />
                <label htmlFor="as_rushFee">Rush/Emergency fee</label>
                <span className="invalid-feedback">Field required</span>
              </div>
            </div>
            <div className="col-sm-4 col-12">
              {/* TAX FEE */}
              <div className="form-floating mb-4">
                <input
                  type="text"
                  name="Taxes"
                  className="form-control"
                  id="as_taxFee"
                  placeholder="Rush/Emergency fee"
                  value={settings?.tax}
                />
                <label htmlFor="as_taxFee">Tax (%)</label>
                <span className="invalid-feedback">Field required</span>
              </div>
            </div>
            <div className="col-sm-4 col-12">
              {/* SERVICE FEE */}
              <div className="form-floating mb-4">
                <input
                  type="text"
                  name="Service fee"
                  className="form-control"
                  id="as_serviceFee"
                  placeholder="Service fee"
                  value={settings?.serviceFee}
                />
                <label htmlFor="as_serviceFee">Service fee (%)</label>
                <span className="invalid-feedback">Field required</span>
              </div>
            </div>
          </div>
        </div>
        {/* End Header */}
      </div>

      <LoadingScreen show={countiesLoading} />
    </div>
  );
}
