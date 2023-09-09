import axios from "axios";
import { useMutation } from "react-query";
import { BACKEND_URL } from "../constants";
import useAuthHeaders from "../hooks/useAuthHeaders";

export default function useMarkPaid() {
  const authHeaders = useAuthHeaders();

  return useMutation(([id, newState]) => {
    axios.post(
      `${BACKEND_URL}/v1/scheduledTests/toggleScheduledTestPaidState?scheduledTestId=${id}&newState=${newState}`,
      null,
      {
        headers: authHeaders,
      }
    );
  });
}
