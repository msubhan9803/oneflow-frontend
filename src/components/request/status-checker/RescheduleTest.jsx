import { BACKEND_URL, FIELD_REQUIRED_MESSAGE } from "@/lib/constants";
import useAuthHeaders from "@/lib/hooks/useAuthHeaders";
import useTimeSlots from "@/lib/settings/useTimeSlots";
import { formatDateToMMDDYYYY } from "@/lib/utils";
import axios from "axios";
import clsx from "clsx";
import { useFormik } from "formik";
import Flatpickr from "react-flatpickr";
import { useMutation } from "react-query";
import * as Yup from "yup";

export default function RescheduleTest({ message, id, refetch }) {
  const { data: timeSlots } = useTimeSlots();

  const authHeaders = useAuthHeaders();

  const { mutate: reschedule, isLoading } = useMutation((values) =>
    axios.post(
      `${BACKEND_URL}/v1/scheduledTests/resheduleRequest?scheduledTestId=${id}&date=${values.date.toISOString()}&preferredTime=${
        values.time
      }`,
      null,
      { headers: authHeaders }
    )
  );

  const formik = useFormik({
    initialValues: {
      date: "",
      time: "",
    },
    validationSchema: Yup.object().shape({
      date: Yup.date().required(FIELD_REQUIRED_MESSAGE),
      time: Yup.string().required(FIELD_REQUIRED_MESSAGE),
    }),
    onSubmit: (values) => {
      reschedule(values, {
        onSuccess: () => refetch(),
      });
    },
  });

  return (
    <div id="status-reschedule" className="d-flex flex-column">
      <div className="d-flex align-items-center mb-3">
        <span className="status-icon me-3 bg-dark p-3">
          <i className="bi bi-person-x-fill" />
        </span>
        <p className="mb-0 fs-3 text-dark">Oops!</p>
      </div>
      <div className="col-sm-6 col-12 mb-2">
        <p className="status-text">{message}</p>
      </div>
      <span className="divider-start text-dark fs-6 fw-light mb-4 py-1 text-uppercase">
        Confirm new date &amp; time
      </span>
      <div className="row flex-column">
        <div className="col-sm-6 col-12 mb-4">
          <form onSubmit={formik.handleSubmit}>
            {/* PREFERRED TIME WINDOW */}
            <div className="form-floating mb-3">
              <select
                className={clsx(
                  "form-control form-control-standard",
                  formik.errors.time && formik.touched.time && "is-invalid"
                )}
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
              <label htmlFor="sc_rescheduleTime">Preferred time</label>
              <span className="invalid-feedback">{formik.errors.time}</span>
            </div>
            {/* SERVICE REQUEST DATE*/}
            <div>
              <Flatpickr
                name="date"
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
            <div className="mt-3">
              <button
                type="submit"
                className="btn btn-outline-primary fs-4 br-100 me-4 w-100"
                disabled={isLoading}
              >
                <i className="bi bi-check-circle-fill me-1" />
                Reschedule request
              </button>
            </div>
          </form>
        </div>
      </div>
    </div>
  );
}
