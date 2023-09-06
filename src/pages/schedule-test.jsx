import DashboardLayout from "@/components/layout/dashboard";
import {
  FIELD_REQUIRED_MESSAGE,
  PAYMENT_TERMS_VALUES,
  ROUTES,
  YES_NO_ANSWERS,
} from "@/lib/constants";
import clsx from "clsx";
import { useFormik } from "formik";
import ReactInputMask from "react-input-mask";
import * as Yup from "yup";
import Flatpickr from "react-flatpickr";
// import { loadStripe } from "@stripe/stripe-js";
// import { Elements } from "@stripe/react-stripe-js";
// import { CardElement } from "@stripe/react-stripe-js";
// import { CardNumberElement } from "@stripe/react-stripe-js";
// import { CardExpiryElement } from "@stripe/react-stripe-js";
import Link from "next/link";
import useJobsites from "@/lib/jobsite/useJobsites";
import useTimeSlots from "@/lib/settings/useTimeSlots";
import useAllSettings from "@/lib/settings/useAllSettings";
import { formatDate, isWithin48Hours } from "@/lib/utils";
import useAuth from "@/lib/hooks/useAuth";
import useScheduleTest from "@/lib/tests/useScheduleATest";
import { useRouter } from "next/router";

// const stripePromise = loadStripe(stripePublishableKey);

export default function ScheduleTest() {
  return (
    <DashboardLayout title="Schedule Test - One Flow">
      <div className="content container">
        <div className="row justify-content-center">
          <div className="col-lg-10 col-12">
            {/* HEADER */}
            <div className="d-flex mb-3 mb-sm-5 align-items-center justify-content-between">
              <div>
                <h1 className="display-3 fw-normal mb-1">Schedule a test</h1>
                <p className="fs-3 fw-light text-gray-700">
                  Enter the details below.
                </p>
              </div>
            </div>
            <ScheduleTestForm />
          </div>
        </div>
      </div>
    </DashboardLayout>
  );
}

