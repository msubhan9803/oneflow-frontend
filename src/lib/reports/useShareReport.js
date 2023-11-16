import axios from "axios";
import { useMutation } from "react-query";
import { BACKEND_URL } from "../constants";
import useAuthHeaders from "../hooks/useAuthHeaders";
import { omit, pick } from "../utils";

/**
 * Object representing data related to a backflows.
 * @typedef {Object} ShareDetails
 * @property {string} reportId
 * @property {string} subject
 * @property {string} message
 * @property {string[]} sendTo
 * @property {File[]} files - An array of files associated with the backflow.
 */

/**
 * @param {Omit<import("react-query").UseMutationOptions<import("react-query").AxiosResponse<any, any>, unknown, string[], unknown>, "mutationFn">} options
 * @returns
 */
export default function useShareReport(options) {
  const authHeaders = useAuthHeaders();

  return useMutation(
    /**
     * Function that processes backflow data.
     * @param {ShareDetails} data - The object containing data related to a backflow.
     */
    (data) => {
      const formData = new FormData();

      const appendToFormData = ([key, value]) => {
        if (value instanceof Array) {
          value.forEach((v) => formData.append(key, v));
        } else formData.append(key, value);
      };

      Object.entries(omit(data, ["ccList", "sendTo"])).map(appendToFormData);

      formData.append("ccList", JSON.stringify(data.ccList));
      formData.append("sendTo", JSON.stringify(data.sendTo));

      return axios.post(
        `${BACKEND_URL}/v1/reports/shareReportByEmail`,
        formData,
        {
          headers: { ...authHeaders, "Content-Type": "multipart/form-data" },
        }
      );
    },
    options
  );
}
