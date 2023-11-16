import axios from "axios";
import { useQuery } from "react-query";
import useAuthHeaders from "../hooks/useAuthHeaders";
import { BACKEND_URL } from "../constants";
import { z } from "zod";

const countySchema = z.object({
  commercialRateList: z.array(z.number()),
  residentialRateList: z.array(z.number()),
  name: z.string(),
  createdAt: z.string(),
  updatedAt: z.string(),
  id: z.string(),
});

const schema = z.array(countySchema);

/**
 * @typedef {z.infer<countySchema>} County
 */

/**
  @returns {import("react-query").UseQueryResult<z.infer<schema>>}
*/
export default function useCountiesRefetchDisabled() {
  const authHeaders = useAuthHeaders();

  return useQuery(
    ["countiesRefDisabled"],
    () =>
      axios
        .get(`${BACKEND_URL}/v1/counties/getAllCounties`, {
          headers: authHeaders,
        })
        .then((res) => res.data),
    {
      initialData: [],
      enabled: false,
    }
  );
}
