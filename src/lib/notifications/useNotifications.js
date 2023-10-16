import axios from "axios";
import { useQuery } from "react-query";
import { BACKEND_URL } from "../constants";
import useAuthHeaders from "../hooks/useAuthHeaders";
import useAuth from "../hooks/useAuth";

/**
 * @typedef {Object} Notification
 * @property {boolean} read Notification read status
 * @property {string} _id Notification ID
 * @property {string} notificationType Notification type
 * @property {string} userId User ID
 * @property {string} title Notification title
 * @property {string} bodyText Notification body text
 * @property {Object} data Notification data
 * @property {string} data.scheduledTestId Jobsite scheduled test ID
 * @property {string} data.jobsiteId Jobsite ID
 * @property {string} createdAt Notification creation date
 * @property {string} updatedAt Notification update date
 * @property {number} __v Notification version
 */

/**
 *
 * @returns {import("react-query").UseQueryResult<Notification[]>} Notifications
 */
export default function useNotifications() {
  const authHeaders = useAuthHeaders();

  const { user } = useAuth();

  return useQuery(
    ["notifications", user?.id, authHeaders],
    () =>
      axios
        .get(
          `${BACKEND_URL}/v1/notifications/gellAllUserNotifications/${user?.id}`,
          {
            headers: authHeaders,
          }
        )
        .then((res) => res.data),
    {
      enabled: !!authHeaders?.Authorization && !!user?.id,
      initialData: [],
    }
  );
}
