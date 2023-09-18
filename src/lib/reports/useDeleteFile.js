import { useMutation } from "react-query";
import useAuthHeaders from "../hooks/useAuthHeaders";
import { BACKEND_URL } from "../constants";
import axios from "axios";

/**
 *
 * @param {Omit<import("react-query").UseMutationOptions<import("react-query").AxiosResponse<any, any>, unknown, string[], unknown>, "mutationFn">} options
 * @returns
 */
export default function useDeleteFile(options) {
  const authHeaders = useAuthHeaders();

  return useMutation(
    /**
     *
     * @param {string[]} params
     */
    ([id, file]) =>
      axios.delete(
        `${BACKEND_URL}/v1/reports/deleteFileFromReport?reportId=${id}&fileKey=${encodeURIComponent(
          file
        )}`,
        {
          headers: authHeaders,
        }
      ),
    options
  );
}
