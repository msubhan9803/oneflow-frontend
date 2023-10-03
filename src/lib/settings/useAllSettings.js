import axios from "axios";
import { useQuery } from "react-query";
import { BACKEND_URL } from "../constants";
import useAuthHeaders from "../hooks/useAuthHeaders";
import { z } from "zod";

const organizationSchema = z.object({
  _id: z.string(),
  nameOfOrganization: z.string(),
  organizationAddress: z.string(),
  organizationPhone: z.string(),
  organizationEmail: z.string().email(),
});

const technicianSchema = z.object({
  _id: z.string(),
  technicianName: z.string(),
  technicianPhone: z.string(),
});

const schema = z.object({
  rushFee: z.number(),
  serviceFee: z.number(),
  tax: z.number(),
  organizationsList: z.array(organizationSchema),
  techniciansList: z.array(technicianSchema),
  id: z.string(),
});

/**
 *
 * @returns {import("react-query").UseQueryResult<z.infer<schema>}
 */
export default function useAllSettings() {
  const authHeaders = useAuthHeaders();
  return useQuery(
    ["settings", authHeaders.Authorization],
    () =>
      axios
        .get(`${BACKEND_URL}/v1/settings/getAllAdminSettings`, {
          headers: authHeaders,
        })
        .then((res) => res.data),
    {
      enabled: !!authHeaders.Authorization,
    }
  );
}
