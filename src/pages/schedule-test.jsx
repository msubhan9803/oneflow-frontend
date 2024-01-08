// lib
import {
  FIELD_REQUIRED_MESSAGE,
  PAYMENT_TERMS_VALUES,
  ROUTES,
  YES_NO_ANSWERS,
  stripePublishableKey,
  BACKEND_URL,
  MAX_BACKFLOWS,
} from "@/lib/constants";
import { toast } from "react-toastify";
import { useEffect } from "react";

// stripe
import { loadStripe } from "@stripe/stripe-js";
import {
  Elements,
  CardCvcElement,
  CardNumberElement,
  CardExpiryElement,
  useStripe,
  useElements,
} from "@stripe/react-stripe-js";

// components
import Link from "next/link";
import Flatpickr from "react-flatpickr";
import ReactInputMask from "react-input-mask";
import DashboardLayout from "@/components/layout/dashboard";
import LoadingScreen from "@/components/shared/LoadingScreenScheduleTest";
import Select from "react-select";

// lib
import axios from "axios";
import * as Yup from "yup";

// utils
import {
  createSubmitFunction,
  formatDate,
  formatDateToMMDDYYYY,
  isWithinRushFeeLimit,
  isWithinWorkingHours,
  omit,
  sum,
} from "@/lib/utils";
import clsx from "clsx";

// hooks
import { useState } from "react";
import { useFormik } from "formik";
// import useCountries from "@/lib/settings/useCountries";
import useAuth from "@/lib/hooks/useAuth";
import { useRouter } from "next/router";
import useScheduleTest from "@/lib/tests/useScheduleATest";
import useAuthHeaders from "@/lib/hooks/useAuthHeaders";
import useJobsites from "@/lib/jobsite/useJobsites";
import useTimeSlots from "@/lib/settings/useTimeSlots";
import useAllSettings from "@/lib/settings/useAllSettings";
import useRequests from "@/lib/tests/useRequests";
import useBackendCalculations from "@/lib/tests/useBackendCalculations";
import Tooltip from "@/components/shared/Tooltip";
import useLogActivity from "@/lib/activity-log/useLogActivity";

const stripePromise = loadStripe(stripePublishableKey);

export default function ScheduleTest() {
  return (
    <>
      <div className="content container">
        <div className="row justify-content-center">
          <div className="col-lg-12 col-12">
            {/* HEADER */}
            <div className="d-flex mb-3 mb-sm-5 align-items-center justify-content-between">
              <div>
                <h1 className="display-3 fw-normal mb-1">Schedule a test</h1>
                <p className="fs-3 fw-light text-gray-700">
                  Enter the details below.
                </p>
              </div>
            </div>
            <Elements stripe={stripePromise}>
              <ScheduleTestForm />
            </Elements>
          </div>
        </div>
      </div>
    </>
  );
}

