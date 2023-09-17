import { useMutation } from "react-query";
import useAuthHeaders from "../hooks/useAuthHeaders";
import { BACKEND_URL } from "../constants";
import axios from "axios";

export default function useDeleteNote() {
  const authHeaders = useAuthHeaders();

  return useMutation(
    /**
     *
     * @param {string} id
     */
    (id) =>
      axios.delete(`${BACKEND_URL}/v1/notes/deleteNote/${id}`, {
        headers: authHeaders,
      })
  );
}
