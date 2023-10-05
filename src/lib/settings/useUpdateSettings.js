import axios from "axios";
import { useMutation } from "react-query";
import { BACKEND_URL } from "../constants";
import useAuthHeaders from "../hooks/useAuthHeaders";

export default function useUpdateSettings(options) {
  const authHeaders = useAuthHeaders();

  return useMutation(
    (data) =>
      axios.put(`${BACKEND_URL}/v1/settings/updateAdminSettings`, data, {
        headers: authHeaders,
      }),
    options
  );
}
