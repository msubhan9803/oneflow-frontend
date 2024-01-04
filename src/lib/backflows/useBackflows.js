import axios from "axios";
import { Query, useQuery } from "react-query";
import { BACKEND_URL } from "../constants";
import useAuthHeaders from "../hooks/useAuthHeaders";

/**
 * Represents an object containing results and metadata for a report.
 * @typedef {Object} BackflowResults
 * @property {Array<BackflowResult>} results - An array of report results.
 * @property {number} page - The current page of results.
 * @property {number} limit - The maximum number of results per page.
 * @property {number} recordsCount - The total count of records in the results.
 * @property {number} totalPages - The total number of pages.
 * @property {number} totalResults - The total number of results.
 */

/**
 * Represents a report result.
 * @typedef {Object} BackflowResult
 * @property {string} _id - The unique identifier for the report result.
 * @property {Array<string>} snapshots - An array of snapshot filenames.
 * @property {string} reportRef - The reference to the parent report.
 * @property {string} serialNumber - The serial number of the device.
 * @property {string} make - The make of the device.
 * @property {string} model - The model of the device.
 * @property {string} deviceLocation - The location of the device.
 * @property {string} status - The status of the device (e.g., "passed" or "failed").
 * @property {string} details - Additional details about the device.
 * @property {string} scheduledTestRef - The reference to the scheduled test.
 * @property {string} jobsiteRef - The reference to the jobsite where the device is located.
 * @property {string} createdAt - The date and time when the result was created.
 * @property {string} updatedAt - The date and time when the result was last updated.
 * @property {number} __v - The version number.
 * @property {number} snapshotsLength - The number of snapshots associated with the result.
 * @property {string} makeModelSize - A combined string of make and model (e.g., "FEBCO - 6725s").
 */

/**
 * @param {string} id ID
 * @param {"report_id" | "jobsite_id" | "test_id"} id_type
 * @returns {import("react-query").UseQueryResult<BackflowResults, unknown>}
 */
export default function useBackflows(
  id,
  id_type,
  {
    sortBy = {
      field: "",
      direction: "",
    },
    searchTerm = "",
    filters = {},
    pageIndex = 1,
    config = {},
    limit = 10,
    populate = "createdByUser,jobsiteRef,scheduledTestRef",
  } = {}
) {
  const headers = useAuthHeaders();

  const sortParam =
    sortBy.field && sortBy.direction
      ? encodeURIComponent(`${sortBy.field}:${sortBy.direction}`)
      : "";

  const params = {
    populate,
    search: searchTerm,
    sortBy: sortParam,
    page: pageIndex,
    limit,
    ...filters,
  };

  const endpoint = {
    report_id: "getBackflowsByReportId",
    jobsite_id: "getBackflowsByJobsiteId",
    test_id: "getBackflowsByScheduledTestId",
  }[id_type];

  return useQuery(
    ["backflows", headers, id, params],
    () =>
      axios
        .get(
          `${BACKEND_URL}/v1/backflows/${endpoint}/${id}?${Object.entries(
            params
          )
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
        limit,
        totalPages: 0,
        totalResults: 0,
      },
      enabled: !!headers?.Authorization && !!id,
      ...config,
    }
  );
}
