import axios from "axios";
import { useQuery } from "react-query";
import { BACKEND_URL } from "../constants";
import useAuthHeaders from "../hooks/useAuthHeaders";

/**
 *
 * @param {string} id Jobsite ID
 * @param {number} backflows number of backflows
 * @returns {import("react-query").UseQueryResult<{ratePerBackflowTest: number}>}
 */
export default function useBackendCalculations(id, backflows, options = {}) {
  const authHeaders = useAuthHeaders();

  return useQuery(
    ["calcs", id, backflows, authHeaders],
    () =>
      axios
        .get(
          `${BACKEND_URL}/v1/scheduledTests/getCostCalculation?jobsiteId=${id}&numberOfBackflow=${backflows}`,
          { headers: authHeaders }
        )
        .then((res) => res.data),
    {
      enabled: !!id && !!backflows,
      initialData: { ratePerBackflowTest: 0 },
      ...options,
    }
  );
}
