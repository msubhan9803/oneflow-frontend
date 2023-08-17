import { ROUTES } from "@/lib/constants";
import useAuth from "@/lib/hooks/useAuth";
import Link from "next/link";

export default function Header() {
  const { signout } = useAuth();

  return (
    <header
      id="header"
      className="navbar navbar-expand-lg navbar-fixed navbar-height navbar-container navbar-bordered bg-light"
    >
      <div className="navbar-nav-wrap">
        {/* Logo */}
        <Link className="navbar-brand" href={ROUTES.home} aria-label="Front">
          <img
            className="navbar-brand-logo"
            src="/assets/img/main/of_logo.svg"
            alt="One Flow Logo"
            style={{ width: "12rem" }}
          />
        </Link>
        {/* End Logo */}
        <div className="navbar-nav-wrap-content-start">
          {/* Navbar Vertical Toggle */}
          <button
            type="button"
            className="js-navbar-vertical-aside-toggle-invoker navbar-aside-toggler"
          >
            <i
              className="bi-arrow-bar-left navbar-toggler-short-align"
              data-bs-template='<div class="tooltip d-none d-md-block" role="tooltip"><div class="arrow"></div><div class="tooltip-inner"></div></div>'
              data-bs-toggle="tooltip"
              data-bs-placement="right"
              title="Collapse"
            />
            <i
              className="bi-arrow-bar-right navbar-toggler-full-align"
              data-bs-template='<div class="tooltip d-none d-md-block" role="tooltip"><div class="arrow"></div><div class="tooltip-inner"></div></div>'
              data-bs-toggle="tooltip"
              data-bs-placement="right"
              title="Expand"
            />
          </button>
          {/* End Navbar Vertical Toggle */}
          {/* Search Form */}
          {/* End Search Form */}
        </div>
        <div className="navbar-nav-wrap-content-end">
          {/* Navbar */}
          <ul className="navbar-nav">
            <li className="nav-item">
              {/* Notification */}
              <div className="dropdown">
                <button
                  type="button"
                  className="btn btn-ghost-secondary btn-icon rounded-circle"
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
                  style={{ width: "25rem" }}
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
                          <div className="row">
                            <div className="col ms-n2">
                              <h5 className="mb-1 fw-normal">Reminder</h5>
                              <p className="text-body fw-light">
                                {
                                  "Test 'Tasty Donuts' backflows by Aug 23, 2024"
                                }
                              </p>
                            </div>
                            {/* End Col */}
                            <small className="col-auto text-muted">2hr</small>
                            {/* End Col */}
                          </div>
                          {/* End Row */}
                          <a className="stretched-link" href="#" />
                        </li>
                        {/* End Item */}
                        {/* Item */}
                        <li className="list-group-item">
                          <div className="row">
                            <div className="col ms-n2">
                              <h5 className="mb-1 fw-normal">Payment</h5>
                              <p className="text-body fw-light">
                                Your payment is due in 5 days
                              </p>
                            </div>
                            {/* End Col */}
                            <small className="col-auto text-muted">2hr</small>
                            {/* End Col */}
                          </div>
                          {/* End Row */}
                          <a className="stretched-link" href="#" />
                        </li>
                        {/* End Item */}
                      </ul>
                    </div>
                    {/* End Body */}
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
                  href="javascript:;"
                  id="accountNavbarDropdown"
                  data-bs-toggle="dropdown"
                  aria-expanded="false"
                  data-bs-auto-close="outside"
                  data-bs-dropdown-animation
                >
                  <div className="avatar avatar-sm avatar-circle">
                    <img
                      className="avatar-img"
                      src="/assets/img/160x160/img6.jpg"
                      alt="Image Description"
                    />
                    <span className="avatar-status avatar-sm-status avatar-status-success" />
                  </div>
                </a>
                <div
                  className="dropdown-menu dropdown-menu-end navbar-dropdown-menu navbar-dropdown-menu-borderless navbar-dropdown-account"
                  aria-labelledby="accountNavbarDropdown"
                  style={{ width: "16rem" }}
                >
                  <div className="dropdown-item-text">
                    <div className="d-flex align-items-center">
                      <div className="avatar avatar-sm avatar-circle">
                        <img
                          className="avatar-img"
                          src="/assets/img/160x160/img6.jpg"
                          alt="Image Description"
                        />
                      </div>
                      <div className="flex-grow-1 ms-3">
                        <h5 className="mb-0">Charlie Harrell</h5>
                        <p className="card-text text-body">PRO</p>
                      </div>
                    </div>
                  </div>
                  <div className="dropdown-divider" />
                  <a className="dropdown-item" href="#">
                    My account
                  </a>
                  <div className="dropdown-divider" />
                  <button className="dropdown-item" onClick={signout}>
                    Sign out
                  </button>
                </div>
              </div>
              {/* End Account */}
            </li>
          </ul>
          {/* End Navbar */}
        </div>
      </div>
    </header>
  );
}
