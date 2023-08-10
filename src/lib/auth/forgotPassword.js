import axios from "axios";
import { BACKEND_URL } from "../constants";

/**
 *
 * @param {string} email
 */
export default async function forgotPassword(email) {
  try {
    const res = await axios.post(
      `${BACKEND_URL}/v1/auth/forgot-password?email=${email}`
    );
    return res.data.message;
  } catch (error) {
    console.dir(error);
    return error;
  }
}
