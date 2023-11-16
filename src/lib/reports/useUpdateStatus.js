import { useMutation } from "react-query";
import useAuthHeaders from "../hooks/useAuthHeaders";
import { BACKEND_URL } from "../constants";
import axios from "axios";

/**
 * @param {Omit<import("react-query").UseMutationOptions<import("react-query").AxiosResponse<any, any>, unknown, string[], unknown>, "mutationFn">} options
 */
export default function useUpdateStatus(options) {
  const authHeaders = useAuthHeaders();

  return useMutation(
    /**
     * a mutator function to update request
     * @param {string[]} params
     */
    ([id, newStatus]) => {
      return axios.post(
        `${BACKEND_URL}/v1/reports/updateReportStatus?reportId=${id}&newStatus=${newStatus}`,
        null,
        {
          headers: { ...authHeaders },
        }
      );
    },
    options
  );
}
