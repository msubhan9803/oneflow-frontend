import axios from "axios";
import { useMutation } from "react-query";
import { BACKEND_URL } from "../constants";
import useAuthHeaders from "../hooks/useAuthHeaders";

export default function useUpdateCreditPoints(options) {
  const authHeaders = useAuthHeaders();

  /**
   * @param {object} body
   * @param {string} body.id
   * @param {number} body.points
   */
  return useMutation(
    ({ id, points }) =>
      axios.post(
        `${BACKEND_URL}/v1/users/updateCreditPointForUser`,
        {
          userId: id,
          creditPoint: points,
        },
        { headers: authHeaders }
      ),
    options
  );
}
