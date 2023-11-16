import { useMutation } from "react-query";
import useAuthHeaders from "../hooks/useAuthHeaders";
import { BACKEND_URL } from "../constants";
import axios from "axios";

export default function useConfirmRequest() {
  const authHeaders = useAuthHeaders();

  return useMutation(
    /**
     * Confirm Schedule Test.
     * @param {Object} body - The details of the scheduled test.
     * @param {string} body.scheduleTestId - The ID of the schedule test.
     * @param {string} body.jobsiteName - The name of the jobsite.
     * @param {string} body.userInfo - User information associated with the test.
     * @param {string} body.location - Location of the test.
     * @param {string} body.startDate - Start date of the test in ISO 8601 format.
     * @param {string} body.endDate - End date of the test in ISO 8601 format.
     * @param {string} body.startTime - Start time of the test in HH:mm AM/PM format.
     * @param {string} body.endTime - End time of the test in HH:mm AM/PM format.
     * @param {string} body.notes - Additional notes for the test.
     * @param {string} body.technician - Name of the technician assigned to the test.
     * @returns {Promise} A promise that resolves when the test is scheduled.
     */
    (body) => {
      return axios.post(
        `${BACKEND_URL}/v1/scheduledTests/confirmRequest`,
        body,
        {
          headers: { ...authHeaders },
        }
      );
    }
  );
}
