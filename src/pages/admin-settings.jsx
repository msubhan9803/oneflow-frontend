import AddCountyModal from "@/components/admin-settings/AddCountyModal";
import AddOrganizationModal from "@/components/admin-settings/AddOrganizationModal";
import AddTechnicianModal from "@/components/admin-settings/AddTechnicianModal";
import DashboardLayout from "@/components/layout/dashboard";

export default function AdminSettings() {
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
                          <button
                            className="nav-link active text-start mb-2"
                            id="orange-tab"
                            data-bs-toggle="pill"
                            data-bs-target="#orange"
                            type="button"
                            role="tab"
                            aria-controls="orange"
                            aria-selected="true"
                          >
                            Orange
                          </button>
                          <button
                            className="nav-link text-start mb-2"
                            id="los-angeles-tab"
                            data-bs-toggle="pill"
                            data-bs-target="#los-angeles"
                            type="button"
                            role="tab"
                            aria-controls="los-angeles"
                            aria-selected="false"
                          >
                            Los Angeles
                          </button>
                        </div>
                      </div>
                      <div className="col-sm-9 col-12">
                        <div className="tab-content" id="v-pills-tabContent">
                          <div
                            className="tab-pane fade show active"
                            id="orange"
                            role="tabpanel"
                            aria-labelledby="orange-tab"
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
                                        <tr>
                                          <th scope="row">1</th>
                                          <td>
                                            <div>
                                              <input
                                                defaultValue={99}
                                                type="number"
                                                name="1 bf-orc-com"
                                                className="form-control"
                                                id="1bf-orc-com"
                                                placeholder="Set price"
                                                style={{ width: 80 }}
                                              />
                                            </div>
                                          </td>
                                        </tr>
                                        <tr>
                                          <th scope="row">2</th>
                                          <td>
                                            <div>
                                              <input
                                                defaultValue={89}
                                                type="number"
                                                name="2 bf-orc-com"
                                                className="form-control"
                                                id="2bf-orc-com"
                                                placeholder="Set price"
                                                style={{ width: 80 }}
                                              />
                                            </div>
                                          </td>
                                        </tr>
                                        <tr>
                                          <th scope="row">3</th>
                                          <td>
                                            <div>
                                              <input
                                                defaultValue={84}
                                                type="number"
                                                name="3 bf-orc-com"
                                                className="form-control"
                                                id="3bf-orc-com"
                                                placeholder="Set price"
                                                style={{ width: 80 }}
                                              />
                                            </div>
                                          </td>
                                        </tr>
                                        <tr>
                                          <th scope="row">4</th>
                                          <td>
                                            <div>
                                              <input
                                                defaultValue={79}
                                                type="number"
                                                name="4 bf-orc-com"
                                                className="form-control"
                                                id="4bf-orc-com"
                                                placeholder="Set price"
                                                style={{ width: 80 }}
                                              />
                                            </div>
                                          </td>
                                        </tr>
                                        <tr>
                                          <th scope="row">5</th>
                                          <td>
                                            <div>
                                              <input
                                                defaultValue={74}
                                                type="number"
                                                name="5 bf-orc-com"
                                                className="form-control"
                                                id="5bf-orc-com"
                                                placeholder="Set price"
                                                style={{ width: 80 }}
                                              />
                                            </div>
                                          </td>
                                        </tr>
                                        <tr>
                                          <th scope="row">6</th>
                                          <td>
                                            <div>
                                              <input
                                                defaultValue={69}
                                                type="number"
                                                name="6 bf-orc-com"
                                                className="form-control"
                                                id="6bf-orc-com"
                                                placeholder="Set price"
                                                style={{ width: 80 }}
                                              />
                                            </div>
                                          </td>
                                        </tr>
                                        <tr>
                                          <th scope="row">7</th>
                                          <td>
                                            <div>
                                              <input
                                                defaultValue={64}
                                                type="number"
                                                name="7 bf-orc-com"
                                                className="form-control"
                                                id="7bf-orc-com"
                                                placeholder="Set price"
                                                style={{ width: 80 }}
                                              />
                                            </div>
                                          </td>
                                        </tr>
                                        <tr>
                                          <th scope="row">8</th>
                                          <td>
                                            <div>
                                              <input
                                                defaultValue={59}
                                                type="number"
                                                name="8 bf-orc-com"
                                                className="form-control"
                                                id="8bf-orc-com"
                                                placeholder="Set price"
                                                style={{ width: 80 }}
                                              />
                                            </div>
                                          </td>
                                        </tr>
                                        <tr>
                                          <th scope="row">9+</th>
                                          <td>
                                            <div>
                                              <input
                                                defaultValue={54}
                                                type="number"
                                                name="9 bf-orc-com"
                                                className="form-control"
                                                id="9bf-orc-com"
                                                placeholder="Set price"
                                                style={{ width: 80 }}
                                              />
                                            </div>
                                          </td>
                                        </tr>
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
                                        <tr>
                                          <th scope="row">1</th>
                                          <td>
                                            <div>
                                              <input
                                                defaultValue={89}
                                                type="number"
                                                name="1 bf-orc-res"
                                                className="form-control"
                                                id="1bf-orc-res"
                                                placeholder="Set price"
                                                style={{ width: 80 }}
                                              />
                                            </div>
                                          </td>
                                        </tr>
                                        <tr>
                                          <th scope="row">2</th>
                                          <td>
                                            <div>
                                              <input
                                                defaultValue={84}
                                                type="number"
                                                name="2 bf-orc-res"
                                                className="form-control "
                                                id="2bf-orc-res"
                                                placeholder="Set price"
                                                style={{ width: 80 }}
                                              />
                                            </div>
                                          </td>
                                        </tr>
                                        <tr>
                                          <th scope="row">3</th>
                                          <td>
                                            <div>
                                              <input
                                                defaultValue={79}
                                                type="number"
                                                name="3 bf-orc-res"
                                                className="form-control "
                                                id="3bf-orc-res"
                                                placeholder="Set price"
                                                style={{ width: 80 }}
                                              />
                                            </div>
                                          </td>
                                        </tr>
                                        <tr>
                                          <th scope="row">4</th>
                                          <td>
                                            <div>
                                              <input
                                                defaultValue={74}
                                                type="number"
                                                name="4 bf-orc-res"
                                                className="form-control "
                                                id="4bf-orc-res"
                                                placeholder="Set price"
                                                style={{ width: 80 }}
                                              />
                                            </div>
                                          </td>
                                        </tr>
                                        <tr>
                                          <th scope="row">5</th>
                                          <td>
                                            <div>
                                              <input
                                                defaultValue={69}
                                                type="number"
                                                name="5 bf-orc-res"
                                                className="form-control "
                                                id="5bf-orc-res"
                                                placeholder="Set price"
                                                style={{ width: 80 }}
                                              />
                                            </div>
                                          </td>
                                        </tr>
                                        <tr>
                                          <th scope="row">6+</th>
                                          <td>
                                            <div>
                                              <input
                                                defaultValue={64}
                                                type="number"
                                                name="6 bf-orc-res"
                                                className="form-control "
                                                id="6bf-orc-res"
                                                placeholder="Set price"
                                                style={{ width: 80 }}
                                              />
                                            </div>
                                          </td>
                                        </tr>
                                      </tbody>
                                    </table>
                                  </form>
                                </div>
                              </div>
                            </div>
                          </div>
                          <div
                            className="tab-pane fade"
                            id="los-angeles"
                            role="tabpanel"
                            aria-labelledby="los-angeles-tab"
                          >
                            <div className="card shadow-none p-4 bg-light w-100">
                              <div className="row">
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
                                        <tr>
                                          <th scope="row">1</th>
                                          <td>
                                            <div>
                                              <input
                                                defaultValue={129}
                                                type="number"
                                                name="1 bf-otc-com"
                                                className="form-control"
                                                id="1bf-otc-com"
                                                placeholder="Set price"
                                                style={{ width: 80 }}
                                              />
                                            </div>
                                          </td>
                                        </tr>
                                        <tr>
                                          <th scope="row">2</th>
                                          <td>
                                            <div>
                                              <input
                                                defaultValue={119}
                                                type="number"
                                                name="2 bf-otc-com"
                                                className="form-control"
                                                id="2bf-otc-com"
                                                placeholder="Set price"
                                                style={{ width: 80 }}
                                              />
                                            </div>
                                          </td>
                                        </tr>
                                        <tr>
                                          <th scope="row">3</th>
                                          <td>
                                            <div>
                                              <input
                                                defaultValue={109}
                                                type="number"
                                                name="3 bf-otc-com"
                                                className="form-control"
                                                id="3bf-otc-com"
                                                placeholder="Set price"
                                                style={{ width: 80 }}
                                              />
                                            </div>
                                          </td>
                                        </tr>
                                        <tr>
                                          <th scope="row">4</th>
                                          <td>
                                            <div>
                                              <input
                                                defaultValue={99}
                                                type="number"
                                                name="4 bf-otc-com"
                                                className="form-control"
                                                id="4bf-otc-com"
                                                placeholder="Set price"
                                                style={{ width: 80 }}
                                              />
                                            </div>
                                          </td>
                                        </tr>
                                        <tr>
                                          <th scope="row">5</th>
                                          <td>
                                            <div>
                                              <input
                                                defaultValue={94}
                                                type="number"
                                                name="5 bf-otc-com"
                                                className="form-control"
                                                id="5bf-otc-com"
                                                placeholder="Set price"
                                                style={{ width: 80 }}
                                              />
                                            </div>
                                          </td>
                                        </tr>
                                        <tr>
                                          <th scope="row">6</th>
                                          <td>
                                            <div>
                                              <input
                                                defaultValue={89}
                                                type="number"
                                                name="6 bf-otc-com"
                                                className="form-control"
                                                id="6bf-otc-com"
                                                placeholder="Set price"
                                                style={{ width: 80 }}
                                              />
                                            </div>
                                          </td>
                                        </tr>
                                        <tr>
                                          <th scope="row">7</th>
                                          <td>
                                            <div>
                                              <input
                                                defaultValue={84}
                                                type="number"
                                                name="7 bf-otc-com"
                                                className="form-control"
                                                id="7bf-otc-com"
                                                placeholder="Set price"
                                                style={{ width: 80 }}
                                              />
                                            </div>
                                          </td>
                                        </tr>
                                        <tr>
                                          <th scope="row">8</th>
                                          <td>
                                            <div>
                                              <input
                                                defaultValue={79}
                                                type="number"
                                                name="8 bf-otc-com"
                                                className="form-control"
                                                id="8bf-orc-com"
                                                placeholder="Set price"
                                                style={{ width: 80 }}
                                              />
                                            </div>
                                          </td>
                                        </tr>
                                        <tr>
                                          <th scope="row">9</th>
                                          <td>
                                            <div>
                                              <input
                                                defaultValue={74}
                                                type="number"
                                                name="9 bf-otc-com"
                                                className="form-control"
                                                id="9bf-otc-com"
                                                placeholder="Set price"
                                                style={{ width: 80 }}
                                              />
                                            </div>
                                          </td>
                                        </tr>
                                        <tr>
                                          <th scope="row">10+</th>
                                          <td>
                                            <div>
                                              <input
                                                defaultValue={69}
                                                type="number"
                                                name="10 bf-otc-com"
                                                className="form-control"
                                                id="10bf-otc-com"
                                                placeholder="Set price"
                                                style={{ width: 80 }}
                                              />
                                            </div>
                                          </td>
                                        </tr>
                                      </tbody>
                                    </table>
                                  </form>
                                </div>
                                <div className="col-sm-6 col-12">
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
                                        <tr>
                                          <th scope="row">1</th>
                                          <td>
                                            <div>
                                              <input
                                                defaultValue={109}
                                                type="number"
                                                name="1 bf-otc-res"
                                                className="form-control"
                                                id="1bf-otc-res"
                                                placeholder="Set price"
                                                style={{ width: 80 }}
                                              />
                                            </div>
                                          </td>
                                        </tr>
                                        <tr>
                                          <th scope="row">2</th>
                                          <td>
                                            <div>
                                              <input
                                                defaultValue={99}
                                                type="number"
                                                name="2 bf-otc-res"
                                                className="form-control"
                                                id="2bf-otc-res"
                                                placeholder="Set price"
                                                style={{ width: 80 }}
                                              />
                                            </div>
                                          </td>
                                        </tr>
                                        <tr>
                                          <th scope="row">3</th>
                                          <td>
                                            <div>
                                              <input
                                                defaultValue={94}
                                                type="number"
                                                name="3 bf-otc-res"
                                                className="form-control"
                                                id="3bf-otc-res"
                                                placeholder="Set price"
                                                style={{ width: 80 }}
                                              />
                                            </div>
                                          </td>
                                        </tr>
                                        <tr>
                                          <th scope="row">4</th>
                                          <td>
                                            <div>
                                              <input
                                                defaultValue={89}
                                                type="number"
                                                name="4 bf-otc-res"
                                                className="form-control"
                                                id="4bf-otc-res"
                                                placeholder="Set price"
                                                style={{ width: 80 }}
                                              />
                                            </div>
                                          </td>
                                        </tr>
                                        <tr>
                                          <th scope="row">5</th>
                                          <td>
                                            <div>
                                              <input
                                                defaultValue={84}
                                                type="number"
                                                name="5 bf-otc-res"
                                                className="form-control"
                                                id="5bf-otc-res"
                                                placeholder="Set price"
                                                style={{ width: 80 }}
                                              />
                                            </div>
                                          </td>
                                        </tr>
                                        <tr>
                                          <th scope="row">6+</th>
                                          <td>
                                            <div>
                                              <input
                                                defaultValue={79}
                                                type="number"
                                                name="6 bf-otc-res"
                                                className="form-control"
                                                id="6bf-otc-res"
                                                placeholder="Set price"
                                                style={{ width: 80 }}
                                              />
                                            </div>
                                          </td>
                                        </tr>
                                      </tbody>
                                    </table>
                                  </form>
                                </div>
                              </div>
                            </div>
                          </div>
                          <div
                            className="tab-pane fade"
                            id="v-pills-messages"
                            role="tabpanel"
                            aria-labelledby="v-pills-messages-tab"
                          >
                            ...
                          </div>
                          <div
                            className="tab-pane fade"
                            id="v-pills-settings"
                            role="tabpanel"
                            aria-labelledby="v-pills-settings-tab"
                          >
                            ...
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
                          defaultValue={90}
                          type="text"
                          name="Rush fee"
                          className="form-control"
                          id="as_rushFee"
                          placeholder="Rush/Emergency fee"
                        />
                        <label htmlFor="as_rushFee">Rush/Emergency fee</label>
                        <span className="invalid-feedback">Field required</span>
                      </div>
                    </div>
                    <div className="col-sm-4 col-12">
                      {/* TAX FEE */}
                      <div className="form-floating mb-4">
                        <input
                          defaultValue="3.5"
                          type="text"
                          name="Taxes"
                          className="form-control"
                          id="as_taxFee"
                          placeholder="Rush/Emergency fee"
                        />
                        <label htmlFor="as_taxFee">Tax (%)</label>
                        <span className="invalid-feedback">Field required</span>
                      </div>
                    </div>
                    <div className="col-sm-4 col-12">
                      {/* SERVICE FEE */}
                      <div className="form-floating mb-4">
                        <input
                          defaultValue={5}
                          type="text"
                          name="Service fee"
                          className="form-control"
                          id="as_serviceFee"
                          placeholder="Service fee"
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
                      <tr>
                        <td>
                          <div className="d-flex flex-column">
                            <p className="fs-4 mb-0 text-dark">
                              Mesa Water District
                            </p>
                            <p className="table-text text-secondary fs-5">
                              <span>
                                1965 Placentia Ave. Costa Mesa, CA 92678
                              </span>
                            </p>
                          </div>
                        </td>
                        <td>
                          <div className="d-flex flex-column">
                            <a
                              href="#"
                              className="fs-4 mb-0 text-dark text-uppercase"
                            >
                              (423) 167-6512
                            </a>
                            <p className="table-text text-secondary fs-5">
                              <span>gvertani@mesawater.org</span>
                            </p>
                          </div>
                        </td>
                        <td>
                          <a
                            href="#"
                            data-bs-toggle="modal"
                            data-bs-target="#as_editOrgModal"
                            className="fs-6 text-uppercase me-1 text-gray-700"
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
                    </tbody>
                  </table>
                </div>
                {/* End Header */}
              </div>
            </div>
            {/*  3 TECHNICIANS */}
            <div className="col-12 mb-5">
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
                      <tr>
                        <td>
                          <div className="d-flex flex-column">
                            <p className="fs-4 mb-0 text-dark">Luze Garcia</p>
                          </div>
                        </td>
                        <td>
                          <div className="d-flex flex-column">
                            <a
                              href="#"
                              className="fs-4 mb-0 text-dark text-uppercase"
                            >
                              (423) 167-6512
                            </a>
                          </div>
                        </td>
                        <td>
                          <a
                            href="#"
                            data-bs-toggle="modal"
                            data-bs-target="#as_editTechModal"
                            className="fs-6 text-uppercase me-1 text-gray-700"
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
                    </tbody>
                  </table>
                </div>
                {/* End Header */}
              </div>
            </div>
          </div>
        </div>
        {/* End Row */}
      </div>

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
