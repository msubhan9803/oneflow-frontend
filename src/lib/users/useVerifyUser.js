import axios from "axios";
import { useMutation } from "react-query";
import { BACKEND_URL } from "../constants";
import useAuthHeaders from "../hooks/useAuthHeaders";

export default function useVerifyUser() {
  const authHeaders = useAuthHeaders();

  return useMutation(
    /**
     * a function to delete the user
     * @param {string} id User ID
     */
    (id) =>
      axios.post(
        `${BACKEND_URL}/v1/auth/verifyAccountByAdmin?userId=${id}`,
        null,
        {
          headers: authHeaders,
        }
      )
  );
}
