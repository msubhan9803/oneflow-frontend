import axios from "axios";
import { useMutation } from "react-query";
import { BACKEND_URL } from "../constants";
import useAuthHeaders from "../hooks/useAuthHeaders";

export default function useCreateBillingSession(options) {
  const authHeaders = useAuthHeaders();

  return useMutation(
    /**
     *
     * @returns
     */
    () =>
      axios
        .post(
          `${BACKEND_URL}/v1/subscriptions/createBillingSession`,
          null,
          { headers: authHeaders }
        )
        .then((res) => res.data)
        .catch((error) => {
          if (error.response) throw error.response.data.error;
          else throw error;
        }),
    options
  );
}
