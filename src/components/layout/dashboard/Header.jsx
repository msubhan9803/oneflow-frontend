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
        <span id='something'></span>

        <div className="navbar-nav-wrap-content-end">
          {/* Navbar */}
          <ul className="navbar-nav">
            <li className="nav-item">
              {/* Notification */}
              <div>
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
                  <Link className="dropdown-item" href={ROUTES.account} onClick={() => document.getElementById('something').click()}>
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