function ScheduleTestForm() {
  const router = useRouter();
  const requiredStringSchema = Yup.string().required(FIELD_REQUIRED_MESSAGE);
  const yesNoSchema = Yup.string()
    .oneOf(Object.keys(YES_NO_ANSWERS), requiredStringSchema)
    .required(FIELD_REQUIRED_MESSAGE);
  const { data: jobsites } = useJobsites({
    limit: 500,
    populate: "county",
  });
  const { data: timeSlots } = useTimeSlots();
  const { data: settings } = useAllSettings();
  // const { data: countries } = useCountries();
  const { user } = useAuth();
  const { mutate: scheduleTest, isLoading } = useScheduleTest();
  const [loading, setLoading] = useState(false);

  const { refetch: refetchRequests } = useRequests();

  const stripe = useStripe();
  const elements = useElements();
  const authHeaders = useAuthHeaders();

  // const logActivity = useLogActivity();

  /**
   * @type {{title: string, questions: {label: string, valueKey: string, options: {}}[]}}
   */
  const ACCESSIBILITY_QUESTIONS = [
    {
      title: "Accessibility details",
      questions: [
        {
          label: "Any locked backflows?",
          valueKey: "anyLockedBackflows",
          options: YES_NO_ANSWERS,
          schema: yesNoSchema,
        },
        {
          label: "Any backflows requiring onsite staff to access?",
          valueKey: "anyLockedBackflowRequiringOnsiteStaff",
          options: YES_NO_ANSWERS,
          schema: yesNoSchema,
        },
        {
          label: "Are you testing a fire line?",
          valueKey: "isFireLineTest",
          options: YES_NO_ANSWERS,
          schema: yesNoSchema,
        },
        {
          label: "Is there an alarm?",
          valueKey: "isAlarm",
          options: YES_NO_ANSWERS,
          schema: Yup.string().test(
            "required",
            FIELD_REQUIRED_MESSAGE,
            (value, context) =>
              context.parent.isFireLineTest !== YES_NO_ANSWERS.yes ||
              value === YES_NO_ANSWERS.yes ||
              value === YES_NO_ANSWERS.no ||
              value === YES_NO_ANSWERS.not_sure
          ),
          show: (values) => values.isFireLineTest === YES_NO_ANSWERS.yes,
        },
        {
          label: "Do you know how to put it into test mode?",
          valueKey: "isTestMode",
          options: YES_NO_ANSWERS,
          schema: Yup.string().test(
            "required",
            FIELD_REQUIRED_MESSAGE,
            (value, context) =>
              context.parent.isAlarm !== YES_NO_ANSWERS.yes ||
              value === YES_NO_ANSWERS.yes ||
              value === YES_NO_ANSWERS.no ||
              value === YES_NO_ANSWERS.not_sure
          ),

          show: (values) => values.isAlarm === YES_NO_ANSWERS.yes,
        },
      ],
    },
  ];

  const questionsToInitialValues = (questionGroups) => {
    const questions = questionGroups
      .map((questionGroup) => questionGroup.questions)
      .flat();

    return questions.reduce(
      (acc, question) => ({
        ...acc,
        [question.valueKey]: "",
      }),
      {}
    );
  };

  const questionsToSchemas = (questionGroups) => {
    const questions = questionGroups
      .map((questionGroup) => questionGroup.questions)
      .flat();

    return questions.reduce(
      (acc, question) => ({
        ...acc,
        [question.valueKey]: question.schema,
      }),
      {}
    );
  };

  const questionsToAnswers = (questionGroups, values) => {
    const questions = questionGroups
      .map((questionGroup) => questionGroup.questions)
      .flat();

    return questions.reduce(
      (acc, question) => ({
        ...acc,
        [question.valueKey]: values[question.valueKey],
      }),
      {}
    );
  };

  const formik = useFormik({
    validateOnChange: false,
    initialValues: {
      contact_name: "",
      phone: "",
      email_address: "",
      jobsite: null,
      date: "",
      time: "",
      quantity: 0,
      isSiteSurvey: false,
      report: null,
      new_installation: "",
      ...questionsToInitialValues(ACCESSIBILITY_QUESTIONS),
      fire_alarm_consent: false,
      accessibility: "",
      additional_instructions: "",
      country: "",
      zip_code: "",
      name_on_card: "",
      card_number: false,
      expiry_date: false,
      cvc: false,
      terms_and_conditions: false,
    },
    validationSchema: Yup.object().shape({
      contact_name: requiredStringSchema,
      phone: Yup.string()
        .matches(/\(\d{3}\) \d{3}-\d{4}/, "Phone Number is incorrect.")
        .required(FIELD_REQUIRED_MESSAGE),
      email_address: Yup.string()
        .email("Invalid email.")
        .required(FIELD_REQUIRED_MESSAGE),
      jobsite: Yup.object().required(FIELD_REQUIRED_MESSAGE),
      date: Yup.date()
        .required(FIELD_REQUIRED_MESSAGE)
        .min(new Date(), "Date must be today or in the future."),
      time: requiredStringSchema,
      quantity: Yup.number()
        .min(1, "Quantity must be at least 1.")
        .max(MAX_BACKFLOWS, `Quantity must be less than ${MAX_BACKFLOWS + 1}.`)
        .required(FIELD_REQUIRED_MESSAGE),
      // report: Yup.mixed().required(FIELD_REQUIRED_MESSAGE),
      new_installation: requiredStringSchema.oneOf(
        [YES_NO_ANSWERS.yes, YES_NO_ANSWERS.no],
        FIELD_REQUIRED_MESSAGE
      ),
      ...questionsToSchemas(ACCESSIBILITY_QUESTIONS),
      fire_alarm_consent: Yup.bool().test(
        "required",
        FIELD_REQUIRED_MESSAGE,
        (value, context) => {
          return context.parent.isAlarm !== "yes" || value === true;
        }
      ),
      additional_instructions: Yup.string(),
      terms_and_conditions: Yup.bool()
        .oneOf([true], "You must accept the terms and conditions")
        .required("You must accept the terms and conditions"),
    }),
    validate: async (values) => {
      let errors = {};

      const requiredFields = [
        "name_on_card",
        // "country",
        // "zip_code",
        "card_number",
        "expiry_date",
        "cvc",
      ];

      if (!user.isNetPaymentTermRequired) {
        requiredFields.forEach((field) => {
          if (!values[field]) {
            errors[field] = FIELD_REQUIRED_MESSAGE;
          }
        });
      }

      return errors;
    },
    onSubmit: async (values) => {
      const total = getTotalCost();
      const cardNumberElement = elements.getElement(CardNumberElement);

      if (!stripe || !elements) {
        return;
      }

      setLoading(true);

      try {
        let paymentMethod, paymentIntent, data;

        if (!user.isNetPaymentTermRequired && total > 0) {
          data = (
            await axios.post(
              `${BACKEND_URL}/v1/scheduledTests/createPaymentIntent?total=${encodeURIComponent(
                total
              )}`,
              null,
              {
                headers: authHeaders,
              }
            )
          ).data;

          paymentMethod = (
            await stripe.createPaymentMethod({
              type: "card",
              card: cardNumberElement,
              billing_details: {
                name: values.name_on_card,
              },
            })
          ).paymentMethod;

          const { paymentIntent: intent, error } =
            await stripe.confirmCardPayment(data.clientSecret, {
              payment_method: { card: cardNumberElement },
            });

          paymentIntent = intent;

          if (error) {
<<<<<<< HEAD
            logActivity({
              createdByUser: user._id ?? user.id,
              actionType: "scheduled_test_creation_error",
              actionDetails: "Payment failed.",
              actionDetailObject: {
                error,
                intent,
                paymentMethod,
                scheduleTestData: values,
              },
            });
=======
            await axios.post(
              `${BACKEND_URL}/v1/activityLogs/createActivityLog`,
              JSON.stringify({
                createdByUser: user._id ?? user.id,
                actionType: "scheduled_test_creation_error",
                actionDetails: "Payment failed.",
                actionDetailObject: {
                  error,
                  intent: intent || {},
                  paymentMethod,
                  scheduleTestData: values,
                },
              }),
              {
                headers: { ...authHeaders, "Content-Type": "application/json" },
              }
            );

>>>>>>> c2b4b9778aa3eafc6e400b7f406eeb0d77ee3540
            toast.error(error.message);
            console.log("payment_error", error);
            setLoading(false);
            return;
          }
        }

        scheduleTest(
          {
            ...cost_summary,
            remainingCredit: getRemainingCredit(),
            jobsiteId: values.jobsite.value,
            primaryContactName: values.contact_name,
            phoneNumber: values.phone,
            email: values.email_address,
            scheduledDate: values.date,
            preferredScheduledTime: values.time,
            numberOfBackflows: values.quantity,
            newInstallationOrReplacement:
              values.new_installation === YES_NO_ANSWERS.yes,
            ...questionsToAnswers(ACCESSIBILITY_QUESTIONS, values),
            fireAlarmConsent: values.fire_alarm_consent,
            isSiteSurvey: values.isSiteSurvey,
            additionalInstructions: values.additional_instructions,
            file: values.report,
            total,
            // country: values.country,
            // zipCode: values.zip_code,
            stripeCustomerId: data?.stripeCustomerId,
            paymentMethodId: paymentMethod?.id,
            nameOnCard: values.name_on_card,
            cardBrand: paymentMethod?.card.brand,
            cardExpMonth: paymentMethod?.card.exp_month,
            cardExpYear: paymentMethod?.card.exp_year,
            cardLast4: paymentMethod?.card.last4,
            paymentIntentId: paymentIntent?.id,
            paymentIntentAmount: paymentIntent?.amount,
            paymentIntentCurrency: paymentIntent?.currency,
          },
          {
            onSuccess: async (res) => {
              formik.resetForm();
              await refetchRequests();
              setLoading(false);
              router.push(
                ROUTES.request_confirmation +
                  `?id=${res?.data?.serviceConfirmationNumber}`
              );
            },
            onError: (error) => {
              toast.error(error.response.data.error);
              setLoading(false);
            },
          }
        );
      } catch (error) {
        setLoading(false);
        console.log(error);
      } finally {
      }
    },
  });

  const {
    data: backendCalculations,
    isLoading: isLoadingBackendCalculations,
    isFetching: isFetchingBackendCalculations,
  } = useBackendCalculations(
    formik.values.jobsite?.value,
    formik.values.quantity
  );

  const {
    data: { ratePerBackflowTest: tripFeeCost },
  } = useBackendCalculations(formik.values.jobsite?.value, 1);

  const creditPoints = user?.creditPoint || 0;

  const isTimeOutOfWorkingHours =
    formik.values.time && !isWithinWorkingHours(formik.values.time);

  const isDateWithinRushFeeLimit =
    formik.values.date && isWithinRushFeeLimit(formik.values.date);

  const doesRushFeeApply = isTimeOutOfWorkingHours || isDateWithinRushFeeLimit;

  const cost_summary = {
    backflowTestFee:
      (backendCalculations?.ratePerBackflowTest || 0) * formik.values.quantity,
    rushFee: Number(doesRushFeeApply) * settings?.rushFee ?? 0,
    tax: 0,
    serviceFee: 0,
  };

  const getTotalCost = () =>
    Math.max(sum(Object.values(cost_summary)) - creditPoints, 0);

  const getRemainingCredit = () =>
    Math.max(creditPoints - sum(Object.values(cost_summary)), 0);

  useEffect(() => {
    if (formik.values.isSiteSurvey) {
      formik.setFieldValue("quantity", 1);
    }

    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [formik.values]);

  /**
   * Handles the auto-fill event.
   *
   * @param {InputEvent} event - The event object.
   */
  const handleAutoFill = (event) => {
    if (event.target.checked) {
      formik.setFieldValue("contact_name", user.fullName ?? "");
      formik.setFieldValue("phone", user.phoneNumber ?? "");
      formik.setFieldValue("email_address", user.email ?? "");
    } else {
      formik.setFieldValue("contact_name", "");
      formik.setFieldValue("phone", "");
      formik.setFieldValue("email_address", "");
    }
  };

  return (
    <form
      id="scheduleTestForm"
      className="mb-10 js-validate needs-validation"
      onSubmit={createSubmitFunction(formik)}
    >
      {/*  1 CONTACT DETAILS */}
      <div className="col-12">
        <div className="card mb-7 of-br">
          {/* Header */}
          <div className="card-body">
            <div className="d-flex align-items-center mb-5">
              <span className="section-number me-3 bg-soft-primary p-3">1</span>
              <p className="fs-2 mb-0 text-dark fw-normal">Contact details</p>
            </div>
            {/* PRIMARY CONTACT NAME  */}
            <div className="row d-flex">
              <div className="col-sm-4 col-12">
                <div className="form-floating mb-4">
                  <input
                    type="text"
                    name="Primary contact name"
                    className={clsx(
                      "form-control",
                      formik.errors.contact_name &&
                        formik.touched.contact_name &&
                        "is-invalid"
                    )}
                    id="st_primaryContact"
                    placeholder="Primary contact name"
                    {...formik.getFieldProps("contact_name")}
                  />
                  <label htmlFor="st_primaryContact">
                    Primary contact name
                  </label>
                  <span className="invalid-feedback">
                    {formik.errors.contact_name}
                  </span>
                </div>
              </div>
              {/* PHONE */}
              <div className="col-sm-4 col-12">
                <div className="form-floating mb-4">
                  <ReactInputMask
                    mask={"(999) 999-9999"}
                    maskChar=" "
                    {...formik.getFieldProps("phone")}
                  >
                    {(inputProps) => (
                      <input
                        type="tel"
                        name="Phone"
                        className={clsx(
                          "form-control phone-mask",
                          formik.errors.phone &&
                            formik.touched.phone &&
                            "is-invalid"
                        )}
                        id="phone"
                        placeholder="Phone"
                        {...inputProps}
                      />
                    )}
                  </ReactInputMask>
                  <label htmlFor="phone">Phone</label>
                  <span className="invalid-feedback">
                    {formik.errors.phone}
                  </span>
                </div>
              </div>
              {/* EMAIL */}
              <div className="col-sm-4 col-12">
                <div className="form-floating mb-4">
                  <input
                    type="text"
                    name="Email address"
                    className={clsx(
                      "form-control",
                      formik.errors.email_address &&
                        formik.touched.email_address &&
                        "is-invalid"
                    )}
                    id="st_emailAdress"
                    placeholder="Email"
                    {...formik.getFieldProps("email_address")}
                  />
                  <label htmlFor="st_emailAdress">Email address</label>
                  <span className="invalid-feedback">
                    {formik.errors.email_address}
                  </span>
                </div>
              </div>
              {/* Site Survey Checkbox */}
              <div class="ms-3 form-check">
                <input
                  type="checkbox"
                  id="autoFill"
                  className="form-check-input"
                  style={{ width: "1.25rem", height: "1.25rem" }}
                  onChange={handleAutoFill}
                />

                <label
                  className="form-check-label fs-6 fw-light ms-2 text-gray-800"
                  htmlFor="autoFill"
                >
                  Autofill contact details
                </label>
              </div>
            </div>
          </div>
          {/* End Header */}
        </div>
      </div>
      {/* 2 SERVICE DETAILS */}
      <div className="col-12">
        <div id="service-details" className="card mb-7 of-br">
          {/* CARD BODY */}
          <div className="card-body">
            <div className="d-flex align-items-center mb-5">
              <span className="section-number me-3 bg-soft-primary p-3">2</span>
              <p className="fs-2 mb-0 text-dark fw-normal">Service details</p>
            </div>
            <div className="row mb-4">
              <div className="">
                <div className="tom-select-custom">
                  {/* <label
                    htmlFor="sr_selectEmails"
                    className="text-intro text-uppercase text-dark mb-2"
                  >
                    Jobsite
                  </label> */}
                  <label className="d-flex">
                    <Select
                      className={clsx(
                        "form-control",
                        formik.touched.jobsite &&
                          formik.errors.jobsite &&
                          "is-invalid"
                      )}
                      placeholder="Jobsite"
                      options={jobsites?.results?.map((jobsite) => ({
                        label: jobsite.name,
                        value: jobsite.id,
                      }))}
                      styles={{
                        control: () => ({
                          display: "flex",
                          backgroundColor: "transparent",
                          border: "none !important",
                          outline: "none !important",
                          ":focus": {},
                        }),
                        container: (base, state) => ({
                          ...base,
                          borderColor: state.isFocused ? "#25b300" : undefined,
                        }),
                        menu: (base, state) => ({
                          ...base,
                          transform: "translateX(-15px)",
                        }),
                      }}
                      onChange={(value) =>
                        formik.setFieldValue("jobsite", value)
                      }
                      {...omit(formik.getFieldProps("jobsite"), ["onChange"])}
                    />
                  </label>
                  <p
                    className={clsx(
                      "invalid-feedback",
                      formik.errors.jobsite && formik.touched.jobsite
                        ? "d-block"
                        : "d-none"
                    )}
                  >
                    {formik.errors.jobsite}
                  </p>
                </div>
                <div className="mt-2 text-end">
                  <Link
                    href={ROUTES.add_jobsite}
                    className="text-uppercase fs-6"
                  >
                    <i className="bi bi-plus-circle-fill me-1" /> Add a Jobsite
                  </Link>
                </div>
              </div>
            </div>
            <div className="row d-flex">
              {/* SERVICE REQUEST DATE*/}
              <div className="col-sm-6 col-12 mb-4">
                <Flatpickr
                  name="Service request date"
                  className={clsx(
                    "form-control form-control-standard",
                    formik.errors.date && formik.touched.date && "is-invalid"
                  )}
                  placeholder="Select date..."
                  render={(props, ref) => (
                    <span ref={ref} {...props}>
                      {formatDateToMMDDYYYY(props.value) || props.placeholder}
                    </span>
                  )}
                  value={formik.values.date}
                  onChange={([date]) => {
                    formik.setFieldValue("date", date);
                  }}
                  options={{
                    disableMobile: true,
                  }}
                />
                <span className="invalid-feedback">{formik.errors.date}</span>
              </div>
              {/* PREFERRED TIME WINDOW */}
              <div className="col-sm-6 col-12 mb-4">
                <div className="form-floating">
                  <select
                    type="text"
                    name="Arrival Window"
                    className={clsx(
                      "form-control time",
                      formik.errors.time && formik.touched.time && "is-invalid"
                    )}
                    id="st_serviceRequestTime"
                    {...formik.getFieldProps("time")}
                  >
                    <option value="" disabled>
                      Select preferred time
                    </option>
                    {timeSlots?.map((slot) => (
                      <option key={slot} value={slot}>
                        {slot}
                      </option>
                    ))}
                  </select>
                  <label htmlFor="st_serviceRequestTime">Arrival Window</label>
                  <span className="invalid-feedback">{formik.errors.time}</span>
                </div>
              </div>
            </div>
            <div className="row d-flex">
              {/* NO. OF BACKFLOWS */}
              <div className="col-sm-6 col-12 mb-4">
                {!formik.values.isSiteSurvey && (
                  <>
                    {/* Quantity */}
                    <div className="quantity-counter">
                      <div className="js-quantity-counter row align-items-center">
                        <div className="col">
                          <span className="d-block small">
                            How many backflows are you testing?
                          </span>
                          <input
                            className={clsx(
                              "js-result form-control form-control-quantity-counter",
                              formik.errors.quantity &&
                                formik.touched.quantity &&
                                "is-invalid"
                            )}
                            type="number"
                            {...formik.getFieldProps("quantity")}
                          />
                        </div>
                        {/* End Col */}
                        <div className="col-auto">
                          <button
                            className="js-minus btn btn-outline-secondary btn-xs btn-icon rounded-circle me-1"
                            onClick={() =>
                              formik.setFieldValue(
                                "quantity",
                                Math.max((formik.values.quantity || 0) - 1, 1)
                              )
                            }
                            type="button"
                          >
                            <i className="bi bi-dash-lg" />
                          </button>
                          <button
                            className="js-plus btn btn-outline-secondary btn-xs btn-icon rounded-circle"
                            onClick={() =>
                              formik.setFieldValue(
                                "quantity",
                                Math.min(
                                  (formik.values.quantity || 0) + 1,
                                  MAX_BACKFLOWS
                                )
                              )
                            }
                            type="button"
                          >
                            <i className="bi bi-plus-lg" />
                          </button>
                        </div>
                        {/* End Col */}
                      </div>
                      {/* End Row */}
                    </div>
                    <span
                      className={clsx(
                        "invalid-feedback",
                        formik.errors.quantity &&
                          formik.touched.quantity &&
                          "d-block"
                      )}
                    >
                      {formik.errors.quantity}
                    </span>
                    {/* End Quantity */}
                  </>
                )}

                {/* Site Survey Checkbox */}
                <div class="form-check mb-3 mt-4">
                  <input
                    type="checkbox"
                    id="isSiteSurvey"
                    className="form-check-input"
                    style={{ width: "1.25rem", height: "1.25rem" }}
                    {...formik.getFieldProps("isSiteSurvey")}
                  />

                  <label
                    className="form-check-label fs-6 fw-light ms-2 text-gray-800"
                    htmlFor="isSiteSurvey"
                  >
                    I don&apos;t have any reports or knowledge of the no. of
                    backflows at this jobsite. This is for a site survey.
                  </label>
                </div>
              </div>
              {/* UPLOAD REPORT */}
              <div className="col-sm-6 col-12 mb-4">
                <div className="d-flex align-items-center">
                  <label
                    htmlFor="st_attachReport"
                    className="form-label text-small text-uppercase"
                  >
                    Attach Report
                  </label>
                  <input
                    className={clsx(
                      "form-control form-control-standard",
                      formik.errors.report &&
                        formik.touched.report &&
                        "is-invalid"
                    )}
                    type="file"
                    accept=".pdf,.png,.jpg"
                    id="st_attachReport"
                    onChange={(event) => {
                      formik.setFieldValue("report", event.target.files[0]);
                    }}
                  />
                </div>
                <span
                  className={clsx(
                    "invalid-feedback",
                    formik.errors.report && formik.touched.report && "d-block"
                  )}
                >
                  {formik.errors.report}
                </span>
              </div>
            </div>
            <div className="row d-flex">
              {/* NEW INSTALLATION? */}
              <div className="col-12 mb-4">
                <p className="text-gray-800">New installation/replacement?</p>
                <div>
                  <div className="form-check form-check-inline">
                    <input
                      type="radio"
                      id="newInstallation1"
                      className="form-check-input"
                      name="newInstallation"
                      checked={
                        formik.values.new_installation === YES_NO_ANSWERS.yes
                      }
                      onChange={() =>
                        formik.setFieldValue(
                          "new_installation",
                          YES_NO_ANSWERS.yes
                        )
                      }
                    />
                    <label
                      className="form-check-label accessibility"
                      htmlFor="newInstallation1"
                    >
                      Yes
                    </label>
                  </div>
                  {/* End Form Check */}
                  {/* Form Check */}
                  <div className="form-check form-check-inline">
                    <input
                      type="radio"
                      id="newInstallation2"
                      className="form-check-input indeterminate-checkbox"
                      name="newInstallation"
                      checked={
                        formik.values.new_installation === YES_NO_ANSWERS.no
                      }
                      onChange={() =>
                        formik.setFieldValue(
                          "new_installation",
                          YES_NO_ANSWERS.no
                        )
                      }
                    />
                    <label
                      className="form-check-label accessibility"
                      htmlFor="newInstallation2"
                    >
                      No
                    </label>
                  </div>
                  <span
                    className={clsx(
                      "invalid-feedback",
                      formik.errors.new_installation &&
                        formik.touched.new_installation &&
                        "d-block"
                    )}
                  >
                    {formik.errors.new_installation}
                  </span>
                </div>
                {/* End Form Check */}
              </div>
            </div>
            {ACCESSIBILITY_QUESTIONS.map(({ title, questions }) => (
              <>
                <span className="divider-start text-dark h3 fw-light mb-4 py-3">
                  {title}
                </span>
                {questions.map(
                  ({ label, valueKey, show }) =>
                    (!show || show?.(formik.values)) && (
                      <Question
                        key={valueKey}
                        label={label}
                        valueKey={valueKey}
                        formik={formik}
                      />
                    )
                )}
              </>
            ))}

            {formik.values.isAlarm === YES_NO_ANSWERS.yes && (
              <div className="col-12">
                <div className="form-check mb-3">
                  <input
                    type="checkbox"
                    id="fire_alarm_consent"
                    className={clsx(
                      "form-check-input",
                      formik.errors.fire_alarm_consent &&
                        formik.touched.fire_alarm_consent &&
                        "is-invalid"
                    )}
                    value={formik.values.fire_alarm_consent}
                    onChange={(event) =>
                      formik.setFieldValue(
                        "fire_alarm_consent",
                        event.target.checked
                      )
                    }
                  />
                  <label
                    className="form-check-label fs-5 fw-light"
                    htmlFor="fire_alarm_consent"
                  >
                    I understand that the fire line needs to be placed in test
                    mode for a minimum of 4 hours starting at the beginning of
                    the arrival window. I am responsible for any alarms that are
                    triggered and I have already called my alarm company to have
                    them place the fire line in test mode.
                  </label>
                  <div className="invalid-feedback">
                    {formik.errors.fire_alarm_consent}
                  </div>
                </div>
              </div>
            )}

            {/* ACCESSIBILITY QUESTIONS */}
            <span className="divider-start text-dark h3 fw-light mb-4 py-3">
              Additional instructions
            </span>
            <div className="form-floating">
              <textarea
                name="Additional details"
                className="form-control"
                placeholder="Enter details here..."
                id="of_additionalDetails"
                style={{ height: 100 }}
                {...formik.getFieldProps("additional_instructions")}
              />
              <label htmlFor="of_additionalDetails">
                Enter details here...
              </label>
            </div>
          </div>
          {/* END CARD BODY */}
        </div>
      </div>
      {/*  3 PAYMENT DETAILS DETAILS */}
      <div className="col-12">
        <div className="card mb-4 of-br">
          {/* Header */}
          <div className="card-body">
            <div className="d-flex align-items-center mb-5">
              <span className="section-number me-3 bg-soft-primary p-3">3</span>
              <p className="fs-2 mb-0 text-dark fw-normal">Payment details</p>
            </div>
            {/* CARD DETAILS  */}
            {!user.isNetPaymentTermRequired && (
              <div className="row d-flex">
                <div className="col-sm-6 col-12 mb-4">
                  <label className="form-label">Name on card</label>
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
                <div className="col-sm-6 col-12 mb-4">
                  <label className="form-label">Card number</label>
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
                <div className="col-sm-6 col-12 mb-4">
                  <label className="form-label">Expiry date</label>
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
                <div className="col-sm-6 col-12 mb-4">
                  <label className="form-label">CVC</label>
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
            <span className="divider-start text-dark h3 fw-light mb-4 py-3">
              Cost summary
            </span>
            <div className="row">
              {/* COST SUMMARY DETAILS */}
              {/* NO. OF BACKFLOWS */}
              <div className="d-flex flex-column flex-lg-row justify-content-sm-between mb-sm-2 mb-3">
                {/* Left: Fee desciption */}
                <div className="text-dark">
                  <span>
                    No. of backflow tests:{" "}
                    <span className="text-dark text-decoration-underline">
                      {formik.values.quantity}
                    </span>
                  </span>
                </div>
                {/* Right: Fees */}
                <div>
                  <span className="fs-3 text-dark fee">
                    {isLoadingBackendCalculations ||
                    isFetchingBackendCalculations
                      ? "__.__"
                      : "$" + cost_summary.backflowTestFee.toFixed(2)}
                  </span>
                </div>
              </div>
              {/* RUSH/EMERGENCY FEE */}
              <div className="d-flex flex-column flex-lg-row justify-content-sm-between mb-sm-2 mb-3">
                {/* Left: Fee desciption */}
                <div>
                  <p className="mb-0 text-dark">Additional fees</p>
                  {isDateWithinRushFeeLimit && (
                    <p className="fw-lighter mb-0">
                      The service request date is less than 36 hours
                    </p>
                  )}
                  {isTimeOutOfWorkingHours && (
                    <p className="fw-lighter">
                      The service window is before/after company hours (7AM -
                      5PM)
                    </p>
                  )}
                </div>
                {/* Right: Fees */}
                <div>
                  <Tooltip
                    text={
                      <div>
                        <p className="fw-lighter mb-0">
                          Rush/emergency fee: $
                          {(isDateWithinRushFeeLimit
                            ? cost_summary.rushFee
                            : 0
                          ).toFixed(2)}
                        </p>
                        <p className="fw-lighter mb-0">
                          before/after hours fee: $
                          {(isTimeOutOfWorkingHours
                            ? cost_summary.rushFee
                            : 0
                          ).toFixed(2)}
                        </p>
                      </div>
                    }
                    className="tw-cursor-pointer"
                  >
                    <i className="bi bi-question-circle me-1"></i>
                  </Tooltip>
                  <span className="fs-3 text-dark fee">
                    ${cost_summary.rushFee.toFixed(2)}
                  </span>
                </div>
              </div>
              {/* Points */}
              <div className="d-flex flex-column flex-lg-row justify-content-sm-between mb-sm-2 mb-3">
                <div className="text-dark">
                  <span>Points</span>
                </div>
                <div>
                  <span className="fs-3 text-dark fee">
                    -$
                    {creditPoints.toFixed(2)}
                  </span>
                </div>
              </div>
              {/* TOTAL FEES*/}
              <div className="d-flex flex-column flex-lg-row justify-content-sm-between mb-sm-2 mb-3">
                {/* Left: Fee desciption */}
                <div>
                  <p className="fw-normal fs-3 text-dark mb-0">Total</p>
                  {user?.isNetPaymentTermRequired && (
                    <span className="fs-6">
                      Due on{" "}
                      {formatDate(
                        new Date(
                          Date.now() +
                            PAYMENT_TERMS_VALUES[
                              user?.netPaymentTerm?.paymentTerms
                            ] *
                              24 *
                              60 *
                              60 *
                              1000
                        )
                      )}
                    </span>
                  )}
                </div>
                {/* Right: Fees */}
                <div>
                  <p className="fs-3 text-dark fee">
                    ${getTotalCost().toFixed(2)}
                  </p>
                </div>
              </div>
              <div>
                {/* DUE NOW FEES*/}
                {user?.isNetPaymentTermRequired && (
                  <div className="d-flex flex-column flex-lg-row justify-content-sm-between mb-sm-2 mb-3">
                    {/* Left: Fee desciption */}
                    <div>
                      <p className="fw-normal fs-3 text-dark mb-0">Due now</p>
                    </div>
                    {/* Right: Fees */}
                    <div>
                      <p className="fs-3 text-dark fee">$0.00</p>
                    </div>
                  </div>
                )}
              </div>

              {/* COST SUMMARY DETAILS */}
              {/* TERMS AND CONDITIONS */}
              <div className="col-12">
                <div className="form-check mb-3">
                  <input
                    type="checkbox"
                    id="st_termsConditions"
                    className={clsx(
                      "form-check-input",
                      formik.errors.terms_and_conditions &&
                        formik.touched.terms_and_conditions &&
                        "is-invalid"
                    )}
                    value={formik.values.terms_and_conditions}
                    onChange={(event) =>
                      formik.setFieldValue(
                        "terms_and_conditions",
                        event.target.checked
                      )
                    }
                  />
                  <label
                    className="form-check-label fs-5 fw-light"
                    htmlFor="st_termsConditions"
                  >
                    I agree and acknowledge that by scheduling an appointment a
                    trip fee of ${(tripFeeCost ?? 0).toFixed(2)} may apply in
                    case of lack of accessibility or unpreparedness at the
                    service address stated above in section 2.
                  </label>
                  <div className="invalid-feedback">
                    {formik.errors.terms_and_conditions}
                  </div>
                </div>
              </div>
            </div>
          </div>
          {/* End Header */}
        </div>
      </div>
      <div className="row justify-content-center">
        <div className="col-12">
          <button
            type="submit"
            className="btn btn-primary btn-lg fs-4 of-br w-100 w-sm-50"
            disabled={isLoading && loading}
          >
            Schedule my test <i className="bi-chevron-right button-icon" />
          </button>
        </div>
      </div>
      <LoadingScreen show={isLoading || loading} />
      {/* SUBMIT BTN */}
    </form>
  );
}

function Question({ label, valueKey, formik }) {
  return (
    <div className="d-flex flex-column mb-sm-4 mb-5">
      <div className="d-flex flex-column flex-lg-row justify-content-sm-between">
        {/* Question */}
        <div>{label}</div>
        {/* Answers */}
        <div>
          <label className="form-check form-check-inline">
            <input
              type="radio"
              className="form-check-input"
              checked={formik.values[valueKey] === YES_NO_ANSWERS.yes}
              onChange={() =>
                formik.setFieldValue(valueKey, YES_NO_ANSWERS.yes)
              }
            />
            <span className="form-check-label accessibility">Yes</span>
          </label>
          {/* End Form Check */}
          {/* Form Check */}
          <label className="form-check form-check-inline">
            <input
              type="radio"
              className="form-check-input indeterminate-checkbox"
              checked={formik.values[valueKey] === YES_NO_ANSWERS.no}
              onChange={() => formik.setFieldValue(valueKey, YES_NO_ANSWERS.no)}
            />
            <span className="form-check-label accessibility">No</span>
          </label>
          <label className="form-check form-check-inline">
            <input
              type="radio"
              className="form-check-input indeterminate-checkbox"
              checked={formik.values[valueKey] === YES_NO_ANSWERS.not_sure}
              onChange={() => {
                formik.setFieldValue(valueKey, YES_NO_ANSWERS.not_sure);
              }}
            />
            <span className="form-check-label accessibility">Not sure</span>
          </label>
        </div>
      </div>
      <span
        className={clsx(
          "invalid-feedback",
          formik.errors[valueKey] && formik.touched[valueKey] && "d-block"
        )}
      >
        {formik.errors[valueKey]}
      </span>
    </div>
  );
}

ScheduleTest.getLayout = (page) => (
  <DashboardLayout title="Schedule Test - One Flow">{page}</DashboardLayout>
);
