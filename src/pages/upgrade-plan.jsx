import DashboardLayout from "@/components/layout/dashboard";
import LoadingScreen from "@/components/shared/LoadingScreen";
import DowngradeModal from "@/components/upgrade-plan/DowngradeModal";
import DowngradeModalContactSupport from "@/components/upgrade-plan/DowngradeModalContactSupport";
import UpgradeModal from "@/components/upgrade-plan/UpgradeModal";
import UpgradeModalDisabledAcc from "@/components/upgrade-plan/UpgradeModalDisabledAcc";
import {
  SUBSCRIPTION_TYPES,
  stripePublishableKey,
  ROUTES,
} from "@/lib/constants";
import useSubscriptions from "@/lib/subscription/useSubscriptions";
import { camelCaseToRegularCase, capitalize } from "@/lib/utils";
import { Elements } from "@stripe/react-stripe-js";
import { loadStripe } from "@stripe/stripe-js";
import { useRouter } from "next/router";
import { useState } from "react";
import useAuth from "@/lib/hooks/useAuth";
import useJobsites from "@/lib/jobsite/useJobsites";
import clsx from "clsx";

const stripePromise = loadStripe(stripePublishableKey);

export default function UpgradePlan() {
  const router = useRouter();

  const [selectedPlan, setSelectedPlan] = useState();
  const [accountBlockedUpgradeModalType, setAccountBlockedUpgradeModalType] =
    useState();
  const { data: subscriptions, isLoading: subscriptionsLoading } =
    useSubscriptions();

  const { user, refetchUserDetails } = useAuth();

  const { data: jobsites } = useJobsites();

  const canDowngrade = (plan) => {
    if (user?.currentSubscriptionPlan?.name === SUBSCRIPTION_TYPES.proPlus) {
      if (jobsites?.totalResults > 10) {
        return (
          <a
            data-bs-toggle="modal"
            data-bs-target="#up_downgradePlanModalContactSupport"
            href="#"
            className="btn btn-sm btn-soft-dark me-3 br-100"
            onClick={() => setSelectedPlan(plan)}
          >
            Downgrade to {capitalize(camelCaseToRegularCase(plan.name))}
          </a>
        );
      } else {
        if (plan?.name === SUBSCRIPTION_TYPES.pro) {
          return (
            <a
              data-bs-toggle="modal"
              data-bs-target="#up_upgradePlanModal"
              href="#"
              className="btn btn-sm btn-soft-dark me-3 br-100"
              onClick={() => {
                setAccountBlockedUpgradeModalType("downgrade");
                setSelectedPlan(plan);
              }}
            >
              Downgrade to
            </a>
          );
        } else {
          if (jobsites?.totalResults <= plan?.maxJobsites) {
            return (
              <a
                data-bs-toggle="modal"
                data-bs-target="#up_downgradePlanModal"
                href="#"
                className="btn btn-sm btn-soft-dark me-3 br-100"
                onClick={() => setSelectedPlan(plan)}
              >
                Downgrade to {capitalize(camelCaseToRegularCase(plan.name))}
              </a>
            );
          } else {
            return (
              <a
                data-bs-toggle="modal"
                data-bs-target="#up_downgradePlanModalContactSupport"
                href="#"
                className="btn btn-sm btn-soft-dark me-3 br-100"
                onClick={() => setSelectedPlan(plan)}
              >
                Downgrade to {capitalize(camelCaseToRegularCase(plan.name))}
              </a>
            );
          }
        }
      }
    } else {
      if (jobsites?.totalResults <= plan?.maxJobsites) {
        return (
          <a
            data-bs-toggle="modal"
            data-bs-target="#up_downgradePlanModal"
            href="#"
            className="btn btn-sm btn-soft-dark me-3 br-100"
            onClick={() => setSelectedPlan(plan)}
          >
            Downgrade to {capitalize(camelCaseToRegularCase(plan.name))}
          </a>
        );
      } else {
        return (
          <a
            data-bs-toggle="modal"
            data-bs-target="#up_downgradePlanModalContactSupport"
            href="#"
            className="btn btn-sm btn-soft-dark me-3 br-100"
            onClick={() => setSelectedPlan(plan)}
          >
            Downgrade to {capitalize(camelCaseToRegularCase(plan.name))}
          </a>
        );
      }
    }
  };

  const isSubscriptionRenewable = (subscriptionId) =>
    user?.isAccountBlockedDueToPaymentFailed === true &&
    user?.currentSubscriptionPlan?.name !== SUBSCRIPTION_TYPES.free &&
    subscriptionId === user?.currentSubscriptionPlan?.id;

  return (
    <Elements stripe={stripePromise}>
      <>
        <div className="content container mb-8">
          <div className="row justify-content-center">
            <div className="col-lg-12 col-12">
              {/* HEADER */}
              <div className="d-flex mb-3 mb-sm-5 align-items-center justify-content-between">
                <div>
                  <h1 className="display-3 fw-normal mb-1">Choose a plan</h1>
                </div>
                <div>
                  <div className="d-flex align-items-center">
                    {!user?.isAccountBlockedDueToPaymentFailed && (
                      <button
                        className="btn btn-sm btn-soft-dark br-100 fs-4 me-2 d-none d-sm-block"
                        onClick={() => router.push(ROUTES.account)}
                      >
                        <i className="bi bi-x-lg me-2" />
                        Cancel
                      </button>
                    )}
                    <a
                      href="#"
                      className="btn btn-soft-dark btn-icon btn-sm d-sm-none rounded-pill d-flex me-2"
                    >
                      <i className="bi bi-x-lg" />
                    </a>
                  </div>
                </div>
              </div>
              <div className="row d-flex">
                {subscriptions?.map((subscription, index, plans) => (
                  <div
                    className="col-lg-4 col-sm-6 col-12 mb-sm-0 mb-3"
                    key={subscription.id}
                  >
                    <div
                      className="card p-3 of-br border-primary h-100"
                      style={{
                        borderWidth: +(
                          user?.currentSubscriptionPlan?.id === subscription.id
                        ),
                      }}
                    >
                      <div className="border-bottom pb-4">
                        <div className="d-flex justify-content-between">
                          <h4 className="fs-3 fw-normal">
                            {capitalize(
                              camelCaseToRegularCase(subscription?.name)
                            )}
                          </h4>
                          {user?.currentSubscriptionPlan?.id ===
                            subscription.id && (
                            <p className="badge bg-primary text-intro text-uppercase br-100 lh-1">
                              Current plan
                            </p>
                          )}
                        </div>
                        <p className="fw-light">
                          <span className="display-3 fw-normal text-dark">
                            ${subscription?.price}
                          </span>
                          <br />
                          {subscription.name === SUBSCRIPTION_TYPES.free ? (
                            <span>&nbsp;</span>
                          ) : (
                            <span>per year</span>
                          )}
                        </p>
                        {/* Renew Button */}
                        {isSubscriptionRenewable(subscription.id) && (
                          <a
                            data-bs-toggle="modal"
                            data-bs-target="#up_upgradePlanModal"
                            href="#"
                            className="btn btn-sm btn-soft-primary me-3 br-100"
                            onClick={() => {
                              setAccountBlockedUpgradeModalType("renew");
                              setSelectedPlan(subscription);
                            }}
                          >
                            Renew
                          </a>
                        )}
                        {index >
                          plans.findIndex(
                            (plan) =>
                              plan.id === user?.currentSubscriptionPlan?.id
                          ) && (
                          <a
                            data-bs-toggle="modal"
                            data-bs-target="#up_upgradePlanModal"
                            href="#"
                            className="btn btn-sm btn-soft-primary me-3 br-100"
                            onClick={() => {
                              setAccountBlockedUpgradeModalType("upgrade");
                              setSelectedPlan(subscription);
                            }}
                          >
                            Upgrade to{" "}
                            {capitalize(
                              camelCaseToRegularCase(subscription.name)
                            )}
                          </a>
                        )}
                        {index <
                          plans.findIndex(
                            (plan) =>
                              plan.id === user?.currentSubscriptionPlan?.id
                          ) && <>{canDowngrade(subscription)}</>}
                      </div>
                      <div className="pt-4 pb-2">
                        <p className="fw-normal text-dark fs-5">
                          Included in plan
                        </p>
                        {subscription.featuresList?.map((feature, index) => (
                          <div
                            className={clsx(
                              "d-flex mb-2",
                              index === 0 ? "tw-font-medium" : "fw-light"
                            )}
                            key={`features-${subscription.name}-${index}`}
                          >
                            <i className="bi bi-check-circle me-2 text-primary" />{" "}
                            <span>{feature}</span>
                          </div>
                        ))}
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>

        {/* Modals */}
        <DowngradeModal selectedPlan={selectedPlan} />
        <DowngradeModalContactSupport />

        {user?.isAccountBlockedDueToPaymentFailed ? (
          <UpgradeModalDisabledAcc
            selectedPlan={selectedPlan}
            currentPlan={user?.currentSubscriptionPlan}
            subscriptionsTracking={user?.subscriptionsTracking}
            type={accountBlockedUpgradeModalType}
          />
        ) : (
          <UpgradeModal
            selectedPlan={selectedPlan}
            currentPlan={user?.currentSubscriptionPlan}
            subscriptionsTracking={user?.subscriptionsTracking}
          />
        )}

        <LoadingScreen show={subscriptionsLoading || !subscriptions?.length} />
      </>
    </Elements>
  );
}

UpgradePlan.getLayout = (page) => (
  <DashboardLayout title="Upgrade Plan - One Flow">{page}</DashboardLayout>
);