function ScheduleTestForm() {
  const router = useRouter();
  const requiredStringSchema = Yup.string().required(FIELD_REQUIRED_MESSAGE);
  const yesNoSchema = Yup.string()
    .oneOf(Object.keys(YES_NO_ANSWERS), requiredStringSchema)
    .required(FIELD_REQUIRED_MESSAGE);
  const { data: jobsites } = useJobsites({
    limit: 20,
    populate: "county",
  });
  const { data: timeSlots } = useTimeSlots();
  const { data: settings } = useAllSettings();
  const { user } = useAuth();
  const { mutate: scheduleTest, isLoading, error } = useScheduleTest();

  const formik = useFormik({
    validateOnChange: false,
    initialValues: {
      contact_name: "",
      phone: "",
      email_address: "",
      jobsite: "",
      date: "",
      time: "",
      quantity: 0,
      report: null,
      new_installation: false,
      locked_backflows: "",
      backflows_inside_building: "",
      backflows_requiring_staff: "",
      fire_alarm: "",
      fire_alarm_test_mode: "",
      additional_instructions: "",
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
      jobsite: requiredStringSchema,
      date: Yup.date()
        .required(FIELD_REQUIRED_MESSAGE)
        .min(new Date(), "Date must be today or in the future."),
      time: requiredStringSchema,
      quantity: Yup.number()
        .min(1, "Quantity must be at least 1.")
        .max(5, "Quantity must be less than 5.")
        .required(FIELD_REQUIRED_MESSAGE),
      // report: Yup.mixed().required(FIELD_REQUIRED_MESSAGE),
      new_installation: requiredStringSchema.oneOf(
        [YES_NO_ANSWERS.yes, YES_NO_ANSWERS.no],
        FIELD_REQUIRED_MESSAGE
      ),
      locked_backflows: yesNoSchema,
      backflows_inside_building: yesNoSchema,
      backflows_requiring_staff: yesNoSchema,
      fire_alarm: yesNoSchema,
      fire_alarm_test_mode: yesNoSchema,
      additional_instructions: Yup.string(),
      terms_and_conditions: Yup.bool()
        .oneOf([true], "You must accept the terms and conditions")
        .required("You must accept the terms and conditions"),
    }),
    onSubmit: (values) => {
      scheduleTest(
        {
          ...cost_summary,
          jobsiteId: values.jobsite,
          primaryContactName: values.contact_name,
          phoneNumber: values.phone,
          email: values.email_address,
          scheduledDate: values.date,
          preferredScheduledTime: values.time,
          numberOfBackflows: values.quantity,
          newInstallationOrReplacement: values.new_installation,
          anyLockedBackflows: values.locked_backflows,
          anyBackflowInsideBuilding: values.backflows_inside_building,
          anyLockedBackflowRequiringOnsiteStaff:
            values.backflows_requiring_staff,
          isAlarm: values.fire_alarm,
          isTestMode: values.fire_alarm_test_mode,
          additionalInstructions: values.additional_instructions,
          file: values.report,
          total: getTotalCost(),
        },
        {
          onSuccess: () => {
            formik.resetForm();
            router.push(ROUTES.requests);
          },
        }
      );
    },
  });

  const cost_summary = {
    backflowTestFee:
      (jobsites?.results?.filter(
        (jobsite) => jobsite.id === formik.values.jobsite
      )[0]?.county.rateForCounty || 0) * formik.values.quantity,
    rushFee: isWithin48Hours(
      formik.values.date || new Date(Date.now() + 100000000000)
    )
      ? settings?.rushFee
      : 0,
    tax: settings?.tax || 0,
    serviceFee: settings?.serviceFee || 0,
  };

  const getTotalCost = () =>
    Object.values(cost_summary).reduce((acc, curr) => acc + curr, 0);

  return (
    <form
      id="scheduleTestForm"
      className="mb-10 js-validate needs-validation"
      onSubmit={formik.handleSubmit}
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
              <div className="col-sm-4 col-12 mb-4">
                <div className="form-floating">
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
              <div className="col-sm-4 col-12 mb-4">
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
                <div className="form-floating">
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
            <div className="row">
              <div className="col-12 mb-4">
                <div className="form-floating">
                  <select
                    name="Jobsite"
                    className={clsx(
                      "form-select jobsite-select",
                      formik.errors.jobsite &&
                        formik.touched.jobsite &&
                        "is-invalid"
                    )}
                    id="st_selectJobsite"
                    {...formik.getFieldProps("jobsite")}
                  >
                    <option disabled value="">
                      Select a jobsite
                    </option>
                    {jobsites.results?.map((jobsite) => (
                      <option key={jobsite.id} value={jobsite.id}>
                        {jobsite.name}
                      </option>
                    ))}
                  </select>
                  <label htmlFor="st_selectJobsite">Jobsite</label>
                  <span className="invalid-feedback">
                    {formik.errors.jobsite}
                  </span>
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
                  value={formik.values.date}
                  onChange={([date]) => {
                    formik.setFieldValue("date", date);
                  }}
                />
                <span className="invalid-feedback">{formik.errors.date}</span>
              </div>
              {/* PREFERRED TIME WINDOW */}
              <div className="col-sm-6 col-12 mb-4">
                <div className="form-floating">
                  <select
                    type="text"
                    name="Preferred time"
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
                  <label htmlFor="st_serviceRequestTime">Preferred time</label>
                  <span className="invalid-feedback">{formik.errors.time}</span>
                </div>
              </div>
            </div>
            <div className="row d-flex">
              {/* NO. OF BACKFLOWS */}
              <div className="col-sm-6 col-12 mb-4">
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
                        className="js-minus btn btn-outline-secondary btn-xs btn-icon rounded-circle"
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
                            Math.min((formik.values.quantity || 0) + 1, 5)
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
            <span className="divider-start text-dark h3 fw-light mb-4 py-3">
              Accessibility details
            </span>
            {/* ACCESSIBILITY QUESTIONS */}
            <Question
              label="Any locked backflows?"
              valueKey="locked_backflows"
              formik={formik}
            />
            <Question
              label="Any backflows inside the building?"
              valueKey="backflows_inside_building"
              formik={formik}
            />
            <Question
              label="Any locked backflows requiring onsite staff to access?"
              valueKey="backflows_requiring_staff"
              formik={formik}
            />

            <span className="divider-start text-dark h3 fw-light mb-4 py-3">
              If testing fireline
            </span>
            <Question
              label="Is there an alarm?"
              valueKey="fire_alarm"
              formik={formik}
            />
            <Question
              label="Do you know how to put it into test mode?"
              valueKey="fire_alarm_test_mode"
              formik={formik}
            />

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
            {/* <Elements stripe={stripePromise}>
              <div className="row d-flex">
                <div className="col-sm-6 col-12 mb-4">
                  <CardElement className="form-control" />
                </div>
                <div className="col-sm-6 col-12 mb-4">
                  <CardExpiryElement className="form-control" />
                </div>
              </div>
            </Elements> */}
            {!user?.isNetPaymentTermRequired && (
              <div className="row d-flex">
                {/* NAME ON CARD  */}
                <div className="col-sm-6 col-12 mb-4">
                  <div className="form-floating">
                    <input
                      type="text"
                      name="Name on card"
                      className="form-control"
                      id="st_nameOnCCard"
                      placeholder="Name on card"
                    />
                    <label htmlFor="st_nameOnCCard">Name on card</label>
                    <span className="invalid-feedback">Field required.</span>
                  </div>
                </div>
                {/* CARD NUMBER */}
                <div className="col-sm-6 col-12 mb-4">
                  <div className="form-floating">
                    <input
                      type="number"
                      name="Card number"
                      className="form-control"
                      id="st_ccNumber"
                      placeholder="Card number"
                    />
                    <label htmlFor="st_ccNumber">Card number</label>
                    <span className="invalid-feedback">Field required.</span>
                  </div>
                </div>
                {/* EXPIRATION MONTH */}
                <div className="col-sm-6 col-12 mb-4">
                  <div className="form-floating">
                    <select
                      name="Expiration month"
                      className="form-select"
                      id="st_ccExpMonth"
                      autoComplete="off"
                    >
                      <option disabled value="">
                        Select a month
                      </option>
                      <option value="January">January</option>
                      <option value="February">February</option>
                      <option value="March">March</option>
                      <option value="April">April</option>
                      <option value="May">May</option>
                      <option value="June">June</option>
                      <option value="July">July</option>
                      <option value="August">August</option>
                      <option value="September">September</option>
                      <option value="October">October</option>
                      <option value="November">November</option>
                      <option value="December">December</option>
                    </select>
                    <label htmlFor="st_ccExpMonth">Month</label>
                    <span className="invalid-feedback">Field required.</span>
                  </div>
                </div>
                {/* EXPIRATION YEAR */}
                <div className="col-sm-6 col-12 mb-4">
                  <div className="form-floating">
                    <select
                      name="Expiration year"
                      className="form-select"
                      id="st_ccExpYear"
                      autoComplete="off"
                    >
                      <option disabled value="">
                        Select a year
                      </option>
                      <option value={2023}>2023</option>
                      <option value={2024}>2024</option>
                      <option value={2025}>2025</option>
                      <option value={2026}>2026</option>
                      <option value={2027}>2027</option>
                      <option value={2028}>2028</option>
                      <option value={2029}>2029</option>
                      <option value={2030}>2030</option>
                      <option value={2031}>2031</option>
                      <option value={2032}>2032</option>
                      <option value={2033}>2033</option>
                      <option value={2034}>2034</option>
                      <option value={2035}>2035</option>
                      <option value={2036}>2036</option>
                      <option value={2037}>2037</option>
                      <option value={2038}>2038</option>
                      <option value={2039}>2039</option>
                      <option value={2040}>2040</option>
                      <option value={2041}>2041</option>
                      <option value={2042}>2042</option>
                      <option value={2043}>2043</option>
                    </select>
                    <label htmlFor="st_ccExpYear">Year</label>
                    <span className="invalid-feedback">Field required.</span>
                  </div>
                </div>
                {/* CVC */}
                <div className="col-sm-6 col-12 mb-4">
                  <div className="form-floating">
                    <input
                      type="number"
                      max={4}
                      name="CVV"
                      className="form-control"
                      id="st_ccSecurityCode"
                      placeholder="CVV"
                    />
                    <label htmlFor="st_ccSecurityCode">CVV</label>
                    <span className="invalid-feedback">Field required.</span>
                  </div>
                </div>
                <div className="col-sm-6 col-12">
                  <div className="form-floating mb-4">
                    <select
                      name="Billing country"
                      className="form-select"
                      id="st_billingCountry"
                    >
                      <option value />
                      <option value="Afghanistan">Afghanistan</option>
                      <option value="Albania">Albania</option>
                      <option value="Algeria">Algeria</option>
                      <option value="Andorra">Andorra</option>
                      <option value="Angola">Angola</option>
                      <option value="Antigua and Barbuda">
                        Antigua and Barbuda
                      </option>
                      <option value="Argentina">Argentina</option>
                      <option value="Armenia">Armenia</option>
                      <option value="Australia">Australia</option>
                      <option value="Austria">Austria</option>
                      <option value="Azerbaijan">Azerbaijan</option>
                      <option value="Bahamas">Bahamas</option>
                      <option value="Bahrain">Bahrain</option>
                      <option value="Bangladesh">Bangladesh</option>
                      <option value="Barbados">Barbados</option>
                      <option value="Belarus">Belarus</option>
                      <option value="Belgium">Belgium</option>
                      <option value="Belize">Belize</option>
                      <option value="Benin">Benin</option>
                      <option value="Bhutan">Bhutan</option>
                      <option value="Bolivia">Bolivia</option>
                      <option value="Bosnia and Herzegovina">
                        Bosnia and Herzegovina
                      </option>
                      <option value="Botswana">Botswana</option>
                      <option value="Brazil">Brazil</option>
                      <option value="Brunei">Brunei</option>
                      <option value="Bulgaria">Bulgaria</option>
                      <option value="Burkina Faso">Burkina Faso</option>
                      <option value="Burundi">Burundi</option>
                      <option value="Cabo Verde">Cabo Verde</option>
                      <option value="Cambodia">Cambodia</option>
                      <option value="Cameroon">Cameroon</option>
                      <option value="Canada">Canada</option>
                      <option value="Central African Republic">
                        Central African Republic
                      </option>
                      <option value="Chad">Chad</option>
                      <option value="Chile">Chile</option>
                      <option value="China">China</option>
                      <option value="Colombia">Colombia</option>
                      <option value="Comoros">Comoros</option>
                      <option value="Congo">Congo</option>
                      <option value="Costa Rica">Costa Rica</option>
                      <option value="Cote d'Ivoire">{"Cote d'Ivoire"}</option>
                      <option value="Croatia">Croatia</option>
                      <option value="Cuba">Cuba</option>
                      <option value="Cyprus">Cyprus</option>
                      <option value="Czech Republic">Czech Republic</option>
                      <option value="Denmark">Denmark</option>
                      <option value="Djibouti">Djibouti</option>
                      <option value="Dominica">Dominica</option>
                      <option value="Dominican Republic">
                        Dominican Republic
                      </option>
                      <option value="Ecuador">Ecuador</option>
                      <option value="Egypt">Egypt</option>
                      <option value="El Salvador">El Salvador</option>
                      <option value="Equatorial Guinea">
                        Equatorial Guinea
                      </option>
                      <option value="Eritrea">Eritrea</option>
                      <option value="Estonia">Estonia</option>
                      <option value="Eswatini">Eswatini</option>
                      <option value="Ethiopia">Ethiopia</option>
                      <option value="Fiji">Fiji</option>
                      <option value="Finland">Finland</option>
                      <option value="France">France</option>
                      <option value="Gabon">Gabon</option>
                      <option value="Gambia">Gambia</option>
                      <option value="Georgia">Georgia</option>
                      <option value="Germany">Germany</option>
                      <option value="Ghana">Ghana</option>
                      <option value="Greece">Greece</option>
                      <option value="Grenada">Grenada</option>
                      <option value="Guatemala">Guatemala</option>
                      <option value="Guinea">Guinea</option>
                      <option value="Guinea-Bissau">Guinea-Bissau</option>
                      <option value="Guyana">Guyana</option>
                      <option value="Haiti">Haiti</option>
                      <option value="Honduras">Honduras</option>
                      <option value="Hungary">Hungary</option>
                      <option value="Iceland">Iceland</option>
                      <option value="India">India</option>
                      <option value="Indonesia">Indonesia</option>
                      <option value="Iran">Iran</option>
                      <option value="Iraq">Iraq</option>
                      <option value="Ireland">Ireland</option>
                      <option value="Israel">Israel</option>
                      <option value="Italy">Italy</option>
                      <option value="Jamaica">Jamaica</option>
                      <option value="Japan">Japan</option>
                      <option value="Jordan">Jordan</option>
                      <option value="Kazakhstan">Kazakhstan</option>
                      <option value="Kenya">Kenya</option>
                      <option value="Kiribati">Kiribati</option>
                      <option value="Korea, North">Korea, North</option>
                      <option value="Korea, South">Korea, South</option>
                      <option value="Kosovo">Kosovo</option>
                      <option value="Kuwait">Kuwait</option>
                      <option value="Kyrgyzstan">Kyrgyzstan</option>
                      <option value="Laos">Laos</option>
                      <option value="Latvia">Latvia</option>
                      <option value="Lebanon">Lebanon</option>
                      <option value="Lesotho">Lesotho</option>
                      <option value="Liberia">Liberia</option>
                      <option value="Libya">Libya</option>
                      <option value="Liechtenstein">Liechtenstein</option>
                      <option value="Lithuania">Lithuania</option>
                      <option value="Luxembourg">Luxembourg</option>
                      <option value="Madagascar">Madagascar</option>
                      <option value="Malawi">Malawi</option>
                      <option value="Malaysia">Malaysia</option>
                      <option value="Maldives">Maldives</option>
                      <option value="Mali">Mali</option>
                      <option value="Malta">Malta</option>
                      <option value="Marshall Islands">Marshall Islands</option>
                      <option value="Mauritania">Mauritania</option>
                      <option value="Mauritius">Mauritius</option>
                      <option value="Mexico">Mexico</option>
                      <option value="Micronesia">Micronesia</option>
                      <option value="Moldova">Moldova</option>
                      <option value="Monaco">Monaco</option>
                      <option value="Mongolia">Mongolia</option>
                      <option value="Montenegro">Montenegro</option>
                      <option value="Morocco">Morocco</option>
                      <option value="Mozambique">Mozambique</option>
                      <option value="Myanmar">Myanmar</option>
                      <option value="Namibia">Namibia</option>
                      <option value="Nauru">Nauru</option>
                      <option value="Nepal">Nepal</option>
                      <option value="Netherlands">Netherlands</option>
                      <option value="New Zealand">New Zealand</option>
                      <option value="Nicaragua">Nicaragua</option>
                      <option value="Niger">Niger</option>
                      <option value="Nigeria">Nigeria</option>
                      <option value="North Macedonia">North Macedonia</option>
                      <option value="Norway">Norway</option>
                      <option value="Oman">Oman</option>
                      <option value="Pakistan">Pakistan</option>
                      <option value="Palau">Palau</option>
                      <option value="Panama">Panama</option>
                      <option value="Papua New Guinea">Papua New Guinea</option>
                      <option value="Paraguay">Paraguay</option>
                      <option value="Peru">Peru</option>
                      <option value="Philippines">Philippines</option>
                      <option value="Poland">Poland</option>
                      <option value="Portugal">Portugal</option>
                      <option value="Qatar">Qatar</option>
                      <option value="Romania">Romania</option>
                      <option value="Russia">Russia</option>
                      <option value="Rwanda">Rwanda</option>
                      <option value="Saint Kitts and Nevis">
                        Saint Kitts and Nevis
                      </option>
                      <option value="Saint Lucia">Saint Lucia</option>
                      <option value="Saint Vincent and the Grenadines">
                        Saint Vincent and the Grenadines
                      </option>
                      <option value="Samoa">Samoa</option>
                      <option value="San Marino">San Marino</option>
                      <option value="Sao Tome and Principe">
                        Sao Tome and Principe
                      </option>
                      <option value="Saudi Arabia">Saudi Arabia</option>
                      <option value="Senegal">Senegal</option>
                      <option value="Serbia">Serbia</option>
                      <option value="Seychelles">Seychelles</option>
                      <option value="Sierra Leone">Sierra Leone</option>
                      <option value="Singapore">Singapore</option>
                      <option value="Slovakia">Slovakia</option>
                      <option value="Slovenia">Slovenia</option>
                      <option value="Solomon Islands">Solomon Islands</option>
                      <option value="Somalia">Somalia</option>
                      <option value="South Africa">South Africa</option>
                      <option value="South Sudan">South Sudan</option>
                      <option value="Spain">Spain</option>
                      <option value="Sri Lanka">Sri Lanka</option>
                      <option value="Sudan">Sudan</option>
                      <option value="Suriname">Suriname</option>
                      <option value="Sweden">Sweden</option>
                      <option value="Switzerland">Switzerland</option>
                      <option value="Syria">Syria</option>
                      <option value="Taiwan">Taiwan</option>
                      <option value="Tajikistan">Tajikistan</option>
                      <option value="Tanzania">Tanzania</option>
                      <option value="Thailand">Thailand</option>
                      <option value="Timor-Leste">Timor-Leste</option>
                      <option value="Togo">Togo</option>
                      <option value="Tonga">Tonga</option>
                      <option value="Trinidad and Tobago">
                        Trinidad and Tobago
                      </option>
                      <option value="Tunisia">Tunisia</option>
                      <option value="Turkey">Turkey</option>
                      <option value="Turkmenistan">Turkmenistan</option>
                      <option value="Tuvalu">Tuvalu</option>
                      <option value="Uganda">Uganda</option>
                      <option value="Ukraine">Ukraine</option>
                      <option value="United Arab Emirates">
                        United Arab Emirates
                      </option>
                      <option value="United Kingdom">United Kingdom</option>
                      <option selected value="United States">
                        United States
                      </option>
                      <option value="Uruguay">Uruguay</option>
                      <option value="Uzbekistan">Uzbekistan</option>
                      <option value="Vanuatu">Vanuatu</option>
                      <option value="Vatican City">Vatican City</option>
                      <option value="Venezuela">Venezuela</option>
                      <option value="Vietnam">Vietnam</option>
                      <option value="Yemen">Yemen</option>
                      <option value="Zambia">Zambia</option>
                      <option value="Zimbabwe">Zimbabwe</option>
                    </select>
                    <label htmlFor="st_billingCountry">Country</label>
                    <span className="invalid-feedback">Field required.</span>
                  </div>
                </div>
                <div className="col-sm-6 col-12">
                  <div className="form-floating mb-4">
                    <input
                      type="text"
                      name="Billing zipcode"
                      className="form-control"
                      id="st_billingZipcode"
                      placeholder="Zip code"
                    />
                    <label htmlFor="st_billingZipcode">Zip code</label>
                    <span className="invalid-feedback">Field required.</span>
                  </div>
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
                <div>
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
                    ${cost_summary.backflowTestFee.toFixed(2)}
                  </span>
                </div>
              </div>
              {/* RUSH/EMERGENCY FEE */}
              <div className="d-flex flex-column flex-lg-row justify-content-sm-between mb-sm-2 mb-3">
                {/* Left: Fee desciption */}
                <div>
                  <p className="mb-0">Rush/emergency fee</p>
                  <span className="text-small text-uppercase">
                    The service request date is less than 48 Hours
                  </span>
                </div>
                {/* Right: Fees */}
                <div>
                  <span className="fs-3 text-dark fee">
                    ${cost_summary.rushFee.toFixed(2)}
                  </span>
                </div>
              </div>
              {/* TAXES */}
              <div className="d-flex flex-column flex-lg-row justify-content-sm-between mb-sm-2 mb-3">
                {/* Left: Fee desciption */}
                <div>
                  <span>Taxes</span>
                </div>
                {/* Right: Fees */}
                <div>
                  <span className="fs-3 text-dark fee">
                    ${cost_summary?.tax.toFixed(2)}
                  </span>
                </div>
              </div>
              {/* SERVICE FEE */}
              <div className="d-flex flex-column flex-lg-row justify-content-sm-between mb-sm-2 mb-3">
                {/* Left: Fee desciption */}
                <div>
                  <span>Service fee</span>
                </div>
                {/* Right: Fees */}
                <div>
                  <span className="fs-3 text-dark fee">
                    ${cost_summary.serviceFee.toFixed(2)}
                  </span>
                </div>
              </div>
              {/* TOTAL FEES*/}
              <div className="d-flex flex-column flex-lg-row justify-content-sm-between mb-sm-2 mb-3">
                {/* Left: Fee desciption */}
                <div>
                  <p className="fw-normal fs-3 text-dark mb-0">TOTAL</p>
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
                      <p className="fw-normal fs-3 text-dark mb-0">DUE NOW</p>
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
              <div className="col-sm-8 col-12">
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
                    className="form-check-label"
                    htmlFor="st_termsConditions"
                  >
                    I agree to the{" "}
                    <Link
                      className="text-decoration-underline text-primary"
                      href={ROUTES.terms_and_conditions}
                    >
                      terms and conditions
                    </Link>
                  </label>
                  <div className="invalid-feedback">
                    {formik.errors.terms_and_conditions}
                  </div>
                  <div className="text-small">
                    and by scheduling an appointment, I acknowledge and agree
                    that a trip fee ($25) may apply in case of lack of
                    accessibility or unpreparedness at the service address
                    stated above in section 2.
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
            disabled={isLoading}
          >
            Schedule my test <i className="bi-chevron-right button-icon" />
          </button>
        </div>
      </div>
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

ScheduleTest.auth = true;
