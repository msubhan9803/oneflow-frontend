import axios from "axios";
import { useQuery } from "react-query";
import { BACKEND_URL } from "../constants";
import useAuthHeaders from "../hooks/useAuthHeaders";
import { z } from "zod";

const LogItemSchema = z.object({
  scheduledRequestRef: z.string(),
  reasonDescription: z.string().optional(),
  logMessage: z.string(),
  logDescription: z.string().optional(),
  reasonDescription: z.string().optional(),
  createdByUser: z.string().optional(),
  createdAt: z.string().datetime(), // Assuming the date-time format
  updatedAt: z.string().datetime(), // Assuming the date-time format
  id: z.string(),
});

const schema = z.array(LogItemSchema);

/**
 *
 * @param {string} id the id of the test
 * @param {"id" | "service_number"} type the type of id
 */
export default function useRequestLogs(id, type) {
  const authHeaders = useAuthHeaders();

  return useQuery(
    ["request-log", id],
    () =>
      axios
        .get(
          `${BACKEND_URL}/v1/scheduledTests/${
            type === "id"
              ? "getAllRequestLogsByScheduledId"
              : "getScheduledTestByServiceConfirmationNumber"
          }/${encodeURIComponent(id)}`,
          { headers: authHeaders }
        )
        .then((res) => schema.parse(res.data)),
    {
      enabled: !!authHeaders.Authorization && !!id,
    }
  );
}
