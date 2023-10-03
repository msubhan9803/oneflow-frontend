import axios from "axios";
import { useQuery } from "react-query";
import useAuthHeaders from "../hooks/useAuthHeaders";
import { BACKEND_URL } from "../constants";
import { z } from "zod";

const schema = z.array(
  z.object({
    commercialRateList: z.array(z.number()),
    residentialRateList: z.array(z.number()),
    name: z.string(),
    createdAt: z.string(),
    updatedAt: z.string(),
    id: z.string(),
  })
);

/**
  @returns {import("react-query").UseQueryResult<z.infer<schema>>}
*/
export default function useCounties() {
  const authHeaders = useAuthHeaders();

  return useQuery(
    ["counties"],
    () =>
      axios
        .get(`${BACKEND_URL}/v1/counties/getAllCounties`, {
          headers: authHeaders,
        })
        .then((res) => res.data),
    {
      initialData: [],
      enabled: !!authHeaders.Authorization,
    }
  );
}
