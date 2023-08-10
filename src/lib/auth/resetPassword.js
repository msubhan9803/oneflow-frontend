import axios from "axios";
import { BACKEND_URL } from "../constants";

/**
 *
 * @param {string} password
 * @param {string} token
 */
export default async function resetPassword(password, token) {
  try {
    const res = await axios.post(`${BACKEND_URL}/v1/auth/reset-password`, {
      password,
      token,
    });
    return res.data.message;
  } catch (error) {
    console.dir(error);
    return error;
  }
}
