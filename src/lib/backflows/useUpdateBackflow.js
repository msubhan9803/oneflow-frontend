import axios from "axios";
import { useMutation } from "react-query";
import { BACKEND_URL } from "../constants";
import useAuthHeaders from "../hooks/useAuthHeaders";
import { omit, pick } from "../utils";

/**
 * Object representing data related to a backflows.
 * @typedef {Object} BackflowDetails
 * @property {string} reportRef - The report reference.
 * @property {string} serialNumber - The serial number.
 * @property {string} make - The make.
 * @property {string} model - The model.
 * @property {string} deviceLocation - The location of the device.
 * @property {string} status - The status of the backflow.
 * @property {string} details - The backflow details.
 * @property {string} id - The backflow id.
 * @property {string[]} deletedSnapshots - An array of snapshot filenames.
 * @property {File[]} files - An array of files associated with the backflow.
 */

/**
 * @param {Omit<import("react-query").UseMutationOptions<import("react-query").AxiosResponse<any, any>, unknown, string[], unknown>, "mutationFn">} options
 * @returns
 */
export default function useUpdateBackflow(options) {
  const authHeaders = useAuthHeaders();

  return useMutation(
    /**
     * Function that processes backflow data.
     * @param {BackflowDetails} data - The object containing data related to a backflow.
     */
    (data) => {
      const formData = new FormData();

      const appendToFormData = ([key, value]) => {
        if (value instanceof Array) {
          value.forEach((v) => formData.append(key, v));
        } else formData.append(key, value);
      };

      Object.entries(omit(data, ["id", "deletedSnapshots"])).map(
        appendToFormData
      );

      formData.append(
        "deletedSnapshots",
        JSON.stringify(data.deletedSnapshots)
      );

      return axios.put(
        `${BACKEND_URL}/v1/backflows/updateBackflowTest/${data.id}`,
        formData,
        {
          headers: { ...authHeaders, "Content-Type": "multipart/form-data" },
        }
      );
    },
    options
  );
}
