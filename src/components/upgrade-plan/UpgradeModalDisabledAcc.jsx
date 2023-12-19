import { useEffect, useState } from "react";
import {
  BACKEND_URL,
  FIELD_REQUIRED_MESSAGE,
  ROUTES,
  SUBSCRIPTION_TYPES,
} from "@/lib/constants";
import useAuth from "@/lib/hooks/useAuth";
import useAuthHeaders from "@/lib/hooks/useAuthHeaders";
import useUpgradePlan from "@/lib/subscription/useUpgradePlan";
import useRenewPlan from "@/lib/subscription/useRenewPlan";
import useDowngradePlan from "@/lib/subscription/useDowngradePlan";
import useUpdateStripeDetails from "@/lib/users/useUpdateStripeDetails";
import useSubscriptions from "@/lib/subscription/useSubscriptions";
import {
  camelCaseToRegularCase,
  capitalize,
  removeFalsyKeys,
  formatDate,
  addDurationToDate,
} from "@/lib/utils";
import useCreateBillingSession from "@/lib/subscription/useCreateBillingSession";
import { useStripe } from "@stripe/react-stripe-js";
import { CardCvcElement } from "@stripe/react-stripe-js";
import { CardExpiryElement } from "@stripe/react-stripe-js";
import { useElements } from "@stripe/react-stripe-js";
import { CardNumberElement } from "@stripe/react-stripe-js";
import axios from "axios";
import clsx from "clsx";
import { useFormik } from "formik";
import { toast } from "react-toastify";
import { useRouter } from "next/router";

/**
 * @param {object} props
 * @param {import("@/lib/subscription/useSubscriptions").Plan} props.selectedPlan
 */
