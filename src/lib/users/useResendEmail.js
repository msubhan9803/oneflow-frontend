import axios from "axios";
import { useMutation } from "react-query";
import { BACKEND_URL } from "../constants";
import useAuthHeaders from "../hooks/useAuthHeaders";

export default function useResendEmail() {
  const authHeaders = useAuthHeaders();

  return useMutation(
    /**
     * a function to delete the user
     * @param {string} id User ID
     */
    (id) =>
      axios.post(
        `${BACKEND_URL}/v1/auth/adminResendVerificationEmail?userId=${id}`,
        null,
        {
          headers: authHeaders,
        }
      )
  );
}
