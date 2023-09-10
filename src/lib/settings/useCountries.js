import axios from "axios";
import { useQuery } from "react-query";
import { BACKEND_URL } from "../constants";
import useAuthHeaders from "../hooks/useAuthHeaders";
import { z } from "zod";

const schema = z.array(
  z.object({
    label: z.string(),
    value: z.string(),
  })
);

export default function useCountries() {
  const authHeaders = useAuthHeaders();

  return useQuery(
    ["countries", authHeaders],
    () =>
      axios
        .get(`${BACKEND_URL}/v1/general/getAllCountries`, {
          headers: authHeaders,
        })
        .then((res) => schema.parse(res.data)),
    {
      enabled: !!authHeaders.Authorization,
    }
  );
}
