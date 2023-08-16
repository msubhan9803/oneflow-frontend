import axios from "axios";
import { BACKEND_URL } from "../constants";

export default async function createJobsite(body, headers) {
  return axios
    .post(`${BACKEND_URL}/v1/jobsites/createJobsite`, body, {
      headers,
    })
    .then((res) => res.data);
}
