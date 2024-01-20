import { FIELD_REQUIRED_MESSAGE, ROUTES } from "@/lib/constants";
import clsx from "clsx";
import { useFormik } from "formik";
import { useEffect } from "react";
import * as Yup from "yup";
import moment from "moment";
import Flatpickr from "react-flatpickr";
import useTimeSlots from "@/lib/settings/useTimeSlots";
import useConfirmRequest from "@/lib/tests/useConfirmRequest";
import useAllSettings from "@/lib/settings/useAllSettings";
import { formatDateToMMDDYYYY } from "@/lib/utils";
import Link from "next/link";
import { toast } from "react-toastify";

export default function ConfirmRequestModal({ request, refetchRequest }) {
  const requiredStringSchema = Yup.string().required(FIELD_REQUIRED_MESSAGE);

  const { mutate: confirmRequest, isLoading } = useConfirmRequest();
  const { data: timeSlots } = useTimeSlots();
  const { data: settings } = useAllSettings();

  const formik = useFormik({
    initialValues: {
      title: "",
      who: "",
      location: "",
      startDate: "",
      endDate: "",
      startTime: "",
      endTime: "",
      notes: "",
      technician: "",
    },
    validationSchema: Yup.object().shape({
      title: requiredStringSchema,
      who: requiredStringSchema,
      location: requiredStringSchema,
      startDate: Yup.date().required(FIELD_REQUIRED_MESSAGE),
      endDate: Yup.date().required(FIELD_REQUIRED_MESSAGE),
      startTime: requiredStringSchema,
      endTime: requiredStringSchema,
      technician: requiredStringSchema,
      // notes: requiredStringSchema,
    }),
    onSubmit: (values) => {
      confirmRequest(
        {
          jobsiteName: values.title,
          userInfo: values.who,
          endDate: moment(values.endDate).format("YYYY-MM-DDThh:mm:ss"),
          startDate: moment(values.startDate).format("YYYY-MM-DDThh:mm:ss"),
          endTime: values.endTime,
          startTime: values.startTime,
          location: values.location,
          scheduleTestId: request.id,
          notes: values.notes,
          technician: values.technician,
        },
        {
          onSuccess: () => {
            toast.success("Request confirmed");
            document.querySelector("#close-confirm-modal").click();
            refetchRequest();
          },
        }
      );
    },
  });

  useEffect(() => {
    if (request) {
      formik.setFieldValue("title", request.jobsiteId.name);
      formik.setFieldValue(
        "who",
        `${request.primaryContactName} - ${request.phoneNumber}`
      );
      formik.setFieldValue("location", request.jobsiteId.streetAddress);
    }

    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [request]);

  return (
    <div
      className="offcanvas offcanvas-end confirm-request"
      datas-bs-backdrop="false"
      tabIndex={-1}
      id="confirmRequest"
      aria-labelledby="confirmRequestLabel"
    >
      <div className="offcanvas-header">
        <div>
          <h1 id="offcanvasRightLabel" className="fw-normal mb-1">
            Confirm request
          </h1>
        </div>
        <button
          type="button"
          className="btn-close"
          data-bs-dismiss="offcanvas"
          aria-label="Close"
          id="close-confirm-modal"
        />
      </div>
      <div className="offcanvas-body">
        <form id="confirmRequestForm" onSubmit={formik.handleSubmit}>
          {/* TITLE */}
          <div className="form-floating mb-4">
            <input
              type="text"
              name="Title"
              placeholder="Title"
              id="cr_title"
              className={clsx(
                "form-control",
                formik.errors.title && formik.touched.title && "is-invalid"
              )}
              {...formik.getFieldProps("title")}
            />
            <label htmlFor="cr_title">Title</label>
            <span className="invalid-feedback">{formik.errors.title}</span>
          </div>
          {/* WHO */}
          <div className="form-floating mb-4">
            <input
              type="text"
              name="Who"
              placeholder="Who"
              id="cr_who"
              className={clsx(
                "form-control",
                formik.errors.who && formik.touched.who && "is-invalid"
              )}
              {...formik.getFieldProps("who")}
            />
            <label htmlFor="cr_who">Who</label>
            <span className="invalid-feedback">{formik.errors.who}</span>
          </div>
          {/* LOCATION */}
          <div className="form-floating mb-4">
            <input
              type="text"
              name="Location"
              id="cr_location"
              placeholder="Location"
              className={clsx(
                "form-control",
                formik.errors.location &&
                  formik.touched.location &&
                  "is-invalid"
              )}
              {...formik.getFieldProps("location")}
            />
            <label htmlFor="cr_location">Location</label>
            <span className="invalid-feedback">{formik.errors.location}</span>
          </div>
          {/* DATES */}
          <span className="divider-start text-dark text-cap mb-4 py-2">
            Dates
          </span>
          <div className="row d-flex">
            {/* START DATE */}
            <div className="col-sm-6 col-12 mb-4">
              <label htmlFor="cr_startDate" className="mb-1">
                Start date
              </label>
              <Flatpickr
                name="Service request date"
                id="cr_startDate"
                placeholder="Select date..."
                className={clsx(
                  "form-control form-control-standard",
                  formik.errors.startDate &&
                    formik.touched.startDate &&
                    "is-invalid"
                )}
                render={(props, ref) => (
                  <span ref={ref} {...props}>
                    {formatDateToMMDDYYYY(props.value) || props.placeholder}
                  </span>
                )}
                value={formik.values.startDate}
                onChange={([startDate]) => {
                  formik.setFieldValue("startDate", startDate);
                }}
                options={{
                  disableMobile: true,
                }}
              />
              <span className="invalid-feedback">
                {formik.errors.startDate}
              </span>
            </div>
            {/* END DATE */}
            <div className="col-sm-6 col-12 mb-4">
              <label htmlFor="cr_endDate" className="mb-1">
                End date
              </label>
              <Flatpickr
                name="Service request date"
                id="cr_endDate"
                placeholder="Select date..."
                className={clsx(
                  "form-control form-control-standard",
                  formik.errors.endDate &&
                    formik.touched.endDate &&
                    "is-invalid"
                )}
                render={(props, ref) => (
                  <span ref={ref} {...props}>
                    {formatDateToMMDDYYYY(props.value) || props.placeholder}
                  </span>
                )}
                value={formik.values.endDate}
                onChange={([endDate]) => {
                  formik.setFieldValue("endDate", endDate);
                }}
                options={{
                  disableMobile: true,
                }}
              />
            </div>
            <span className="invalid-feedback">{formik.errors.endDate}</span>
          </div>
          {/* TIMES */}
          <span className="divider-start text-dark text-cap mb-4 py-2">
            Time
          </span>
          <div className="row d-flex">
            {/* START TIME */}
            <div className="col-sm-6 col-12 mb-4">
              <label htmlFor="cr_startTime" className="mb-1">
                Start time
              </label>
              <select
                name="Start time"
                id="cr_startTime"
                className={clsx(
                  "form-control js-time",
                  formik.errors.startTime &&
                    formik.touched.startTime &&
                    "is-invalid"
                )}
                {...formik.getFieldProps("startTime")}
              >
                <option value="" disabled>
                  Start time...
                </option>
                {timeSlots?.map((slot) => (
                  <option key={slot} value={slot.split(" - ")[0]}>
                    {slot.split(" - ")[0]}
                  </option>
                ))}
              </select>
              <span className="invalid-feedback">
                {formik.errors.startTime}
              </span>
            </div>
            {/* END TIME */}
            <div className="col-sm-6 col-12 mb-4">
              <label htmlFor="cr_endTime" className="mb-1">
                End time
              </label>
              <select
                name="End time"
                id="cr_endTime"
                className={clsx(
                  "form-control js-time",
                  formik.errors.endTime &&
                    formik.touched.endTime &&
                    "is-invalid"
                )}
                {...formik.getFieldProps("endTime")}
              >
                <option value="" disabled>
                  End time...
                </option>
                {timeSlots?.map((slot) => (
                  <option key={slot} value={slot.split(" - ")[1]}>
                    {slot.split(" - ")[1]}
                  </option>
                ))}
              </select>
              <span className="invalid-feedback">
                {formik.errors.startTime}
              </span>
            </div>
          </div>
          {/* NOTES */}
          <div className="form-floating mb-4">
            <textarea
              name="Notes"
              className="form-control"
              placeholder="Notes..."
              id="cr_additionalDetails"
              style={{ height: 100 }}
              {...formik.getFieldProps("notes")}
            />
            <label htmlFor="cr_additionalDetails">Notes...</label>
          </div>
          <div className="mb-5">
            <div className="form-floating mb-2">
              <select
                name="technician"
                className={clsx(
                  "form-select",
                  formik.errors.technician &&
                    formik.touched.technician &&
                    "is-invalid"
                )}
                id="cr_assignedTechnician"
                autoComplete="off"
                {...formik.getFieldProps("technician")}
              >
                <option value="" disabled>
                  Select a technician
                </option>
                {settings?.techniciansList.map((technician) => (
                  <option
                    key={technician._id}
                    value={technician.technicianName}
                  >
                    {technician.technicianName}
                  </option>
                ))}
              </select>
              <label htmlFor="cr_assignedTechnician">Assign to</label>
              <span className="invalid-feedback">
                {formik.errors.technician}
              </span>
            </div>
            <Link
              href={`${ROUTES.admin_settings}#add-technician`}
              className="text-uppercase fs-6"
            >
              <i className="bi bi-plus-circle-fill me-1" /> Add a technician
            </Link>
          </div>

          <button
            type="submit"
            className="btn btn-large btn-primary br-100"
            disabled={isLoading}
          >
            <i className="bi bi-check-circle-fill me-1" />
            Schedule request
          </button>
        </form>
      </div>
    </div>
  );
}
