import { ROUTES } from "@/lib/constants";
import useAuth from "@/lib/hooks/useAuth";
import { camelCaseToRegularCase } from "@/lib/utils";
import Link from "next/link";

export default function Header({ setIsOpen, isOpen, isMobile }) {
  const { signout, user } = useAuth();

  return (
    <header
      id="header"
      className="navbar navbar-expand-lg navbar-fixed navbar-height navbar-container navbar-bordered bg-light"
    >
      <div className="navbar-nav-wrap">
        {/* Logo */}
        <Link className="navbar-brand" href={ROUTES.home} aria-label="Front">
          <img
            className="navbar-brand-logos"
            src="/assets/img/main/of_logo.svg"
            alt="One Flow Logo"
            style={{ width: "9rem" }}
          />
        </Link>
        {/* End Logo */}

        <div className="navbar-nav-wrap-content-end">
          {/* Navbar */}
          <ul className="navbar-nav">
            <li className="nav-item">
              {/* Notification */}
              <div className="dropdown d-none d-sm-block">
                <button
                  type="button"
                  className="btn btn-ghost-secondary btn-icon btn-sm rounded-circle"
                  id="navbarNotificationsDropdown"
                  data-bs-toggle="dropdown"
                  aria-expanded="false"
                  data-bs-auto-close="outside"
                  data-bs-dropdown-animation
                >
                  <i className="bi-bell" />
                  <span className="btn-status btn-sm-status btn-status-danger" />
                </button>
                <div
                  className="dropdown-menu dropdown-menu-end dropdown-card navbar-dropdown-menu navbar-dropdown-menu-borderless"
                  aria-labelledby="navbarNotificationsDropdown"
                  style={{ width: "18rem" }}
                >
                  <div className="card">
                    {/* Header */}
                    <div className="card-header card-header-content-between">
                      <h4 className="card-title mb-0 fw-normal">
                        Notifications
                      </h4>
                    </div>
                    {/* End Header */}
                    {/* Body */}
                    <div>
                      {/* Tab Content */}
                      <ul className="list-group list-group-flush navbar-card-list-group">
                        {/* Item */}
                        <li className="list-group-item">
                          <a href="#">
                            <div className="row">
                              <div className="col ms-n2">
                                <h5 className="mb-1 fw-normal">Reminder</h5>
                                <p className="text-body fw-light mb-0">
                                  {
                                    "Test 'Tasty Donuts' backflows by Aug 23, 2024"
                                  }
                                </p>
                                <small className="col-auto text-muted">
                                  2hr
                                </small>
                              </div>
                            </div>
                          </a>
                        </li>
                        {/* End Item */}
                        {/* Item */}
                        <li className="list-group-item">
                          <a href="#">
                            <div className="row">
                              <div className="col ms-n2">
                                <h5 className="mb-1 fw-normal">Payment</h5>
                                <p className="text-body fw-light mb-0">
                                  Your payment is due in 5 days
                                </p>
                                <small className="col-auto text-muted">
                                  2hr
                                </small>
                              </div>
                            </div>
                          </a>
                        </li>
                        {/* End Item */}
                      </ul>
                    </div>
                    {/* End Body */}
                  </div>
                </div>
              </div>
              {/* Mobile Drawer */}
              <div className="d-block d-sm-none">
                <button
                  type="button"
                  className="btn btn-ghost-secondary btn-icon btn-sm rounded-circle"
                  data-bs-toggle="offcanvas"
                  data-bs-target="#notificationsDrawer"
                >
                  <i className="bi-bell" />
                  <span className="btn-status btn-sm-status btn-status-danger" />
                </button>
              </div>
              {/* OFFCANVAS: FILTER BAR */}
              <div
                className="offcanvas offcanvas-end d-block d-sm-none"
                datas-bs-backdrop="false"
                tabIndex={-1}
                id="notificationsDrawer"
                aria-labelledby="offcanvasRightLabel"
              >
                <div className="offcanvas-header">
                  <h1 id="offcanvasRightLabel" className="fw-normal">
                    Notifications
                  </h1>
                  <button
                    type="button"
                    className="btn-close"
                    data-bs-dismiss="offcanvas"
                    aria-label="Close"
                  />
                </div>
                <div className="offcanvas-bodys">
                  <div>
                    {/* Tab Content */}
                    <ul className="list-group list-group-flush navbar-card-list-group">
                      {/* Item */}
                      <li className="list-group-item">
                        <a href="#">
                          <div className="row">
                            <div className="col">
                              <h5 className="mb-1 fw-normal">Reminder</h5>
                              <p className="text-body fw-light mb-0">
                                {
                                  "Test 'Tasty Donuts' backflows by Aug 23, 2024"
                                }
                                showSidebar
                              </p>
                              <small className="col-auto text-muted">
                                2hr ago
                              </small>
                            </div>
                          </div>
                        </a>
                      </li>
                      {/* End Item */}
                      {/* Item */}
                      <li className="list-group-item">
                        <a href="#">
                          <div className="row">
                            <div className="col">
                              <h5 className="mb-1 fw-normal">Payment</h5>
                              <p className="text-body fw-light mb-0">
                                Your payment is due in 5 days
                              </p>
                              <small className="col-auto text-muted">
                                2hr ago
                              </small>
                            </div>
                          </div>
                        </a>
                      </li>
                      {/* End Item */}
                    </ul>
                  </div>
                </div>
              </div>
              {/* End Notification */}
            </li>
            <li className="nav-item">
              {/* Account */}
              <div className="dropdown">
                <a
                  className="navbar-dropdown-account-wrapper"
                  href="#"
                  id="accountNavbarDropdown"
                  data-bs-toggle="dropdown"
                  aria-expanded="false"
                  data-bs-auto-close="outside"
                  data-bs-dropdown-animation
                >
                  <span className="avatar avatar-sm avatar-soft-primary avatar-circle">
                    <span className="avatar-initials">
                      {user?.firstName?.[0]?.toUpperCase() || "C"}
                      {user?.lastName?.[0]?.toUpperCase() || "H"}
                    </span>
                  </span>
                </a>
                <div
                  className="dropdown-menu dropdown-menu-end navbar-dropdown-menu navbar-dropdown-menu-borderless navbar-dropdown-account"
                  aria-labelledby="accountNavbarDropdown"
                  style={{ width: "16rem" }}
                >
                  <div className="dropdown-item-text">
                    <div className="d-flex align-items-center">
                      <div className="flex-grow-1">
                        <h5 className="mb-0">
                          {user?.firstName} {user?.lastName}
                        </h5>
                        {user && (
                          <p className="card-text text-body text-uppercase">
                            {user.role === "admin"
                              ? "Admin"
                              : camelCaseToRegularCase(
                                  user?.currentSubscriptionPlan?.name
                                )}
                          </p>
                        )}
                      </div>
                    </div>
                  </div>
                  <div className="dropdown-divider" />
                  <Link className="dropdown-item" href={ROUTES.account}>
                    My account
                  </Link>
                  <div className="dropdown-divider" />
                  <button className="dropdown-item" onClick={signout}>
                    Sign out
                  </button>
                </div>
              </div>
              {/* End Account */}
            </li>
            <li className="nav-item">
              {/* <div class="navbar-nasv-wrap-content-start"> */}
              {/* Navbar Vertical Toggle */}
              <button
                type="button"
                style={{
                  width: "2.57125rem",
                  height: "2.57125rem",
                  fontSize: ".935rem",
                  color: "#666",
                  backgroundColor: "#fff",
                  border: ".0625rem solid rgba(238,238,238,.7)",
                  borderRadius: "50%",
                  transition: ".4s",
                  display: isMobile ? "flex" : "none",
                  alignItems: "center",
                  justifyContent: "center",
                }}
                onClick={() => setIsOpen((open) => !open)}
              >
                {isOpen ? (
                  <i
                    className="bi bi-x-lg navbar-toggler-short-align"
                    data-bs-template='<div class="tooltip d-none d-md-block" role="tooltip"><div class="arrow"></div><div class="tooltip-inner"></div></div>'
                    data-bs-toggle="tooltip"
                    data-bs-placement="right"
                    title="Collapse"
                  />
                ) : (
                  <i
                    className="bi bi-list navbar-toggler-full-align"
                    data-bs-template='<div class="tooltip d-none d-md-block" role="tooltip"><div class="arrow"></div><div class="tooltip-inner"></div></div>'
                    data-bs-toggle="tooltip"
                    data-bs-placement="right"
                    title="Expand"
                  />
                )}
              </button>
              {/* End Navbar Vertical Toggle */}
              {/* </div> */}
            </li>
          </ul>
          {/* End Navbar */}
        </div>
      </div>
    </header>
  );
}
