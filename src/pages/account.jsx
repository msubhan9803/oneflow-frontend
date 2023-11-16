import { useState, useEffect } from "react";
import UpdatePassword from "@/components/account/UpdatePassword";
import UserContactDetails from "@/components/account/UserContactDetails";
import DashboardLayout from "@/components/layout/dashboard";
import { ROUTES } from "@/lib/constants";
import useAuth from "@/lib/hooks/useAuth";
import useStats from "@/lib/settings/useStats";
import {
  camelCaseToRegularCase,
  capitalize,
  formatDateToMMDDYYYY,
} from "@/lib/utils";
import useCreateBillingSession from "@/lib/subscription/useCreateBillingSession";
import clsx from "clsx";
import Link from "next/link";
import Flatpickr from "react-flatpickr";
import useRequests from "@/lib/tests/useRequests";

export default function AccountSettings() {
  const [date, setDate] = useState(null);
  const { data: stats, refetch: refetchStats } = useStats(date);

  useEffect(() => {
    refetchStats(date);

    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [date]);

  const { role, user } = useAuth();

  const createBillingSession = useCreateBillingSession();

  const { data: requests } = useRequests({
    limit: 20,
  });

  const handleCreateBillingSession = () => {
    createBillingSession.mutate(
      {},
      {
        onSuccess: (data) => {
          console.log(data);
          window.open(data.url, "_blank");
        },
        onError: (error) => {
          if (typeof error === "string") toast.error(error);
        },
      }
    );
  };

  return (
    <>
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
                  : camelCaseToRegularCase(user?.accountType) +
                    (user?.isNetPaymentTermRequired ? " - net" : "")}
              </span>
            </div>
            {role === "admin" ? (
              <div className="row mb-5">
                <div className="col-12 justify-between align-items-center">
                  <div className="d-flex align-items-center justify-content-between my-2">
                    <div className="d-flex align-items-center">
                      <span className="fs-1 text-dark">Analytics</span>
                    </div>
                    <div className="d-flex align-items-center">
                      {" "}
                      <Flatpickr
                        name="Analytics filter"
                        className={clsx(
                          "form-control form-control-standard tw-my-4 tw-max-w-[700px] tw-w-full"
                        )}
                        placeholder="Select a time period"
                        value={date}
                        onChange={(date) => setDate(date)}
                        options={{
                          disableMobile: true,
                          mode: "range",
                        }}
                      />
                    </div>
                  </div>
                </div>

                <div className="col-sm-3 col-6 mb-lg-0 mb-4">
                  <div className="d-flex align-items-center">
                    <i className="bi bi-people me-3 text-primary display-3" />
                    <div>
                      <p className="text-intro text-uppercase text-dark mb-0">
                        Total Customers
                      </p>
                      <p className="mb-0 display-4 fw-normal text-dark">
                        {stats?.totalCustomersCount || "_"}
                      </p>
                    </div>
                  </div>
                </div>
                <div className="col-sm-3 col-6 mb-lg-0 mb-4">
                  <div className="d-flex align-items-center">
                    <i className="bi bi-coin me-3 text-primary display-3" />
                    <div>
                      <p className="text-intro text-uppercase text-dark mb-0">
                        Revenue (NORMAL)
                      </p>
                      <p className="mb-0 display-4 fw-normal text-dark">
                        $
                        {stats?.totalRevenueAllRequests.toLocaleString() ||
                          "_,___"}
                      </p>
                    </div>
                  </div>
                </div>
                <div className="col-sm-3 col-6 mb-lg-0 mb-4">
                  <div className="d-flex align-items-center">
                    <i className="bi bi-coin me-3 text-primary display-3" />
                    <div>
                      <p className="text-intro text-uppercase text-dark mb-0">
                        Revenue (NET-TERMS)
                      </p>
                      <p className="mb-0 display-4 fw-normal text-dark">
                        $
                        {stats?.totalRevenueNetTermRequests.toLocaleString() ||
                          "_,___"}
                      </p>
                    </div>
                  </div>
                </div>
                <div className="col-sm-3 col-6">
                  <div className="d-flex align-items-center">
                    <i className="bi bi-check2-square me-2 text-primary display-3" />
                    <div>
                      <p className="text-intro text-uppercase text-dark mb-0">
                        Total Tests Issued
                      </p>
                      <p className="mb-0 fs-1 text-dark">
                        {stats?.totalTests || "_"}
                      </p>
                    </div>
                  </div>
                </div>
              </div>
            ) : (
              <div className="row mb-5">
                <div className="col-sm-3 col-6 mb-lg-0 mb-4">
                  <div className="d-flex align-items-center">
                    <i className="bi bi-coin me-3 text-primary display-3" />
                    <div>
                      <p className="text-intro text-uppercase text-dark mb-0">
                        Credits
                      </p>
                      <p className="mb-0 display-4 fw-normal text-dark">
                        ${user?.creditPoint?.toFixed(2) || "_.__"}
                      </p>
                    </div>
                  </div>
                </div>
              </div>
            )}
            {/*  1 CONTACT DETAILS C0MMERCIAL */}
            <UserContactDetails />
            {/*  2 CHANGE PASSWORD */}
            <UpdatePassword />
            {/*  3 BILLING & MANAGE PLAN */}

            {user.role !== "admin" && (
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
                    <p className="text-dark fs-3">Current plan</p>
                    <div className="card shadow-none bg-light border p-3">
                      <div className="row mb-3">
                        <div className="col-sm-6">
                          <h4 className="fs-4 fw-normal">
                            {capitalize(
                              camelCaseToRegularCase(
                                user?.currentSubscriptionPlan?.name
                              )
                            )}
                          </h4>
                          <p className="fw-light">
                            <span className="display-4 fw-normal text-dark">
                              ${user?.currentSubscriptionPlan?.price}{" "}
                            </span>
                            per year
                          </p>
                        </div>
                        <div className="col-sm-6">
                          <p className="fw-normal text-dark fs-5">
                            Included in plan
                          </p>
                          {user?.currentSubscriptionPlan?.featuresList?.map(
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
                  </div>
                  <div className="card-body">
                    <p className="text-dark fs-3">Billing</p>
                    <p className="fw-light">
                      Manage your billing email address, payment method and view
                      invoices.
                    </p>
                    <div className="d-flex mb-2 pt-4 border-top">
                      <button
                        onClick={() => handleCreateBillingSession()}
                        className="btn btn-sm btn-dark me-3"
                        disabled={createBillingSession.isLoading}
                      >
                        Manage Billing
                      </button>
                    </div>
                  </div>
                  {/* End Header */}
                </div>
              </div>
            )}
            {user?.role !== "admin" && (
              <div className="col-12 mb-5">
                <div className="card of-br">
                  <div className="card-header">
                    <div className="d-flex align-items-center justify-content-between">
                      <div className="d-flex align-items-center">
                        <span className="rd-number me-3 bg-soft-primary p-0">
                          4
                        </span>
                        <span className="fs-2 text-dark">Payment History</span>
                      </div>
                    </div>
                  </div>
                  <div className="card-body">
                    <div className="table-responsive">
                      <table className="table table-nowrap">
                        <thead>
                          <tr>
                            <th className="text-dark">Request details</th>
                            <th className="text-dark">Amount</th>
                            <th className="text-dark">Scheduled on</th>
                          </tr>
                        </thead>
                        <tbody>
                          {requests?.results?.map((request) => (
                            <tr key={request.id}>
                              <th>
                                <Link
                                  href={`${ROUTES.request}/${request.serviceConfirmationNumber}`}
                                  className="order-no-text"
                                >
                                  of#{request.serviceConfirmationNumber}
                                </Link>
                                <p className="table-text">
                                  {request.jobsiteId?.streetAddress}
                                </p>
                              </th>
                              <td>
                                <p className="table-text">
                                  ${request.total?.toFixed(2)}
                                </p>
                              </td>
                              <td>
                                <p className="table-text">
                                  {formatDateToMMDDYYYY(request.createdAt, {
                                    delimiter: "/",
                                  })}
                                </p>
                              </td>
                            </tr>
                          ))}
                        </tbody>
                      </table>
                    </div>
                  </div>
                  {/* End Header */}
                </div>
              </div>
            )}
          </div>
        </div>
        {/* End Row */}
      </div>
    </>
  );
}

AccountSettings.getLayout = (page) => (
  <DashboardLayout title="My Account - One Flow">{page}</DashboardLayout>
);
