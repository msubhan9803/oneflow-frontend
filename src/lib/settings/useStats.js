import axios from "axios";
import { useQuery } from "react-query";
import { BACKEND_URL } from "../constants";
import useAuthHeaders from "../hooks/useAuthHeaders";
import { z } from "zod";
import useAuth from "../hooks/useAuth";

const schema = z.object({
  totalCustomersCount: z.number(),
  totalRevenueAllRequests: z.number(),
  totalRevenueNetTermRequests: z.number(),
  totalTests: z.number(),
});

/**
 * @returns {import("react-query").UseQueryResult<z.infer<schema>}
 */
export default function useStats(options = {}) {
  const authHeaders = useAuthHeaders();
  const { role } = useAuth();

  return useQuery(
    ["stats", authHeaders?.Authorization, role],
    () =>
      axios
        .get(`${BACKEND_URL}/v1/settings/getStatsForAdmin`, {
          headers: authHeaders,
        })
        .then((res) => res.data),
    {
      ...options,
      enabled: !!authHeaders?.Authorization && role === "admin",
    }
  );
}
