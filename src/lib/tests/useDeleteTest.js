import axios from "axios";
import { useMutation } from "react-query";
import { BACKEND_URL } from "../constants";
import useAuthHeaders from "../hooks/useAuthHeaders";

export default function useDeleteTest() {
  const authHeaders = useAuthHeaders();

  return useMutation(
    /**
     * a function to delete the test
     * @param {string} id Test ID
     */
    (id) =>
      axios.delete(
        `${BACKEND_URL}/v1/scheduledTests/deleteScheduledTestById/${id}`,
        {
          headers: authHeaders,
        }
      )
  );
}
