import axios from "axios";
import { BACKEND_URL } from "../constants";

export default async function createJobsite(body, headers, isEditMode) {
  if (isEditMode) {
    return axios
      .put(`${BACKEND_URL}/v1/jobsites/updateJobsite`, body, {
        headers,
      })
      .then((res) => res.data);
  }

  return axios
    .post(`${BACKEND_URL}/v1/jobsites/createJobsite`, body, {
      headers,
    })
    .then((res) => res.data);
}
