import axios from "axios";
import { useMutation } from "react-query";
import { BACKEND_URL } from "../constants";
import useAuthHeaders from "../hooks/useAuthHeaders";

export default function useDowngradePlan(options) {
  const authHeaders = useAuthHeaders();

  return useMutation(
    /**
     *
     * @param {string} plan_id Plan ID
     * @returns
     */
    (plan_id) =>
      axios
        .post(
          `${BACKEND_URL}/v1/subscriptions/downgradeUserSubscription/${plan_id}`,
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
