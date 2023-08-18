import axios from "axios";
import { useQuery } from "react-query";
import { BACKEND_URL } from "../constants";
import useAuthHeaders from "../hooks/useAuthHeaders";

/**
 * @typedef {Object} County
 * @property {string} name
 * @property {string} createdAt
 * @property {string} updatedAt
 * @property {string} id
 */

/**
 * @typedef {Object} Jobsite
 * @property {boolean} autoTestAnnually
 * @property {string} status
 * @property {string} name
 * @property {County} county
 * @property {string} streetAddress
 * @property {number} latitude
 * @property {number} longitude
 * @property {string} billingAddress
 * @property {string} createdByUser
 * @property {string} createdAt
 * @property {string} updatedAt
 * @property {string} id
 */

/**
 * Custom hook to fetch jobsite data by ID.
 *
 * @param {string} id - The ID of the jobsite to fetch.
 * @returns {import("react-query").UseQueryResult<Jobsite>} The query result containing jobsite data.
 */
export default function useJobsite(id) {
  const authHeaders = useAuthHeaders();

  return useQuery(
    ["jobsite", id],
    () =>
      axios
        .get(`${BACKEND_URL}/v1/jobsites/getJobsiteById/${id}`, {
          headers: authHeaders,
        })
        .then((res) => res.data),
    { enabled: !!authHeaders?.Authorization }
  );
}
