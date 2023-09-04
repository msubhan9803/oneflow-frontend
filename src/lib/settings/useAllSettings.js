import axios from "axios";
import { useQuery } from "react-query";
import { BACKEND_URL } from "../constants";
import useAuthHeaders from "../hooks/useAuthHeaders";
import { z } from "zod";

const schema = z.object({
  rushFee: z.number(),
  nameOfOrganization: z.string(),
  organizationAddress: z.string(),
  organizationPhone: z.string(),
  organizationEmail: z.string(),
  technicianName: z.string(),
  technicianPhone: z.string(),
  serviceFee: z.number(),
  tax: z.number(),
  id: z.string(),
});

export default function useAllSettings() {
  const authHeaders = useAuthHeaders();
  return useQuery(
    ["settings", authHeaders.Authorization],
    () =>
      axios
        .get(`${BACKEND_URL}/v1/settings/getAllAdminSettings`, {
          headers: authHeaders,
        })
        .then((res) => schema.safeParse(res.data)),
    {
      enabled: !!authHeaders.Authorization,
    }
  );
}
