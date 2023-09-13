import clsx from "clsx";
import styles from "./index.module.scss";
import { IS_NET_TERMS_APPROVED_BY_ADMIN_TYPES, ROUTES } from "@/lib/constants";
import Link from "next/link";
import { useRouter } from "next/router";
import useAuth from "@/lib/hooks/useAuth";

export default function Sidebar({ disable, isOpen, isMobile, setIsOpen }) {
  const router = useRouter();

  const { user, role } = useAuth();

  const showExtraLinks = !disable;
  const showFooter = false;
  const isScheduleTestShown =
    !user?.isNetPaymentTermRequired ||
    user?.isNetTermsApprovedByAdmin ===
      IS_NET_TERMS_APPROVED_BY_ADMIN_TYPES.approved;

  return (
    <>
      <div
        style={{
          position: "fixed",
          inset: 0,
          backgroundColor: "rgba(0,0,0,0.5)",
          zIndex: isMobile ? 999 : 100,
          opacity: isOpen && isMobile ? 1 : 0,
          pointerEvents: isOpen && isMobile ? "auto" : "none",
          // transition: "opacity 0.3s ease-in-out",
        }}
        onClick={() => setIsOpen(false)}
      />
      <aside
        className={clsx(
          "js-navbar-vertical-aside navbar navbar-vertical-aside navbar-vertical navbar-vertical-fixed navbar-expand-xl navbar-bordered bg-light",
          styles.sidebar
        )}
        style={{
          marginLeft: isOpen ? 0 : "-16.25rem",
          // transition: "margin-left 0.3s ease-in-out",
          zIndex: isMobile ? 999 : 100,
        }}
      >
        <div className="navbar-vertical-container">
          <div className="navbar-vertical-footer-offset">
            <Link className="navbar-brand" href={ROUTES.home}>
              <img
                className="navbar-brand-logos"
                src="/assets/img/main/of_logo.svg"
                alt="One Flow Logo"
                style={{ width: "9rem" }}
              />
            </Link>
            {/* End Logo -*/}
            {/* Navbar Vertical Toggle */}
            {/* Content */}
            <div className="navbar-vertical-content">
              <div
                id="navbarVerticalMenu"
                className="nav nav-pills nav-vertical card-navbar-nav"
              >
                {isScheduleTestShown && (
                  <div className="nav-item my-5">
                    <Link
                      href={ROUTES.schedule_test}
                      className={clsx(
                        "btn btn-sm btn-primary of-br fs-4 w-100",
                        disable && "disabled"
                      )}
                    >
                      <i className="bi bi-check-circle-fill me-2" />
                      Schedule test
                    </Link>
                  </div>
                )}
                <div className="nav-item">
                  <a
                    className={clsx(
                      "nav-link align-items-center",
                      disable && "disabled"
                    )}
                    href={ROUTES.jobsites}
                  >
                    <img
                      className={clsx("me-2", disable && "opacity-50")}
                      src="/assets/img/icons/job-sites.svg"
                      style={{ width: "2rem" }}
                      alt=""
                    />
                    <span className="nav-link-title fs-4">Job sites</span>
                  </a>
                </div>
                <div className="nav-item">
                  <Link
                    className={clsx(
                      "nav-link align-items-center",
                      disable && "disabled"
                    )}
                    href={ROUTES.requests}
                  >
                    <img
                      className={clsx("me-2", disable && "opacity-50")}
                      src="/assets/img/icons/requests.svg"
                      style={{ width: "2rem" }}
                      alt=""
                    />
                    <span className="nav-link-title fs-4">Requests</span>
                  </Link>
                </div>
                <div className="nav-item">
                  <Link
                    className={clsx(
                      "nav-link align-items-center",
                      disable && "disabled"
                    )}
                    href={ROUTES.reports}
                  >
                    <img
                      className={clsx("me-2", disable && "opacity-50")}
                      src="/assets/img/icons/reports.svg"
                      style={{ width: "2rem" }}
                      alt=""
                    />
                    <span className="nav-link-title fs-4">Reports</span>
                  </Link>
                </div>
                <div className="nav-item">
                  <a
                    className={clsx(
                      "nav-link align-items-center",
                      disable && "disabled"
                    )}
                    href="#"
                    data-placement="left"
                  >
                    <img
                      className={clsx("me-2", disable && "opacity-50")}
                      src="/assets/img/icons/settings.svg"
                      style={{ width: "2rem" }}
                      alt=""
                    />
                    <span className="nav-link-title fs-4">Settings</span>
                  </a>
                </div>
                {/* Collapse */}
                {showExtraLinks && (
                  <>
                    <div className="nav-item">
                      <a
                        className={clsx(
                          "nav-link dropdown-toggle",
                          disable && "disabled"
                        )}
                        href="#Onboarding"
                        role="button"
                        data-bs-toggle="collapse"
                        data-bs-target="#Onboarding"
                        aria-expanded="true"
                        aria-controls="Onboarding"
                      >
                        <i className="bi bi-view-list me-3" />
                        <span className="nav-link-title">Onboarding</span>
                      </a>
                      <div
                        id="Onboarding"
                        className="nav-collapse collapse"
                        data-bs-parent="#navbarVerticalMenu"
                      >
                        <a className="nav-link" href={ROUTES.signup}>
                          Sign up
                        </a>
                        <a className="nav-link" href={ROUTES.login}>
                          Login
                        </a>
                        <a className="nav-link" href={ROUTES.net_terms}>
                          Net terms Request
                        </a>
                        <a className="nav-link" href={ROUTES.forgot_password}>
                          Forgot Passsword
                        </a>
                        <a className="nav-link" href={ROUTES.welcome}>
                          Welcome - Normal
                        </a>
                      </div>
                    </div>
                    <div className="nav-item">
                      <a
                        className={clsx(
                          "nav-link dropdown-toggle",
                          disable && "disabled"
                        )}
                        href="#Screens"
                        role="button"
                        data-bs-toggle="collapse"
                        data-bs-target="#Screens"
                        aria-expanded="true"
                        aria-controls="Screens"
                      >
                        <i className="bi bi-view-list me-3" />
                        <span className="nav-link-title">Screens</span>
                      </a>
                      <div
                        id="Screens"
                        className="nav-collapse collapse"
                        data-bs-parent="#navbarVerticalMenu"
                      >
                        <Link className="nav-link" href={ROUTES.add_jobsite}>
                          Add jobsite
                        </Link>
                        <Link className="nav-link" href={ROUTES.jobsites}>
                          All jobsites
                        </Link>
                        {/* <a className="nav-link" href="/of-empty-requests.html">
                    Requests - Empty
                  </a> */}
                        {/* <a className="nav-link" href="/of-empty-reports.html">
                    Reports - Empty
                  </a> */}
                        <a className="nav-link" href={ROUTES.schedule_test}>
                          Schedule tests
                        </a>
                        {/* <a className="nav-link" href="/of-schedule-test-net20.html">
                    Schedule tests - Net20
                  </a> */}
                        <Link
                          className="nav-link"
                          href={ROUTES.request_confirmation + "?id=E144BE13"}
                        >
                          Request Confirmation
                        </Link>
                        <Link
                          className="nav-link"
                          href={ROUTES.check_status + "?id=E144BE13"}
                        >
                          Status Checker
                        </Link>
                        <a className="nav-link" href={ROUTES.requests}>
                          All Requests
                        </a>
                        {/* <a className="nav-link" href="/of-request-details.html">
                    Request details
                  </a> */}
                      </div>
                    </div>
                    {role === "admin" && (
                      <div className="nav-item">
                        <a
                          className={clsx(
                            "nav-link dropdown-toggle",
                            disable && "disabled"
                          )}
                          href="#Admin"
                          role="button"
                          data-bs-toggle="collapse"
                          data-bs-target="#Admin"
                          aria-expanded="true"
                          aria-controls="Admin"
                        >
                          <i className="bi bi-view-list me-3" />
                          <span className="nav-link-title">Admin</span>
                        </a>
                        <div
                          id="Admin"
                          className="nav-collapse collapse"
                          data-bs-parent="#navbarVerticalMenu"
                        >
                          <Link className="nav-link" href={ROUTES.customers}>
                            Customers
                          </Link>
                          <Link className="nav-link" href={ROUTES.requests}>
                            All Requests (A)
                          </Link>
                          {/* <a
                          className="nav-link"
                          href="/of-request-details-admin.html"
                        >
                          Requests details (A)
                        </a> */}
                          {/* <a className="nav-link" href={ROUTES.jobsites}>
                          Jobsites (A)
                        </a> */}
                          {/* <a
                          className="nav-link"
                          href="/of-admin-jobsite-details.html"
                        >
                          Jobsites details (A)
                        </a> */}
                        </div>
                      </div>
                    )}
                  </>
                )}
              </div>
            </div>
            {/* End Content */}
            {/* Footer */}
            {showFooter && (
              <>
                <div className="navbar-vertical-footer">
                  <ul className="navbar-vertical-footer-list">
                    <li className="navbar-vertical-footer-list-item">
                      {/* Style Switcher */}
                      <div className="dropdown dropup">
                        <button
                          type="button"
                          className="btn btn-ghost-secondary btn-icon rounded-circle"
                          id="selectThemeDropdown"
                          data-bs-toggle="dropdown"
                          aria-expanded="false"
                          data-bs-dropdown-animation
                        ></button>
                        <div
                          className="dropdown-menu navbar-dropdown-menu navbar-dropdown-menu-borderless"
                          aria-labelledby="selectThemeDropdown"
                        >
                          <a
                            className="dropdown-item"
                            href="#"
                            data-icon="bi-moon-stars"
                            data-value="auto"
                          >
                            <i className="bi-moon-stars me-2" />
                            <span
                              className="text-truncate"
                              title="Auto (system default)"
                            >
                              Auto (system default)
                            </span>
                          </a>
                          <a
                            className="dropdown-item"
                            href="#"
                            data-icon="bi-brightness-high"
                            data-value="default"
                          >
                            <i className="bi-brightness-high me-2" />
                            <span
                              className="text-truncate"
                              title="Default (light mode)"
                            >
                              Default (light mode)
                            </span>
                          </a>
                          <a
                            className="dropdown-item active"
                            href="#"
                            data-icon="bi-moon"
                            data-value="dark"
                          >
                            <i className="bi-moon me-2" />
                            <span className="text-truncate" title="Dark">
                              Dark
                            </span>
                          </a>
                        </div>
                      </div>
                      {/* End Style Switcher */}
                    </li>
                    <li className="navbar-vertical-footer-list-item">
                      {/* Other Links */}
                      <div className="dropdown dropup">
                        <button
                          type="button"
                          className="btn btn-ghost-secondary btn-icon rounded-circle"
                          id="otherLinksDropdown"
                          data-bs-toggle="dropdown"
                          aria-expanded="false"
                          data-bs-dropdown-animation
                        >
                          <i className="bi-info-circle" />
                        </button>
                        <div
                          className="dropdown-menu navbar-dropdown-menu-borderless"
                          aria-labelledby="otherLinksDropdown"
                        >
                          <span className="dropdown-header">Help</span>
                          <a className="dropdown-item" href="#">
                            <i className="bi-journals dropdown-item-icon" />
                            <span
                              className="text-truncate"
                              title="Resources & tutorials"
                            >
                              Resources &amp; tutorials
                            </span>
                          </a>
                          <a className="dropdown-item" href="#">
                            <i className="bi-command dropdown-item-icon" />
                            <span
                              className="text-truncate"
                              title="Keyboard shortcuts"
                            >
                              Keyboard shortcuts
                            </span>
                          </a>
                          <a className="dropdown-item" href="#">
                            <i className="bi-alt dropdown-item-icon" />
                            <span
                              className="text-truncate"
                              title="Connect other apps"
                            >
                              Connect other apps
                            </span>
                          </a>
                          <a className="dropdown-item" href="#">
                            <i className="bi-gift dropdown-item-icon" />
                            <span className="text-truncate" title="What's new?">
                              {"What's new?"}
                            </span>
                          </a>
                          <div className="dropdown-divider" />
                          <span className="dropdown-header">Contacts</span>
                          <a className="dropdown-item" href="#">
                            <i className="bi-chat-left-dots dropdown-item-icon" />
                            <span
                              className="text-truncate"
                              title="Contact support"
                            >
                              Contact support
                            </span>
                          </a>
                        </div>
                      </div>
                      {/* End Other Links */}
                    </li>
                    <li className="navbar-vertical-footer-list-item">
                      {/* Language */}
                      <div className="dropdown dropup">
                        <button
                          type="button"
                          className="btn btn-ghost-secondary btn-icon rounded-circle"
                          id="selectLanguageDropdown"
                          data-bs-toggle="dropdown"
                          aria-expanded="false"
                          data-bs-dropdown-animation
                        >
                          <img
                            className="avatar avatar-xss avatar-circle"
                            src="/assets/vendor/flag-icon-css/flags/1x1/us.svg"
                            alt="United States Flag"
                          />
                        </button>
                        <div
                          className="dropdown-menu navbar-dropdown-menu-borderless"
                          aria-labelledby="selectLanguageDropdown"
                        >
                          <span className="dropdown-header">
                            Select language
                          </span>
                          <a className="dropdown-item" href="#">
                            <img
                              className="avatar avatar-xss avatar-circle me-2"
                              src="/assets/vendor/flag-icon-css/flags/1x1/us.svg"
                              alt="Flag"
                            />
                            <span className="text-truncate" title="English">
                              English (US)
                            </span>
                          </a>
                          <a className="dropdown-item" href="#">
                            <img
                              className="avatar avatar-xss avatar-circle me-2"
                              src="/assets/vendor/flag-icon-css/flags/1x1/gb.svg"
                              alt="Flag"
                            />
                            <span className="text-truncate" title="English">
                              English (UK)
                            </span>
                          </a>
                          <a className="dropdown-item" href="#">
                            <img
                              className="avatar avatar-xss avatar-circle me-2"
                              src="/assets/vendor/flag-icon-css/flags/1x1/de.svg"
                              alt="Flag"
                            />
                            <span className="text-truncate" title="Deutsch">
                              Deutsch
                            </span>
                          </a>
                          <a className="dropdown-item" href="#">
                            <img
                              className="avatar avatar-xss avatar-circle me-2"
                              src="/assets/vendor/flag-icon-css/flags/1x1/dk.svg"
                              alt="Flag"
                            />
                            <span className="text-truncate" title="Dansk">
                              Dansk
                            </span>
                          </a>
                          <a className="dropdown-item" href="#">
                            <img
                              className="avatar avatar-xss avatar-circle me-2"
                              src="/assets/vendor/flag-icon-css/flags/1x1/it.svg"
                              alt="Flag"
                            />
                            <span className="text-truncate" title="Italiano">
                              Italiano
                            </span>
                          </a>
                          <a className="dropdown-item" href="#">
                            <img
                              className="avatar avatar-xss avatar-circle me-2"
                              src="/assets/vendor/flag-icon-css/flags/1x1/cn.svg"
                              alt="Flag"
                            />
                            <span className="text-truncate" title="中文 (繁體)">
                              中文 (繁體)
                            </span>
                          </a>
                        </div>
                      </div>
                      {/* End Language */}
                    </li>
                  </ul>
                </div>
              </>
            )}
            {/* End Footer */}
          </div>
        </div>
      </aside>
    </>
  );
}
