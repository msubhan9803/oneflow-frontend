import axios from "axios";
import { useMutation } from "react-query";
import { BACKEND_URL } from "../constants";
import useAuthHeaders from "../hooks/useAuthHeaders";

export default function useChangePassword(options) {
  const authHeaders = useAuthHeaders();

  return useMutation(
    /**
     *
     * @param {object} data
     * @param {string} data.currentPassword
     * @param {string} data.newPassword
     * @returns
     */
    (data) =>
      axios
        .post(`${BACKEND_URL}/v1/users/changePassword`, data, {
          headers: authHeaders,
        })
        .then((res) => res.data)
        .catch((error) => {
          if (error.response) throw error.response.data;
          else throw error; // unknown error
        }),
    options
  );
}
