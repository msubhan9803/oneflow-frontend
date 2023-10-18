import axios from "axios";
import { useQuery } from "react-query";
import { BACKEND_URL } from "../constants";
import { AxiosError } from "axios";

/**
 *
 * @param {string} requestNumber
 * @returns {import("react-query").UseQueryResult}
 */
export default function useRescheduleTest(requestNumber) {
  return useQuery(
    ["rescheduleTest", requestNumber],
    () =>
      axios
        .post(
          `${BACKEND_URL}/v1/scheduledTests/rescheduleTest?previousRequestNumber=${requestNumber}`
        )
        .then((res) => res.data)
        .catch((error) => {
          if (error instanceof AxiosError) {
            throw error?.response?.data;
          } else throw error;
        }),
    {
      enabled: !!requestNumber,
    }
  );
}
