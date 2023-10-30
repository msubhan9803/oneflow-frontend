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
    ([id, newStatus, details]) => {
      return axios
        .post(
          `${BACKEND_URL}/v1/scheduledTests/updateScheduleTestStatus?scheduledTestId=${id}&newStatus=${newStatus}${
            details ? `&details=${encodeURIComponent(details)}` : ""
          }`,
          null,
          {
            headers: { ...authHeaders },
          }
        )
        .then((res) => res.data);
    },
    options
  );
}
