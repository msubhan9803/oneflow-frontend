import axios from "axios";
import { useMutation } from "react-query";
import { BACKEND_URL } from "../constants";
import useAuthHeaders from "../hooks/useAuthHeaders";

/**
 *
 * @param {import("react-query").UseMutationOptions<unknown, unknown, void, unknown>} options
 * @returns
 */
export default function useMarkPaid(options) {
  const authHeaders = useAuthHeaders();

  return useMutation(([id, newState]) => {
    return axios.post(
      `${BACKEND_URL}/v1/scheduledTests/toggleScheduledTestPaidState?scheduledTestId=${id}&newState=${newState}`,
      null,
      {
        headers: authHeaders,
      },
      options
    );
  });
}
