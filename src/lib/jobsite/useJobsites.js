import { useQuery } from "react-query";
import useAuthHeaders from "../hooks/useAuthHeaders";
import { BACKEND_URL } from "../constants";
import axios from "axios";
import useAuth from "../hooks/useAuth";

/**
 * Represents an individual job site.
 * @typedef {Object} JobSite
 * @property {boolean} autoTestAnnually
 * @property {string} status
 * @property {string} name
 * @property {string} county
 * @property {string} streetAddress
 * @property {number} latitude
 * @property {number} longitude
 * @property {string} billingAddress
 * @property {string} createdByUser
 * @property {string} createdAt
 * @property {string} updatedAt
 * @property {boolean} isEditable
 * @property {string} id
 */

/**
 * Represents a collection of job sites with pagination information.
 * @typedef {Object} JobSiteCollection
 * @property {JobSite[]} results
 * @property {number} page
 * @property {number} limit
 * @property {number} totalPages
 * @property {number} totalResults
 * @property {number} userJobsitesCount
 * @property {number} userPlanMaxJobsites
 */

/**
 * Custom hook to fetch job sites.
 * @returns {import("react-query").UseQueryResult<JobSiteCollection>}
 */
export default function useJobsites({
  sortBy = {},
  searchTerm = "",
  filters = {},
  pageIndex = 1,
  config = {},
  limit = 10,
  populate = "createdByUser",
} = {}) {
  const headers = useAuthHeaders();
  const { user } = useAuth();

  const sortParam = Object.entries(sortBy)
    .map(([key, value]) => (value ? `${key}:${value}` : ""))
    .filter(Boolean)
    .join(",");

  const params = {
    populate,
    search: searchTerm,
    sortBy: sortParam,
    page: pageIndex,
    limit,
    ...filters,
  };

  const endpoint = user?.role === "admin" ? "getAllJobsites" : "getMyJobsites";

  return useQuery(
    ["jobsites", headers, user?.role, params],
    () =>
      axios
        .get(
          `${BACKEND_URL}/v1/jobsites/${endpoint}?${Object.entries(params)
            .map(([key, value]) => value && `${key}=${value}`)
            .filter(Boolean)
            .join("&")}`,
          { headers }
        )
        .then((res) => res.data),
    {
      initialData: {
        results: [],
        page: 1,
        limit: 10,
        totalPages: 0,
        totalResults: 0,
      },
      enabled: !!headers?.Authorization && !!user?.role,
      ...config,
    }
  );
}
