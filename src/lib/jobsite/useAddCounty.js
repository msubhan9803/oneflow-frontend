import axios from "axios";
import { useMutation } from "react-query";
import { BACKEND_URL } from "../constants";
import useAuthHeaders from "../hooks/useAuthHeaders";

/**
 * @param {Omit<import("react-query").UseMutationOptions<import("react-query").AxiosResponse<any, any>, unknown, string[], unknown>, "mutationFn">} options
 * @returns
 */
export default function useAddCounty(options) {
  const authHeaders = useAuthHeaders();

  return useMutation(
    /**
     * @param {string} name - The name of the new county
     */
    (name) => {
      return axios.post(
        `${BACKEND_URL}/v1/counties/createCounty`,
        {
          name,
        },
        {
          headers: authHeaders,
        }
      );
    },
    options
  );
}
