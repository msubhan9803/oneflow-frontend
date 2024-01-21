import axios from "axios";
import useAuthHeaders from "../hooks/useAuthHeaders";
import { BACKEND_URL } from "../constants";
import { useQuery } from "react-query";

/**
 * Retrieves all jobsites associated with a specific user.
 *
 * @param {number} userId - The ID of the user
 * @return {import("react-query").UseQueryResult<import("./useJobsites").Jobsite[]>} An array of jobsites associated with the user
 */
export default function useJobsitesByUserId(userId) {
  const authHeaders = useAuthHeaders();

  return useQuery(
    ["jobsites-by-user-id", userId, authHeaders.Authorization],
    () =>
      axios
        .get(`${BACKEND_URL}/v1/jobsites/getJobsiteByUserId/${userId}`, {
          headers: authHeaders,
        })
        .then((res) => res.data),
    {
      enabled: !!authHeaders.Authorization && !!userId,
    }
  );
}
