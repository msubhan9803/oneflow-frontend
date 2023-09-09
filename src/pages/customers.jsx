import CustomerDetails from "@/components/customers/CustomerDetails";
import DeleteCustomer from "@/components/customers/DeleteCustomer";
import FilterBar from "@/components/customers/FilterBar";
import NewCustomer from "@/components/customers/NewCustomer";
import DashboardLayout from "@/components/layout/dashboard";
import {
  BACKEND_URL,
  IS_NET_TERMS_APPROVED_BY_ADMIN_TYPES,
  USER_ACCOUNT_TYPES,
} from "@/lib/constants";
import useAuthHeaders from "@/lib/hooks/useAuthHeaders";
import useDebounce from "@/lib/hooks/useDebounce";
import useResendEmail from "@/lib/users/useResendEmail";
import useUsers from "@/lib/users/useUsers";
import useVerifyUser from "@/lib/users/useVerifyUser";
import { capitalize } from "@/lib/utils";
import axios from "axios";
import clsx from "clsx";
import Link from "next/link";
import { useRouter } from "next/router";
import { useState } from "react";
import { toast } from "react-toastify";

export default function Customers() {
  const router = useRouter();

  const [pageIndex, setPageIndex] = useState(1);
  const [selectedCustomerId, setSelectedCustomerId] = useState();
  const [selectedCustomer, setSelectedCustomer] = useState({});

  const [searchTerm, setSearchTerm] = useState("");
  const debouncedSearchTerm = useDebounce(searchTerm, 500);

  const [sortBy, setSortBy] = useState({
    field: "",
    direction: "",
  });

  const { data, isLoading, refetch } = useUsers({
    pageIndex,
    sortBy,
    searchTerm: debouncedSearchTerm,
  });

  const authHeaders = useAuthHeaders();

  const handleToggleAccess = (id) => {
    axios
      .post(`${BACKEND_URL}/v1/users/toggleUserAccess/${id}`, null, {
        headers: authHeaders,
      })
      .then(() => refetch())
      .catch((error) => console.info(error));
  };

  const handleSortClick = (field) => {
    const direction = sortBy.direction
      ? sortBy.direction === "asc"
        ? "desc"
        : ""
      : "asc";

    setSortBy({
      field,
      direction: sortBy.field === field ? direction : "asc",
    });
  };

  const navigateToDetails = (event, customer) => {
    event.stopPropagation();

    const clickableElements = ["A", "BUTTON", "INPUT"];
    const isClickable = clickableElements.includes(event.target.tagName);

    if (isClickable) {
      return;
    }

    router.push("#");
  };

  const { mutate: resendEmail } = useResendEmail();
  const { mutate: verifyUser, isLoading: verfiying } = useVerifyUser();

  return (
    <DashboardLayout title="Customers - One Flow">
      <div className="content container mb-6">
        <div className="row justify-content-center pt-3 d-nones">
          <div className="col-12 col-lg-11">
            {/* HEADER */}
            <div className="d-flex mb-5 align-items-center justify-content-between">
              <div>
                <h1 className="display-3 me-2 fw-normal">Customers</h1>
              </div>
              <div>
                <div className="d-flex align-items-center">
                  <a
                    href="#"
                    className="btn btn-sm btn-soft-primary br-100 fs-4 me-2 d-none d-sm-block"
                    data-bs-toggle="offcanvas"
                    data-bs-target="#newCustomer"
                    aria-controls="newCustomer"
                  >
                    <i className="bi bi-person-plus me-2" />
                    New customer
                  </a>
                  <a
                    href="#"
                    className="btn btn-primary btn-icon btn-sm d-sm-none rounded-pill d-flex me-2"
                    data-bs-toggle="offcanvas"
                    data-bs-target="#newCustomer"
                    aria-controls="newCustomer"
                  >
                    <i className="bi bi-plus-lg" />
                  </a>
                </div>
              </div>
            </div>
            {/* ACTIVE TABLE */}
            <div className="card mb-5">
              {/* Header */}
              <div className="card-header">
                <div className="justify-content-between align-items-center d-flex gap-2">
                  <div className="col-sm-4 col-6">
                    <input
                      id="cus_searchInput"
                      type="text"
                      className="form-control"
                      placeholder="Search..."
                      aria-label="Search users"
                      value={searchTerm}
                      onChange={(event) => setSearchTerm(event.target.value)}
                    />
                  </div>
                  <div className="d-flex col-sm-2 col-6 justify-content-end">
                    <a
                      href="#"
                      id="cus_resetBtnTable"
                      className="btn btn-icon btn-soft-danger br-100 me-3 d-none"
                    >
                      <i className="bi bi-x-lg" />
                    </a>
                    <a
                      href="#"
                      className="btn btn-soft-primary btn-icon btn-sm rounded-pill d-flex"
                      data-bs-toggle="offcanvas"
                      data-bs-target="#offcanvasRight"
                      aria-controls="offcanvasRight"
                    >
                      <i className="bi bi-filter fs-1" />
                    </a>
                  </div>
                </div>
              </div>
              {/* End Header */}
              {/* Table: PENDING */}
              <div>
                <div className="table-responsive">
                  <table className="cus_js-table table table-borderless table-thead-bordered table-nowrap table-hover table-align-middle card-table">
                    <thead className="thead-light">
                      <tr>
                        {[
                          {
                            header: "Primary contact",
                            key: "fullName",
                          },
                          {
                            header: "Contact details",
                            key: "phoneNumber",
                          },
                          {
                            header: "Plan",
                            key: "currentSubscriptionPlan.name",
                          },
                          {
                            header: "Payment method",
                            key: "",
                          },
                          {
                            header: "Account Status",
                            key: "isEmailVerified",
                          },
                          {
                            header: "Actions",
                            key: "",
                          },
                        ].map((item) => (
                          <th
                            key={item.header}
                            onClick={() => handleSortClick(item.key)}
                          >
                            {item.header + " "}
                            {item.key && (
                              <i className="bi bi-chevron-expand bi-rotate" />
                            )}
                          </th>
                        ))}
                      </tr>
                    </thead>
                    <tbody>
                      {/* Commercial User */}
                      {data?.results?.map((customer) => (
                        <tr
                          onClick={(event) =>
                            navigateToDetails(event, customer)
                          }
                          className="cursor-pointer"
                          key={customer.id}
                        >
                          <td>
                            <div className="d-flex flex-column">
                              <a
                                href="#"
                                className="fs-4 mb-0 text-dark"
                                data-bs-toggle="offcanvas"
                                data-bs-target="#reg_customerDetails"
                                aria-controls="customerDetails"
                                onClick={() => setSelectedCustomer(customer)}
                              >
                                {customer.fullName}{" "}
                              </a>
                              <span className="acc-type-text">
                                {USER_ACCOUNT_TYPES[customer.accountType]}{" "}
                                {customer.isNetPaymentTermRequired && "- NET"}
                              </span>
                            </div>
                          </td>
                          <td>
                            <div className="d-flex flex-column">
                              <span>
                                <Link
                                  className="contact-link"
                                  href={`tel:${customer.phoneNumber}`}
                                >
                                  {customer.phoneNumber}
                                </Link>
                              </span>
                              <span>
                                <Link
                                  className="contact-link"
                                  href={`mailto:${customer.email}`}
                                >
                                  {customer.email}
                                </Link>
                              </span>
                            </div>
                          </td>
                          <td>
                            <a href="#">
                              <span className="badge bg-soft-secondary rounded-pill status-badge">
                                {customer.currentSubscriptionPlan.name}
                              </span>
                            </a>
                          </td>
                          <td>
                            <div className="d-flex flex-column">
                              <span className="fs-4 mb-0 text-dark">
                                {capitalize(
                                  customer?.stripe?.cardBrand || "none"
                                )}
                              </span>
                              <span className="acc-type-text">
                                {customer?.stripe?.cardExpMonth &&
                                  customer?.stripe?.cardExpYear &&
                                  `Expires: ${
                                    customer.stripe.cardExpMonth
                                  }/${customer.stripe.cardExpYear.slice(
                                    2
                                  )}`.toUpperCase()}
                              </span>
                            </div>
                          </td>
                          <td>
                            {customer.isEmailVerified ? (
                              <p className="table-text">
                                <i className="bi bi-patch-check-fill text-primary" />{" "}
                                Verified
                              </p>
                            ) : (
                              <>
                                <p className="table-text">
                                  <i className="bi bi-exclamation-circle" />{" "}
                                  Pending
                                </p>
                                <p className="table-text">
                                  <a
                                    href="#"
                                    className="text-secondary fs-6 text-decoration-underline"
                                    onClick={(event) => {
                                      event.preventDefault();
                                      event.stopPropagation();

                                      resendEmail(customer.id, {
                                        onSuccess: () => {
                                          toast("Sent verification email.", {
                                            icon: (
                                              <i className="bi bi-check-circle me-2 text-primary" />
                                            ),
                                          });
                                        },
                                      });
                                    }}
                                  >
                                    Resend
                                  </a>
                                  ⁃{" "}
                                  <a
                                    href="#"
                                    className="fs-6 text-secondary text-decoration-underline"
                                    onClick={(event) => {
                                      event.preventDefault();
                                      event.stopPropagation();

                                      if (verfiying) return;

                                      verifyUser(customer.id, {
                                        onSuccess: () => {
                                          toast("Verified account", {
                                            icon: (
                                              <i className="bi bi-shield-check me-2 text-primary" />
                                            ),
                                          });

                                          refetch();
                                        },
                                      });
                                    }}
                                    disabled={verfiying}
                                  >
                                    Verify
                                  </a>
                                </p>
                              </>
                            )}
                            {customer.isNetTermsApprovedByAdmin !==
                              IS_NET_TERMS_APPROVED_BY_ADMIN_TYPES.approved &&
                              customer.isNetPaymentTermRequired && (
                                <p className="table-text">
                                  <i className="bi bi-exclamation-circle" /> Net
                                  terms required
                                </p>
                              )}
                          </td>
                          <td>
                            <div className="d-flex">
                              <div className="form-check form-switch mb-0">
                                <input
                                  type="checkbox"
                                  className="form-check-input"
                                  onClick={() =>
                                    handleToggleAccess(customer.id)
                                  }
                                  checked={customer.isAccountEnabled}
                                  readOnly
                                />
                              </div>
                              <a
                                href="#"
                                className="fs-6 text-uppercase text-dark"
                                data-bs-toggle="modal"
                                data-bs-target="#anc_deleteCustomerModal"
                                onClick={() =>
                                  setSelectedCustomerId(customer.id)
                                }
                              >
                                <i className="bi bi-x-circle-fill" />
                              </a>
                            </div>
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </div>
              {/* End Table */}
              {/* Footer */}
              <div className="card-footer mb-0 pb-0">
                {/* Pagination */}
                <p
                  id="cus_noResultsMsg"
                  className="text-center"
                  style={{ display: !data && !isLoading ? "block" : "none" }}
                >
                  No results found
                </p>
                <div className="d-flex align-items-center justify-content-between pb-3">
                  <span>{data.totalResults} Customers</span>
                  <nav id="cus_paginationNav" aria-label="Page navigation">
                    <ul className="pagination justify-content-end">
                      {Array.from({ length: data.totalPages }).map((_, i) => (
                        <li
                          className={clsx(
                            "page-item br-100",
                            i + 1 === pageIndex && "active"
                          )}
                          key={`pagination${i}`}
                        >
                          <button
                            className="page-link br-100"
                            onClick={() => setPageIndex(i + 1)}
                          >
                            {i + 1}
                          </button>
                        </li>
                      ))}
                    </ul>
                  </nav>
                </div>
                {/* End Pagination */}
              </div>
              {/* End Footer */}
            </div>
            <div className="d-flex justify-content-md-end justify-content-center">
              {/* Verification email toast */}
              <div
                className="toast align-items-center fade show"
                style={{ boxShadow: "none" }}
                role="alert"
                aria-live="assertive"
                aria-atomic="true"
              >
                <div className="d-flex">
                  <div className="toast-body fw-light">
                    <i className="bi bi-check-circle me-2 text-primary" />
                    Sent verification email.
                  </div>
                  <button
                    type="button"
                    className="btn-close me-2 m-auto"
                    data-bs-dismiss="toast"
                    aria-label="Close"
                  />
                </div>
              </div>
              {/* End Toast */}
              {/* Verified account toast */}
              <div
                className="toast align-items-center fade show"
                style={{ boxShadow: "none" }}
                role="alert"
                aria-live="assertive"
                aria-atomic="true"
              >
                <div className="d-flex">
                  <div className="toast-body fw-light">
                    <i className="bi bi-shield-check me-2 text-primary" />
                    Verified account
                  </div>
                  <button
                    type="button"
                    className="btn-close me-2 m-auto"
                    data-bs-dismiss="toast"
                    aria-label="Close"
                  />
                </div>
              </div>
              {/* Sent verification toast */}
            </div>
          </div>
        </div>
        {/* End Row */}
      </div>

      {/* Modals */}
      <DeleteCustomer id={selectedCustomerId} refetch={refetch} />
      <NewCustomer />
      <CustomerDetails customer={selectedCustomer} refetch={refetch} />
      <FilterBar />
    </DashboardLayout>
  );
}

Customers.auth = true;
Customers.adminOnly = true;
