import AddCountyModal from "@/components/admin-settings/AddCountyModal";
import AddOrganizationModal from "@/components/admin-settings/AddOrganizationModal";
import AddTechnicianModal from "@/components/admin-settings/AddTechnicianModal";
import DashboardLayout from "@/components/layout/dashboard";
import LoadingScreen from "@/components/shared/LoadingScreen";
import useCounties from "@/lib/jobsite/useCounties";
import useAllSettings from "@/lib/settings/useAllSettings";
import { slugify } from "@/lib/utils";
import { useAutoAnimate } from "@formkit/auto-animate/react";
import clsx from "clsx";
import { useState } from "react";

export default function AdminSettings() {
  const { data: counties, isLoading: countiesLoading } = useCounties();
  const [tabIndex, setTabIndex] = useState(0);

  const selectedCounty = counties[tabIndex] || {};

  const { data: settings, isLoading: settingsLoading } = useAllSettings();

  const [parent] = useAutoAnimate();

  return (
    <DashboardLayout title="Settings - One Flow">
      <div className="content container mb-8">
        <div className="row justify-content-center pt-3 d-nones">
          <div className="col-12 col-sm-12 col-lg-12">
            {/* HEADER */}
            <div className="d-flex mb-5 align-items-center justify-content-between">
              <div>
                <h1 className="display-3 me-2 fw-normal">Settings</h1>
              </div>
            </div>
            {/*  1 RATES & FEES */}
            <div className="col-12 mb-5">
              <div className="card of-br">
                <div className="card-header">
                  <div className="d-flex align-items-center justify-content-between">
                    <div className="d-flex align-items-center">
                      <span className="rd-number me-3 bg-soft-primary p-0">
                        1
                      </span>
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
                      <a
                        href="#"
                        className="btn btn-sm btn-soft-primary br-100 fs-4 d-none d-sm-block"
                      >
                        <i className="bi bi-check-lg me-1" />
                        Save rates
                      </a>
                      {/* MOBILE ONLY - ADD COUNTY */}
                      <a
                        data-bs-toggle="modal"
                        data-bs-target="#as_addCountyModal"
                        className="btn btn-outline-primary btn-icon btn-sm d-sm-none rounded-pill d-flex me-2"
                      >
                        <i className="bi bi-plus-lg" />
                      </a>
                      {/* MOBILE ONLY - SAVE FEES */}
                      <a className="btn btn-primary btn-icon btn-sm d-sm-none rounded-pill d-flex">
                        <i className="bi bi-check-lg" />
                      </a>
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
                            aria-labelledby={
                              slugify(selectedCounty.name) + "-tab"
                            }
                          >
                            <div className="card shadow-none p-4 bg-light w-100">
                              <div className="row">
                                {/* Orange County - Commercial */}
                                <div className="col-sm-6 col-12 mb-5 mb-sm-0">
                                  <h4 className="fw-normal fs-4">
                                    <i className="bi bi-building me-1" />
                                    Commercial
                                  </h4>
                                  <form action>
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
                                        {selectedCounty.commercialRateList?.map(
                                          (rate, index, { length }) => (
                                            <tr key={"commercial-rate" + index}>
                                              <th scope="row">
                                                {index +
                                                  1 +
                                                  (length === index + 1
                                                    ? "+"
                                                    : "")}
                                              </th>
                                              <td>
                                                <div>
                                                  <input
                                                    type="number"
                                                    name="1 bf-orc-com"
                                                    className="form-control"
                                                    id="1bf-orc-com"
                                                    placeholder="Set price"
                                                    style={{ width: 80 }}
                                                    value={rate}
                                                  />
                                                </div>
                                              </td>
                                            </tr>
                                          )
                                        )}
                                      </tbody>
                                    </table>
                                  </form>
                                </div>
                                <div className="col-sm-6 col-12">
                                  {/* Orange County - Residential */}
                                  <h4 className="fw-normal fs-4">
                                    <i className="bi bi-house me-1" />{" "}
                                    Residential
                                  </h4>
                                  <form action>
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
                                        {selectedCounty.residentialRateList?.map(
                                          (rate, index, { length }) => (
                                            <tr
                                              key={"residential-rate" + index}
                                            >
                                              <th scope="row">
                                                {index +
                                                  1 +
                                                  (length === index + 1
                                                    ? "+"
                                                    : "")}
                                              </th>
                                              <td>
                                                <div>
                                                  <input
                                                    type="number"
                                                    name="1 bf-orc-com"
                                                    className="form-control"
                                                    id="1bf-orc-com"
                                                    placeholder="Set price"
                                                    style={{ width: 80 }}
                                                    value={rate}
                                                  />
                                                </div>
                                              </td>
                                            </tr>
                                          )
                                        )}
                                      </tbody>
                                    </table>
                                  </form>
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
            </div>
            {/*  2 ORGANIZATIONS */}
            <div className="col-12 mb-5">
              <div className="card of-br">
                <div className="card-header">
                  <div className="d-flex align-items-center justify-content-between">
                    <div className="d-flex align-items-center">
                      <span className="rd-number me-3 bg-soft-primary p-0">
                        2
                      </span>
                      <span className="fs-2 text-dark">Organizations</span>
                    </div>
                    <a
                      data-bs-toggle="modal"
                      data-bs-target="#as_addOrgModal"
                      className="btn btn-sm btn-outline-primary br-100 fs-4 d-none d-sm-block"
                    >
                      <i className="bi bi-plus-lg me-1" />
                      Add organization
                    </a>
                    <a
                      data-bs-toggle="modal"
                      data-bs-target="#as_addOrgModal"
                      className="btn btn-primary btn-icon btn-sm d-sm-none rounded-pill d-flex"
                    >
                      <i className="bi bi-plus-lg" />
                    </a>
                  </div>
                </div>
                {/* Header */}
                <div className="card-body table-responsive">
                  <table className="table table-borderless table-nowrap table-align-middle cards-table">
                    <thead>
                      <tr>
                        <th>Name &amp; Address</th>
                        <th>Contact Info</th>
                        <th>Actions</th>
                      </tr>
                    </thead>
                    <tbody>
                      {settings?.organizationsList?.map((organization) => (
                        <tr key={organization._id}>
                          <td>
                            <div className="d-flex flex-column">
                              <p className="fs-4 mb-0 text-dark">
                                {organization.nameOfOrganization}
                              </p>
                              <p className="table-text text-secondary fs-5">
                                <span>{organization.organizationAddress}</span>
                              </p>
                            </div>
                          </td>
                          <td>
                            <div className="d-flex flex-column">
                              <a
                                href={`tel:${organization.organizationPhone}`}
                                className="fs-4 mb-0 text-dark text-uppercase"
                              >
                                {organization.organizationPhone}
                              </a>
                              <p className="table-text text-secondary fs-5">
                                <span>{organization.organizationEmail}</span>
                              </p>
                            </div>
                          </td>
                          <td>
                            <a
                              href="#"
                              data-bs-toggle="modal"
                              data-bs-target="#as_editOrgModal"
                              className="fs-6 text-uppercase me-2 text-gray-700"
                            >
                              Edit
                            </a>
                            <a
                              href="#"
                              className="fs-6 text-uppercase text-dark"
                              data-bs-toggle="modal"
                              data-bs-target="#as_deleteOrgModal"
                            >
                              <i className="bi bi-x-circle-fill" />
                            </a>
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
                {/* End Header */}
              </div>
            </div>
            {/*  3 TECHNICIANS */}
            <section className="col-12 mb-5" id="add-technician">
              <div className="card of-br">
                <div className="card-header">
                  <div className="d-flex align-items-center justify-content-between">
                    <div className="d-flex align-items-center">
                      <span className="rd-number me-3 bg-soft-primary p-0">
                        3
                      </span>
                      <span className="fs-2 text-dark">Technicians</span>
                    </div>
                    <a
                      data-bs-toggle="modal"
                      data-bs-target="#as_addTechModal"
                      className="btn btn-sm btn-outline-primary br-100 fs-4 d-none d-sm-block"
                    >
                      <i className="bi bi-plus-lg me-1" />
                      Add technician
                    </a>
                    <a
                      data-bs-toggle="modal"
                      data-bs-target="#as_addTechModal"
                      className="btn btn-primary btn-icon btn-sm d-sm-none rounded-pill d-flex"
                    >
                      <i className="bi bi-plus-lg" />
                    </a>
                  </div>
                </div>
                {/* Header */}
                <div className="card-body table-responsive">
                  <table className="table table-borderless table-nowrap table-align-middle cards-table">
                    <thead>
                      <tr>
                        <th>Name</th>
                        <th>Phone</th>
                        <th>Actions</th>
                      </tr>
                    </thead>
                    <tbody>
                      {settings?.techniciansList?.map((technician) => (
                        <tr key={technician._id}>
                          <td>
                            <div className="d-flex flex-column">
                              <p className="fs-4 mb-0 text-dark">
                                {technician.technicianName}
                              </p>
                            </div>
                          </td>
                          <td>
                            <div className="d-flex flex-column">
                              <a
                                href={`tel:${technician.technicianPhone}`}
                                className="fs-4 mb-0 text-dark text-uppercase"
                              >
                                {technician.technicianPhone}
                              </a>
                            </div>
                          </td>
                          <td>
                            <a
                              href="#"
                              data-bs-toggle="modal"
                              data-bs-target="#as_editTechModal"
                              className="fs-6 text-uppercase me-2 text-gray-700"
                            >
                              Edit
                            </a>
                            <a
                              href="#"
                              className="fs-6 text-uppercase text-dark"
                              data-bs-toggle="modal"
                              data-bs-target="#as_deleteTechModal"
                            >
                              <i className="bi bi-x-circle-fill" />
                            </a>
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
                {/* End Header */}
              </div>
            </section>
          </div>
        </div>
        {/* End Row */}
      </div>

      <LoadingScreen show={countiesLoading || settingsLoading} />

      {/* Modals */}
      <AddCountyModal />
      <AddOrganizationModal />
      {/* TODO: Add one here for Edit organization */}
      {/* TODO: Add one here for delete organization */}
      <AddTechnicianModal />
      {/* TODO: Add one here for Edit technician */}
      {/* TODO: Add one here for delete technician */}
    </DashboardLayout>
  );
}
