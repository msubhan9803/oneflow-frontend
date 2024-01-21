import { useMutation } from "react-query";
import useAuthHeaders from "../hooks/useAuthHeaders";
import { BACKEND_URL } from "../constants";
import axios from "axios";

export default function useAddExtraTests() {
  const authHeaders = useAuthHeaders();

  return useMutation(
    /**
     * a mutator function to update request
     * @param {string} id
     */
    ({ id, numberOfTests, extraCost, reasonDescription }) =>
      axios.post(
        `${BACKEND_URL}/v1/scheduledTests/addExtraTest?scheduledTestId=${id}&numberOfExtraBackflows=${numberOfTests}&extraCost=${extraCost}&reasonDescription=${reasonDescription}`,
        null,
        {
          headers: authHeaders,
        }
      )
  );
}
