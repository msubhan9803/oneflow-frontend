import axios from "axios";
import { useQuery } from "react-query";
import useAuthHeaders from "../hooks/useAuthHeaders";
import { BACKEND_URL } from "../constants";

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
    }
  );
}
