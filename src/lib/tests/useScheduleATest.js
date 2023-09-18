import axios from "axios";
import { useMutation } from "react-query";
import { BACKEND_URL } from "../constants";
import useAuthHeaders from "../hooks/useAuthHeaders";

/**
 * Object representing various data related to a job.
 * @typedef {Object} JobData
 * @property {string} jobsiteId - The ID of the jobsite.
 * @property {string} primaryContactName - The primary contact's name.
 * @property {string} phoneNumber - The phone number.
 * @property {string} email - The email address.
 * @property {string} scheduledDate - The scheduled date in ISO 8601 format.
 * @property {string} preferredScheduledTime - The preferred scheduled time.
 * @property {number} numberOfBackflows - The number of backflows.
 * @property {string} newInstallationOrReplacement - Whether it's a new installation or replacement.
 * @property {string} anyLockedBackflows - Whether there are any locked backflows.
 * @property {string} anyBackflowInsideBuilding - Whether there are any backflows inside the building.
 * @property {string} anyLockedBackflowRequiringOnsiteStaff - Whether there are any locked backflows requiring onsite staff.
 * @property {string} isAlarm - Whether there's an alarm.
 * @property {string} isTestMode - Whether it's in test mode.
 * @property {string} additionalInstructions - Additional instructions.
 * @property {number} backflowTestFee - The backflow test fee.
 * @property {number} rushFee - The rush fee.
 * @property {number} tax - The tax amount.
 * @property {number} serviceFee - The service fee.
 * @property {number} total - The total amount.
 * @property {File} file - The file associated with the job.
 */

export default function useScheduleTest() {
  const authHeaders = useAuthHeaders();

  return useMutation(
    /**
     * Function that processes job data.
     * @param {JobData} data - The object containing data related to a job.
     */
    (data) => {
      const formData = new FormData();

      Object.entries(data).map(([key, value]) => formData.append(key, value));

      return axios.post(
        `${BACKEND_URL}/v1/scheduledTests/scheduledATest`,
        data,
        {
          headers: { ...authHeaders, "Content-Type": "multipart/form-data" },
        }
      );
    }
  );
}
