import { useMutation } from "react-query";
import useAuthHeaders from "../hooks/useAuthHeaders";
import { BACKEND_URL } from "../constants";
import axios from "axios";

export default function useApplyTripFee() {
  const authHeaders = useAuthHeaders();

  return useMutation(
    /**
     * a mutator function to update request
     * @param {string} id
     * @param {string} tripFee
     */
    ({ id, tripFee }) => {
      return axios.post(
        `${BACKEND_URL}/v1/scheduledTests/applyTripFee?scheduledTestId=${id}&tripFee=${tripFee}`,
        null,
        {
          headers: { ...authHeaders },
        }
      );
    }
  );
}
