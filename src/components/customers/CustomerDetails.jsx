import {
  BACKEND_URL,
  IS_NET_TERMS_APPROVED_BY_ADMIN_TYPES,
  ROUTES,
  USER_ACCOUNT_TYPES,
} from "@/lib/constants";
import useAuthHeaders from "@/lib/hooks/useAuthHeaders";
import useJobsitesByUserId from "@/lib/jobsite/useJobsiteByUserId";
import useJobsites from "@/lib/jobsite/useJobsites";
import useMarkPaid from "@/lib/tests/useMarkPaid";
import useRequests from "@/lib/tests/useRequests";
import { calculateTimeRemaining } from "@/lib/utils";
import axios from "axios";
import clsx from "clsx";
import Link from "next/link";
import { useMutation } from "react-query";
import { toast } from "react-toastify";

export default function CustomerDetails({ customer, refetch }) {
  const authHeaders = useAuthHeaders();

  let { data: requests, refetch: refetchDetails } = useRequests({
    id: customer.id,
  });

  const { data: jobsites } = useJobsitesByUserId(customer.id);

  const { mutate: handleApproveNetTerms, isLoading: isVerifying } = useMutation(
    () =>
      axios.post(
        `${BACKEND_URL}/v1/users/approveNetUser/${customer.id}`,
        null,
        {
          headers: authHeaders,
        }
      ),
    {
      onSuccess: () => {
        refetch();
        toast.success("Net terms approved");
      },
    }
  );

  requests = requests instanceof Array ? requests : [];

  const { mutate: markPaid } = useMarkPaid();

  const markPaidHandler = (event, id, newState) => {
    event.preventDefault();
    event.stopPropagation();

    // const toast_id = toast.loading("Updating data");

    markPaid([id, newState], {
      onSuccess: () => {
        refetchDetails();
        refetch();
        // toast.update(toast_id, {
        //   isLoading: false,
        //   type: "success",
        //   render: `Updated to ${newState ? "Paid" : "Unpaid"}`,
        //   autoClose: 0,
        // });
      },
    });
  };

  return (
    <div
      className="offcanvas offcanvas-end customer-details-drawer"
      // data-bs-backdrop="false"
      tabIndex={-1}
      id="reg_customerDetails"
      aria-labelledby="customerDetailsLabel"
    >
      <div className="offcanvas-header">
        <div>
          <h1 id="offcanvasRightLabel" className="fw-normal mb-1">
            Customer details
          </h1>
          <p className="mb-0">{customer.companyName}</p>
        </div>
        <button
          type="button"
          className="btn-close"
          data-bs-dismiss="offcanvas"
          aria-label="Close"
          id="close-customer-details-modal"
        />
      </div>
      <div className="offcanvas-body">
        <div className="row mb-3">
          <div className="col-sm-6 col-6">
            <p className="mb-0">First name</p>
            <p className="fs-3 mb-0 text-dark">{customer.firstName}</p>
          </div>
          <div className="col-sm-6 col-6">
            <p className="mb-0">Last name</p>
            <p className="fs-3 mb-0 text-dark">{customer.lastName}</p>
          </div>
        </div>
        <div className="row mb-3">
          <div className="col-sm-6 col-6">
            <p className="mb-0">Phone</p>
            <p className="mb-0 text-dark">
              <Link
                className="customer-link text-dark"
                href={`tel:${customer.phoneNumber}`}
              >
                {customer.phoneNumber}
              </Link>
            </p>
          </div>
          <div className="col-sm-6 col-6">
            <p className="mb-0">Email</p>
            <p className="mb-0 text-dark">
              <a
                className="customer-link text-dark"
                href={`mailto:${customer.email}`}
              >
                {customer.email}
              </a>
            </p>
          </div>
        </div>
        <div className="row mb-3">
          {customer.company && (
            <div className="col-sm-6 col-6">
              <p className="mb-0">Company name</p>
              <p className="mb-0 text-dark">{customer.company}</p>
            </div>
          )}
          <div className="col-sm-6 col-6">
            <p className="mb-0">Account type</p>
            <p className="mb-0 text-dark">
              {USER_ACCOUNT_TYPES[customer.accountType]}
            </p>
          </div>
          <div className="col-sm-6 col-6">
            <p className="mb-0">Credits</p>
            <p className="mb-0 text-dark">
              ${(customer.creditPoint ?? 0).toFixed(2)}
            </p>
          </div>
        </div>
        <div className="row mb-3">
          <div className="col-sm-6 col-6">
            <p className="mb-1">Plan</p>
            <a href="#">
              <span className="badge bg-soft-secondary py-1 rounded-pill status-badge">
                {customer.currentSubscriptionPlan?.name}
              </span>
            </a>
          </div>
        </div>
        {customer.isNetPaymentTermRequired && (
          <div>
            <span className="divider-start text-dark h3 fw-light mb-4 pt-4">
              Account details
            </span>
            <div className="row mb-3">
              <div className="col-sm-6 col-6">
                <p className="mb-0">Full name</p>
                <p className="fs-3 mb-0 text-dark">
                  {customer.netPaymentTerm.fullName}
                </p>
              </div>
            </div>
            {/* Role & Phone */}
            <div className="row mb-3">
              <div className="col-sm-6 col-6">
                <p className="mb-0">Role / Job title</p>
                <p className="mb-0 text-dark">
                  {customer.netPaymentTerm.roleOrJobTitle}
                </p>
              </div>
              <div className="col-sm-6 col-6">
                <p className="mb-0">Phone</p>
                <p className="mb-0 text-dark">
                  <Link
                    className="customer-link text-dark"
                    href={`tel:${customer.netPaymentTerm.roleOrJobTitle}`}
                  >
                    {customer.netPaymentTerm.phoneNumber}
                  </Link>
                </p>
              </div>
            </div>
            {/* Email & Net Terms */}
            <div className="row mb-3">
              <div className="col-sm-6 col-6">
                <p className="mb-0">Email</p>
                <p className="mb-0 text-dark">
                  <Link
                    className="customer-link text-dark"
                    href={`mailto:${customer.netPaymentTerm.email}`}
                  >
                    {customer.netPaymentTerm.email}
                  </Link>
                </p>
              </div>
              <div className="col-sm-6 col-6">
                <p className="mb-0">Terms</p>
                <p className="mb-0 text-dark">
                  {customer.netPaymentTerm.paymentTerms}
                </p>
              </div>
            </div>
            {/* Confirm*/}
            {customer.isNetTermsApprovedByAdmin !==
              IS_NET_TERMS_APPROVED_BY_ADMIN_TYPES.approved && (
              <div className="row mb-3 mt-5">
                <div className="col-sm-6 col-12">
                  <button
                    className="br-100 btn btn-soft-primary btn-sm"
                    onClick={handleApproveNetTerms}
                    disabled={isVerifying}
                  >
                    <i className="bi bi-check2-circle me-1" /> Approve net terms
                  </button>
                </div>
              </div>
            )}
          </div>
        )}
        <div>
          <span className="divider-start text-dark h3 fw-light mb-4 pt-4">
            Scheduled requests
          </span>
          <div className="row mb-3">
            <div className="col-sm-6 col-6">
              <p className="mb-0">Total</p>
              <p className="fs-3 mb-0 text-dark">
                $
                {requests
                  .reduce((sum, request) => sum + (request.total || 0), 0)
                  .toFixed(2)}
                &nbsp; (+
                {requests
                  .reduce(
                    (sum, request) => sum + (request.extraTestTotal || 0),
                    0
                  )
                  .toFixed(2)}
                )
              </p>
            </div>
          </div>
          <div className="row mb-3">
            <div className="col-12">
              <div>
                <div className="table-responsive">
                  <table className="table table-bordered table-nowrap">
                    <thead>
                      <tr>
                        <th>Request details</th>
                        <th>
                          {customer.isNetPaymentTermRequired
                            ? "Billing details"
                            : "Amount"}
                        </th>
                        {customer.isNetPaymentTermRequired && <th>Actions</th>}
                      </tr>
                    </thead>
                    <tbody>
                      {requests?.map((request) => (
                        <tr key={request.id}>
                          <td>
                            <Link
                              href={
                                ROUTES.request +
                                "/" +
                                request.serviceConfirmationNumber
                              }
                              className="order-no-text"
                            >
                              of#{request.serviceConfirmationNumber}
                            </Link>
                            <p className="table-text">
                              {request?.jobsiteId?.streetAddress}
                            </p>
                            {customer.isNetPaymentTermRequired && (
                              <p
                                class={clsx(
                                  "text-uppercase fs-6 fw-normal",
                                  request.isPaid ? "text-primary" : "text-dark"
                                )}
                              >
                                {request.isPaid ? "Paid" : "Unpaid"}
                              </p>
                            )}
                          </td>
                          <td>
                            <p className="table-text text-dark">
                              $
                              {(
                                request.total +
                                  (request?.extraTestTotal || 0) || 0
                              ).toFixed(2)}
                            </p>
                            {request.dueIn && (
                              <div className="table-text">
                                {calculateTimeRemaining(request.dueIn)}
                              </div>
                            )}
                          </td>
                          {customer.isNetPaymentTermRequired && (
                            <td>
                              <p className="table-text fs-6">
                                <a
                                  href="#"
                                  className="text-decoration-underline text-secondary"
                                  onClick={(event) =>
                                    markPaidHandler(event, request.id, true)
                                  }
                                >
                                  Mark paid
                                </a>
                              </p>
                              <p className="table-text fs-6">
                                <a
                                  href="#"
                                  className="text-decoration-underline text-secondary"
                                  onClick={(event) =>
                                    markPaidHandler(event, request.id, false)
                                  }
                                >
                                  Mark unpaid
                                </a>
                              </p>
                            </td>
                          )}
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </div>
            </div>
          </div>
        </div>
        {/* JOBSITE AND BILLING ADDRESS */}
        <div>
          <span className="divider-start text-dark h3 fw-light mb-4 pt-4">
            Billing Details
          </span>
          <div className="row mb-3">
            <div className="col-12">
              <div>
                <div className="table-responsive">
                  <table className="table table-bordered table-nowrap">
                    <thead>
                      <tr>
                        <th>Billing Address</th>
                        <th>Jobsite</th>
                      </tr>
                    </thead>
                    <tbody>
                      {jobsites?.map((jobsite) => {
                        const request = requests?.find(
                          (request) => request.jobsiteId.id === jobsite.id
                        );

                        return (
                          <tr key={jobsite.id}>
                            <td>
                              {request ? (
                                <a
                                  href={`${ROUTES.request}/${request.serviceConfirmationNumber}`}
                                  className="order-no-text"
                                >
                                  of#
                                  {request.serviceConfirmationNumber}
                                </a>
                              ) : (
                                <span>N/A</span>
                              )}
                              <p className="table-text">
                                {jobsite.billingAddress}
                              </p>
                            </td>
                            <td>
                              <p className="table-text text-dark">
                                {jobsite.name}
                              </p>
                            </td>
                          </tr>
                        );
                      })}
                    </tbody>
                  </table>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
