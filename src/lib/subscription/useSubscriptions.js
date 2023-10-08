import axios from "axios";
import { useQuery } from "react-query";
import useAuthHeaders from "../hooks/useAuthHeaders";
import { BACKEND_URL } from "../constants";
import { z } from "zod";

export const planSchema = z.object({
  name: z.string(),
  maxJobsites: z.number(),
  price: z.number(),
  featuresList: z.array(z.string()),
  dueToday: z.number(),
  tax: z.number(),
  createdAt: z.string(),
  updatedAt: z.string(),
  id: z.string(),
});

/**
 * @typedef {z.infer<planSchema>} Plan
 */

const pricingSchema = z.array(planSchema);

/**
  @returns {import("react-query").UseQueryResult<z.infer<pricingSchema>>}
*/
export default function useSubscriptions() {
  const authHeaders = useAuthHeaders();

  return useQuery(
    ["subscriptions"],
    () =>
      axios
        .get(`${BACKEND_URL}/v1/subscriptions/getAllSubscriptions`, {
          headers: authHeaders,
        })
        .then((res) => res.data),
    {
      initialData: [],
      enabled: !!authHeaders.Authorization,
    }
  );
}
