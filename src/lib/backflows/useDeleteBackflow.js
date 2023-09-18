import { useMutation } from "react-query";
import useAuthHeaders from "../hooks/useAuthHeaders";
import { BACKEND_URL } from "../constants";
import axios from "axios";

export default function useDeleteBackflow() {
  const authHeaders = useAuthHeaders();

  return useMutation(
    /**
     *
     * @param {string} id
     */
    (id) =>
      axios.delete(`${BACKEND_URL}/v1/backflows/deleteBackflowTest/${id}`, {
        headers: authHeaders,
      })
  );
}
