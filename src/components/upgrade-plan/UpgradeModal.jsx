import { BACKEND_URL, FIELD_REQUIRED_MESSAGE } from "@/lib/constants";
import useAuth from "@/lib/hooks/useAuth";
import useAuthHeaders from "@/lib/hooks/useAuthHeaders";
import useUpgradePlan from "@/lib/subscription/useUpgradePlan";
import useUpdateContactDetails from "@/lib/users/useUpdateContactDetails";
import {
  camelCaseToRegularCase,
  capitalize,
  removeFalsyKeys,
} from "@/lib/utils";
import { useStripe } from "@stripe/react-stripe-js";
import { CardCvcElement } from "@stripe/react-stripe-js";
import { CardExpiryElement } from "@stripe/react-stripe-js";
import { useElements } from "@stripe/react-stripe-js";
import { CardNumberElement } from "@stripe/react-stripe-js";
import axios from "axios";
import clsx from "clsx";
import { useFormik } from "formik";
import { toast } from "react-toastify";

/**
 * @param {object} props
 * @param {import("@/lib/subscription/useSubscriptions").Plan} props.selectedPlan
 */
export default function UpgradeModal({ selectedPlan }) {
  const { user, refetchUserDetails } = useAuth();

  const { mutate: upgradePlan, isLoading: upgradingPlan } = useUpgradePlan();

  const { mutate: updateUserDetails, isLoading: updatingUserDetails } =
    useUpdateContactDetails();

  const elements = useElements();
  const stripe = useStripe();
  const authHeaders = useAuthHeaders();

  const handleUpgradePlan = () => {
    upgradePlan(selectedPlan?.id, {
      onSuccess: (data) => {
        toast.success(data.message);
        refetchUserDetails();
        document.querySelector("#close-upgrade-modal").click();
      },
      onError: (error) => {
        if (typeof error === "string") toast.error(error);
      },
    });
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
    onSubmit: async () => {
      if (user?.stripe?.cardBrand) {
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
              selectedPlan.dueToday + selectedPlan.tax
            )}`,
            null,
            {
              headers: authHeaders,
            }
          )
        ).data;

        debugger;

        const paymentMethod = (
          await stripe.createPaymentMethod({
            type: "card",
            card: cardNumberElement,
          })
        ).paymentMethod;

        const { error } = await stripe.confirmCardPayment(data.clientSecret, {
          payment_method: { card: cardNumberElement },
        });

        if (error) {
          throw error;
        }

        await updateUserDetails(
          {
            stripe: {
              cardBrand: paymentMethod?.card.brand,
              stripeCustomerId: data?.stripeCustomerId,
              paymentMethodId: paymentMethod?.id,
              cardExpMonth: paymentMethod?.card.exp_month,
              cardExpYear: paymentMethod?.card.exp_year,
              cardLast4: paymentMethod?.card.last4,
            },
          },
          {
            onSuccess: () => {
              refetchUserDetails().then(() => {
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
              {capitalize(camelCaseToRegularCase(selectedPlan?.name))} (yearly)
            </h2>
          </div>
          <div className="modal-body text-start">
            <div className="border-bottom pb-1">
              <p className="mb-0 text-intro fs-5">Due today</p>
              <p className="fw-normal text-dark">
                <span className="display-3 fw-normal text-dark">
                  ${(selectedPlan?.dueToday + selectedPlan?.tax).toFixed(2)}{" "}
                </span>
                USD
              </p>
              <p className="fw-light text-dark">
                Then ${selectedPlan?.price} USD per year.
                <br /> Next payment 27 September, 2024
              </p>
            </div>
            {user?.stripe?.cardBrand ? (
              <div className="pt-3">
                <p className="mb-0 text-intro fs-5">Payment Method</p>
                <div className="d-flex align-items-center justify-content-between">
                  <p className="fw-light text-dark mb-0">
                    {user.stripe.cardBrand} ****{user.stripe.cardLast4}
                  </p>
                  <a href="#">Change</a>
                </div>
              </div>
            ) : (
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
            )}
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
              disabled={upgradingPlan || updatingUserDetails}
            >
              Confirm
            </button>
          </div>
        </div>
      </form>
    </div>
  );
}
