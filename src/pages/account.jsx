import DashboardLayout from "@/components/layout/dashboard";
import { PLANS_FEATURES, ROUTES } from "@/lib/constants";
import useAuth from "@/lib/hooks/useAuth";
import useStats from "@/lib/settings/useStats";
import useSubscriptions from "@/lib/subscription/useSubscriptions";
import { camelCaseToRegularCase, capitalize } from "@/lib/utils";
import clsx from "clsx";
import Link from "next/link";

export default function AccountSettings() {
  const { data: subscriptions } = useSubscriptions();
  const { data: stats } = useStats();

  const { role, user } = useAuth();

  return (
    <DashboardLayout title="My Account - One Flow">
      <div className="content container mb-8">
        <div className="row justify-content-center pt-3 d-nones">
          <div className="col-12 col-sm-12 col-lg-12">
            {/* HEADER */}
            <div className="d-flex mb-5 align-items-center justify-content-between">
              <div>
                <h1 className="display-3 me-2 fw-normal">My account</h1>
              </div>
              <span className="badge bg-soft-secondary rounded-pill status-badge">
                {role === "admin"
                  ? "Admin"
                  : camelCaseToRegularCase(user?.accountType)}
              </span>
            </div>
            {role === "admin" && stats && (
              <div className="row mb-5">
                <div className="col-sm-4 col-6 mb-lg-0 mb-4">
                  <div className="d-flex align-items-center">
                    <i className="bi bi-people me-3 text-primary display-3" />
                    <div>
                      <p className="text-intro text-uppercase text-dark mb-0">
                        Total Customers
                      </p>
                      <p className="mb-0 display-4 fw-normal text-dark">
                        {stats?.totalCustomersCount}
                      </p>
                    </div>
                  </div>
                </div>
                <div className="col-sm-4 col-6 mb-lg-0 mb-4">
                  <div className="d-flex align-items-center">
                    <i className="bi bi-coin me-3 text-primary display-3" />
                    <div>
                      <p className="text-intro text-uppercase text-dark mb-0">
                        Total Revenue
                      </p>
                      <p className="mb-0 display-4 fw-normal text-dark">
                        ${stats?.totalRevenue.toLocaleString()}
                      </p>
                    </div>
                  </div>
                </div>
                <div className="col-sm-4 col-6">
                  <div className="d-flex align-items-center">
                    <i className="bi bi-check2-square me-2 text-primary display-3" />
                    <div>
                      <p className="text-intro text-uppercase text-dark mb-0">
                        Total Tests Issued
                      </p>
                      <p className="mb-0 fs-1 text-dark">{stats?.totalTests}</p>
                    </div>
                  </div>
                </div>
              </div>
            )}
            {/*  1 CONTACT DETAILS C0MMERCIAL */}
            <div className="col-12 mb-5">
              <div className="card of-br">
                <div className="card-header">
                  <div className="d-flex align-items-center justify-content-between">
                    <div className="d-flex align-items-center">
                      <span className="rd-number me-3 bg-soft-primary p-0">
                        1
                      </span>
                      <span className="fs-2 text-dark">
                        Contact information
                      </span>
                    </div>
                    <div className="d-flex align-items-center">
                      <a
                        href="https://oneflow.thoughtfulx.com/of-schedule-test.html"
                        className="btn btn-sm btn-soft-primary br-100 fs-4 d-none d-sm-block"
                      >
                        <i className="bi bi-check-lg me-1" /> Save
                      </a>
                      <a
                        href="https://oneflow.thoughtfulx.com/of-schedule-test.html"
                        className="btn btn-primary btn-icon btn-sm d-sm-none rounded-pill d-flex me-2"
                      >
                        <i className="bi bi-check-lg" />
                      </a>
                    </div>
                  </div>
                </div>
                {/* Header */}
                <div className="card-body">
                  {/* CONTACT DETAILS */}
                  <div className="row mb-2">
                    {/* FIRST NAME */}
                    <div className="col-sm-6 col-12 mb-4">
                      <div className="form-floating">
                        <input
                          defaultValue="Charlie"
                          type="text"
                          name="First name"
                          className="form-control"
                          id="ma_firstName"
                          placeholder="First name"
                        />
                        <label htmlFor="ma_firstName">First name</label>
                      </div>
                    </div>
                    {/* LAST NAME */}
                    <div className="col-sm-6 col-12 mb-4">
                      <div className="form-floating">
                        <input
                          defaultValue="Harell"
                          type="text"
                          name="Last name"
                          className="form-control"
                          id="ma_lastName"
                          placeholder="Last name"
                        />
                        <label htmlFor="ma_lastName">Last name</label>
                      </div>
                    </div>
                    <div className="col-sm-6 col-12 mb-4">
                      <div className="form-floating">
                        <input
                          defaultValue="charlieh@gmail.com"
                          type="text"
                          name="Email address"
                          className="form-control"
                          id="ma_email"
                          placeholder="Email address"
                        />
                        <label htmlFor="ma_email">Email address</label>
                      </div>
                    </div>
                    <div className="col-sm-6 col-12 mb-4">
                      <div className="form-floating">
                        <input
                          defaultValue="(346) 456-1231"
                          type="text"
                          name="Phone"
                          className="form-control ma-phone-js"
                          id="ma_phoneNo"
                          placeholder="Phone"
                          data-hs-mask-options='{
                    "mask": "(000) 000-0000"
                  }'
                        />
                        <label htmlFor="ma_phoneNo">Phone</label>
                      </div>
                    </div>
                    <div className="col-sm-6 col-12 mb-4">
                      <div className="form-floating">
                        <input
                          defaultValue="Acme Inc"
                          type="text"
                          name="Company"
                          className="form-control"
                          id="ma_company"
                          placeholder="Company"
                        />
                        <label htmlFor="ma_company">Company</label>
                      </div>
                    </div>
                  </div>
                </div>
                {/* End Header */}
              </div>
            </div>
            {/*  2 CHANGE PASSWORD */}
            <div className="col-12 mb-5">
              <div className="card of-br">
                <div className="card-header">
                  <div className="d-flex align-items-center justify-content-between">
                    <div className="d-flex align-items-center">
                      <span className="rd-number me-3 bg-soft-primary p-0">
                        2
                      </span>
                      <span className="fs-2 text-dark">Change password</span>
                    </div>
                    <div className="d-flex align-items-center">
                      <a
                        href="https://oneflow.thoughtfulx.com/of-schedule-test.html"
                        className="btn btn-sm btn-soft-primary br-100 fs-4 d-none d-sm-block"
                      >
                        <i className="bi bi-check-lg me-1" /> Update password
                      </a>
                      <a
                        href="https://oneflow.thoughtfulx.com/of-schedule-test.html"
                        className="btn btn-primary btn-icon btn-sm d-sm-none rounded-pill d-flex me-2"
                      >
                        <i className="bi bi-check-lg" />
                      </a>
                    </div>
                  </div>
                </div>
                {/* Header */}
                <div className="card-body">
                  {/* CONTACT DETAILS */}
                  <div className="row mb-2">
                    {/* Current Password */}
                    <div className="col-sm-6 col-12 mb-4">
                      <div
                        className="input-group input-group-merge mb-3"
                        data-hs-validation-validate-class
                      >
                        <div className="form-floating">
                          <input
                            type="password"
                            placeholder="Password"
                            className="acc-toggle-password form-control form-control-lg"
                            name="Confirm password"
                            id="ma_currentPassword"
                            aria-label="8+ characters required"
                            required
                            minLength={8}
                            data-hs-toggle-password-options='{
                             "target": [".ma-current-password-target"],
                             "defaultClass": "bi-eye-slash",
                             "showClass": "bi-eye",
                             "classChangeTarget": ".ma-current-password-show-icon"
                           }'
                          />
                          <label htmlFor="ma_currentPassword">
                            Current password
                          </label>
                          <a
                            className="ma-current-password-target input-group-append input-group-text"
                            href="javascript:;"
                          >
                            <i className="ma-current-password-show-icon bi-eye-slash" />
                          </a>
                        </div>
                      </div>
                      <div
                        className="input-group input-group-merge mb-3"
                        data-hs-validation-validate-class
                      >
                        <div className="form-floating">
                          <input
                            type="password"
                            placeholder="Password"
                            className="acc-toggle-password form-control form-control-lg"
                            name="password"
                            id="ma_newPassword"
                            aria-label="8+ characters required"
                            required
                            minLength={8}
                            data-hs-toggle-password-options='{
                             "target": [".ma-password-target"],
                             "defaultClass": "bi-eye-slash",
                             "showClass": "bi-eye",
                             "classChangeTarget": ".ma-password-show-icon"
                           }'
                          />
                          <label htmlFor="ma_newPassword">New password</label>
                          <a
                            className="ma-password-target input-group-append input-group-text"
                            href="javascript:;"
                          >
                            <i className="ma-password-show-icon bi-eye-slash" />
                          </a>
                        </div>
                      </div>
                      <div
                        className="input-group input-group-merge"
                        data-hs-validation-validate-class
                      >
                        <div className="form-floating">
                          <input
                            type="password"
                            placeholder="Password"
                            className="acc-toggle-password form-control form-control-lg"
                            name="Confirm password"
                            id="ma_confirmPassword"
                            aria-label="8+ characters required"
                            required
                            minLength={8}
                            data-hs-toggle-password-options='{
                             "target": [".ma-confirm-password-target"],
                             "defaultClass": "bi-eye-slash",
                             "showClass": "bi-eye",
                             "classChangeTarget": ".ma-confirm-password-show-icon"
                           }'
                          />
                          <label htmlFor="ma_confirmPassword">
                            Confirm password
                          </label>
                          <a
                            className="ma-confirm-password-target input-group-append input-group-text"
                            href="javascript:;"
                          >
                            <i className="ma-confirm-password-show-icon bi-eye-slash" />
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
            </div>
            {/*  3 BILLING & MANAGE PLAN */}

            <div className="col-12 mb-5">
              <div className="card of-br">
                <div className="card-header">
                  <div className="d-flex align-items-center justify-content-between">
                    <div className="d-flex align-items-center">
                      <span className="rd-number me-3 bg-soft-primary p-0">
                        3
                      </span>
                      <span className="fs-2 text-dark">Manage plan</span>
                    </div>
                  </div>
                </div>
                <div className="card-body">
                  {subscriptions?.map((subscription, index, { length }) => (
                    <>
                      {user?.currentSubscriptionPlan?.id ===
                        subscription.id && (
                        <p className="text-dark fs-3">Current plan</p>
                      )}
                      <div
                        className={clsx(
                          "card shadow-none bg-light border p-3",
                          index < length - 1 && "mb-4"
                        )}
                        key={subscription.id}
                      >
                        <div className="row mb-3">
                          <div className="col-sm-6">
                            <h4 className="fs-4 fw-normal">
                              {capitalize(
                                camelCaseToRegularCase(subscription.name)
                              )}
                            </h4>
                            <p className="fw-light">
                              <span className="display-4 fw-normal text-dark">
                                ${subscription.price}{" "}
                              </span>
                              per year
                            </p>
                          </div>
                          <div className="col-sm-6">
                            <p className="fw-normal text-dark fs-5">
                              Included in plan
                            </p>
                            {PLANS_FEATURES[subscription.name].map(
                              (feature) => (
                                <div className="d-flex mb-2" key={feature}>
                                  <i className="bi bi-check-circle me-2 text-primary" />
                                  <span className="fw-light">{feature}</span>
                                </div>
                              )
                            )}
                          </div>
                        </div>
                        <div className="d-flex mb-2 pt-4 border-top">
                          <Link
                            href={ROUTES.upgrade_plan}
                            className="btn btn-sm btn-dark me-3"
                          >
                            Change plan
                          </Link>
                        </div>
                      </div>
                    </>
                  ))}
                </div>
                <div className="card-body">
                  <p className="text-dark fs-3">Billing</p>
                  <p className="fw-light">
                    Manage your billing email address, payment method and view
                    invoices.
                  </p>
                  <div className="d-flex mb-2 pt-4 border-top">
                    <a href="#" className="btn btn-sm btn-dark me-3">
                      Manage Billing
                    </a>
                  </div>
                </div>
                {/* End Header */}
              </div>
            </div>
          </div>
        </div>
        {/* End Row */}
      </div>
    </DashboardLayout>
  );
}
