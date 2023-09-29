import axios from "axios";
import { useQuery } from "react-query";

export default function useCounties() {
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
