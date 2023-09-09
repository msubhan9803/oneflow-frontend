import axios from "axios";
import { useMutation } from "react-query";
import { BACKEND_URL } from "../constants";
import useAuthHeaders from "../hooks/useAuthHeaders";

export default function useDeleteUser() {
  const authHeaders = useAuthHeaders();

  return useMutation(
    /**
     * a function to delete the user
     * @param {string} id User ID
     */
    (id) =>
      axios.delete(`${BACKEND_URL}/v1/users/deleteUser/${id}`, {
        headers: authHeaders,
      })
  );
}
