import axios from "axios";
import { useMutation } from "react-query";
import { BACKEND_URL } from "../constants";
import useAuthHeaders from "../hooks/useAuthHeaders";

export default function useUpdateCounty() {
  const authHeaders = useAuthHeaders();

  return useMutation((data) =>
    axios.put(`${BACKEND_URL}/v1/counties/updateCounty`, data, {
      headers: authHeaders,
    })
  );
}
