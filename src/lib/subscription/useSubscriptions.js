import axios from "axios";
import { useQuery } from "react-query";
import useAuthHeaders from "../hooks/useAuthHeaders";
import { BACKEND_URL } from "../constants";
import { z } from "zod";

const pricingSchema = z.array(
  z.object({
    name: z.string(),
    maxJobsites: z.number(),
    price: z.number(),
    createdAt: z.string(), // You can use a more specific date schema if needed
    updatedAt: z.string(), // You can use a more specific date schema if needed
    id: z.string(),
  })
);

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