export default function UpgradeModalDisabledAcc({
  selectedPlan,
  currentPlan,
  subscriptionsTracking,
  type,
}) {
  const router = useRouter();

  const { user, refetchUserDetails } = useAuth();
  const [amountToBeChargedState, setAmountToBeChargedState] = useState(null);

  const { mutate: upgradePlan, isLoading: upgradingPlan } = useUpgradePlan();
  const { mutate: renewPlan, isLoading: renewingPlan } = useRenewPlan();

  const { mutate: downgrade, isLoading: downgrading } = useDowngradePlan();

  const {
    mutate: updateUserStripeDetails,
    isLoading: updatingUserStripeDetails,
  } = useUpdateStripeDetails();

  const { data: subscriptions, isLoading: subscriptionsLoading } =
    useSubscriptions();

  const elements = useElements();
  const stripe = useStripe();
  const authHeaders = useAuthHeaders();

  const createBillingSession = useCreateBillingSession();

  const handleUpgradePlan = () => {
    if (type === "upgrade") {
      debugger;
      upgradePlan(selectedPlan?.id, {
        onSuccess: (data) => {
          debugger;
          toast.success(data.message);
          refetchUserDetails();
          router.push(ROUTES.jobsites);
          setTimeout(() => {
            router.push(ROUTES.jobsites);
          }, 1000);
          document.querySelector("#close-upgrade-modal").click();
        },
        onError: (error) => {
          if (typeof error === "string") toast.error(error);
        },
      });
    } else if (type === "renew") {
      debugger;
      renewPlan(selectedPlan?.id, {
        onSuccess: (data) => {
          debugger;
          toast.success(data.message);
          refetchUserDetails();
          router.push(ROUTES.jobsites);
          setTimeout(() => {
            router.push(ROUTES.jobsites);
          }, 1000);
          document.querySelector("#close-upgrade-modal").click();
        },
        onError: (error) => {
          if (typeof error === "string") toast.error(error);
        },
      });
    } else {
      downgrade(selectedPlan?.id, {
        onSuccess: (data) => {
          toast.success(data.message);
          refetchUserDetails();
          router.push(ROUTES.jobsites);
          setTimeout(() => {
            router.push(ROUTES.jobsites);
          }, 1000);
          document.querySelector("#close-upgrade-modal").click();
        },
        onError: (error) => {
          if (typeof error === "string") toast.error(error);
        },
      });
    }
  };

  const determineSubscriptionQuarter = (createdAt) => {
    const startDate = new Date(createdAt);
    const currentDate = new Date();

    const differenceInMilliseconds = currentDate - startDate;
    const differenceInMonths =
      differenceInMilliseconds / (1000 * 60 * 60 * 24 * 30);

    if (differenceInMonths <= 3) return 1;
    if (differenceInMonths <= 6) return 2;
    if (differenceInMonths <= 9) return 3;
    return 4;
  };

  const calculateProratedCharge = (currentSubscription, newSubscription) => {
    const currentSubscriptionLocalDetails = subscriptionsTracking.find(
      (elem) => elem.subscribedPlan === currentSubscription.id
    );
    const currentPlanStartDate =
      currentSubscriptionLocalDetails.subscriptionStartedDate;
    const quarter = determineSubscriptionQuarter(currentPlanStartDate);
    let percentageUsed;

    switch (quarter) {
      case 1:
        percentageUsed = 0.25;
        break;
      case 2:
        percentageUsed = 0.5;
        break;
      default:
        // case 3 / 4
        percentageUsed = 0.75;
        break;
    }

    const amountToBeCharged = newSubscription.price * percentageUsed;

    return amountToBeCharged;
  };

  const getProratedAmount = async () => {
    if (type === "upgrade") {
      let amountToBeCharged;

      if (currentPlan.name === SUBSCRIPTION_TYPES.free) {
        // then return full amount of the new subscription
        amountToBeCharged = selectedPlan.price;
      } else {
        // Calculate prorated cost
        amountToBeCharged = calculateProratedCharge(currentPlan, selectedPlan);
      }

      setAmountToBeChargedState(amountToBeCharged);
    } else if (type === "renew") {
      const currentSubscriptionLocalDetails = currentPlan?.price;
      setAmountToBeChargedState(currentSubscriptionLocalDetails);
    } else {
      // 'downgrade'
      const selectedSubscriptionLocalDetails = selectedPlan?.price;
      setAmountToBeChargedState(selectedSubscriptionLocalDetails);
    }
  };

  const formik = useFormik({
    initialValues: {
      name_on_card: "",
      card_number: "",
      cvc: "",
      expiry_date: "",
    },
    validate: (values) =>
      user?.stripe?.cardBrand
        ? {}
        : removeFalsyKeys(
            Object.entries(values).reduce(
              (errors, [key, value]) => ({
                ...errors,
                [key]: !value && FIELD_REQUIRED_MESSAGE,
              }),
              {}
            )
          ),
    onSubmit: async (values) => {
      if (user?.stripe?.cardBrand) {
        const data = (
          await axios.post(
            `${BACKEND_URL}/v1/scheduledTests/createPaymentIntent?total=${encodeURIComponent(
              amountToBeChargedState
            )}`,
            null,
            {
              headers: authHeaders,
            }
          )
        ).data;

        const { error } = await stripe.confirmCardPayment(data.clientSecret, {
          payment_method: user.stripe.paymentMethodId,
        });

        if (error) {
          toast.error(error.message);
          throw error;
        }

        debugger;
        handleUpgradePlan();
        return;
      }

      const cardNumberElement = elements.getElement(CardNumberElement);

      if (!stripe || !elements) {
        return;
      }

      try {
        const data = (
          await axios.post(
            `${BACKEND_URL}/v1/scheduledTests/createPaymentIntent?total=${encodeURIComponent(
              amountToBeChargedState
            )}`,
            null,
            {
              headers: authHeaders,
            }
          )
        ).data;

        const paymentMethod = (
          await stripe.createPaymentMethod({
            type: "card",
            card: cardNumberElement,
            billing_details: {
              name: values.name_on_card,
            },
          })
        ).paymentMethod;

        const { error } = await stripe.confirmCardPayment(data.clientSecret, {
          payment_method: { card: cardNumberElement },
        });

        if (error) {
          toast.error(error.message);
          return;
        }

        debugger;
        updateUserStripeDetails(
          {
            stripe: {
              cardBrand: paymentMethod?.card.brand,
              stripeCustomerId: data?.stripeCustomerId,
              paymentMethodId: paymentMethod?.id,
              cardExpMonth: paymentMethod?.card.exp_month,
              cardExpYear: paymentMethod?.card.exp_year,
              cardLast4: paymentMethod?.card.last4,
              nameOnCard: values.name_on_card,
            },
          },
          {
            onSuccess: () => {
              refetchUserDetails().then(() => {
                debugger;
                handleUpgradePlan();
              });
            },
            onError: (error) => {
              toast.error(error.response.data.error);
            },
          }
        );
      } catch (error) {
        console.log(error);

        if (error?.response?.data.error) toast.error(error.response.data.error);
        if (error?.message) toast.error(error.message);
      }
    },
  });

  useEffect(() => {
    if (currentPlan && selectedPlan) {
      getProratedAmount();
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [currentPlan, selectedPlan]);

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
    <div
      id="up_upgradePlanModal"
      className="modal fade mx-auto"
      data-bs-backdrop="static"
      tabIndex={-1}
      role="dialog"
      aria-labelledby="up_downgradePlanModal"
      aria-hidden="true"
    >
      <form
        className="modal-dialog modal-dialog-centered modal-sm mx-auto"
        role="document"
        style={{ width: "23rem" }}
        onSubmit={formik.handleSubmit}
      >
        <div className="modal-content text-start">
          <div
            className="position-absolute"
            style={{ right: "1.5rem", top: "1.5rem" }}
          >
            <button
              type="button"
              className="btn-close"
              data-bs-dismiss="modal"
              aria-label="Close"
              id="close-upgrade-modal"
            />
          </div>
          <div className="pt-4 ps-4">
            <h2 className="fs-1 fw-normal text-start">
              {type === "upgrade" ? (
                <>
                  {capitalize(camelCaseToRegularCase(selectedPlan?.name))}{" "}
                  (yearly)
                </>
              ) : type === "renew" ? (
                "Renew Plan"
              ) : (
                "Downgrade Plan"
              )}
            </h2>
          </div>
          <div className="modal-body text-start">
            {type === "upgrade" ? (
              <div className="border-bottom pb-1">
                <p className="mb-0 text-intro fs-5">Due today</p>
                <p className="fw-normal text-dark">
                  <span className="display-3 fw-normal text-dark">
                    {amountToBeChargedState &&
                      currentPlan &&
                      selectedPlan &&
                      `$${amountToBeChargedState.toFixed(2)}`}
                  </span>
                  USD
                </p>
                <p className="fw-light text-dark">
                  Then ${selectedPlan?.price} USD per year.
                  <br /> Next payment{" "}
                  {formatDate(addDurationToDate(new Date(), 1, "years"))}
                </p>
              </div>
            ) : (
              <div className="border-bottom pb-1">
                <p className="mb-0 text-intro fs-5">Due today</p>
                <p className="fw-normal text-dark">
                  <span className="display-3 fw-normal text-dark">
                    {amountToBeChargedState &&
                      currentPlan &&
                      selectedPlan &&
                      `$${amountToBeChargedState.toFixed(2)}`}
                  </span>
                  USD
                </p>
                <p className="fw-light text-dark">
                  Then ${selectedPlan?.price} USD per year.
                  <br /> Next payment{" "}
                  {formatDate(addDurationToDate(new Date(), 1, "years"))}
                </p>
              </div>
            )}
            <div className="row d-flex mt-4">
              <div className="mb-3">
                <input
                  type="text"
                  className={clsx(
                    "form-control",
                    formik.errors.name_on_card &&
                      formik.touched.name_on_card &&
                      "is-invalid"
                  )}
                  placeholder="Name on card"
                  style={{ paddingBlock: "0.78rem" }}
                  {...formik.getFieldProps("name_on_card")}
                />
                <span className="invalid-feedback">
                  {formik.errors.name_on_card}
                </span>
              </div>
              <div className="mb-3">
                <CardNumberElement
                  className={clsx(
                    "form-control py-3",
                    formik.errors.card_number &&
                      formik.touched.card_number &&
                      "is-invalid"
                  )}
                  onChange={(element) =>
                    formik.setFieldValue(
                      "card_number",
                      !element.empty && element.complete
                    )
                  }
                />
                <span className="invalid-feedback">
                  {formik.errors.card_number}
                </span>
              </div>
              <div className="mb-3">
                <CardExpiryElement
                  className={clsx(
                    "form-control py-3",
                    formik.errors.expiry_date &&
                      formik.touched.expiry_date &&
                      "is-invalid"
                  )}
                  onChange={(element) =>
                    formik.setFieldValue(
                      "expiry_date",
                      !element.empty && element.complete
                    )
                  }
                />
                <span className="invalid-feedback">
                  {formik.errors.expiry_date}
                </span>
              </div>
              <div className="mb-3">
                <CardCvcElement
                  className={clsx(
                    "form-control py-3",
                    formik.errors.cvc && formik.touched.cvc && "is-invalid"
                  )}
                  onChange={(element) =>
                    formik.setFieldValue(
                      "cvc",
                      !element.empty && element.complete
                    )
                  }
                />
                <span className="invalid-feedback">{formik.errors.cvc}</span>
              </div>
            </div>
          </div>
          <div className="modal-footer justify-content-center p-3">
            <button
              type="button"
              className="btn btn-light btn-sm of-br"
              data-bs-dismiss="modal"
            >
              Cancel
            </button>
            <button
              type="submit"
              className="btn btn-primary btn-sm of-br"
              disabled={
                upgradingPlan ||
                renewingPlan ||
                downgrading ||
                updatingUserStripeDetails
              }
            >
              Confirm
            </button>
          </div>
        </div>
      </form>
    </div>
  );
}
