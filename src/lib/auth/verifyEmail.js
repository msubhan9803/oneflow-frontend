import axios from "axios";
import { BACKEND_URL } from "../constants";

/**
 *
 * @param {string} token
 */
export default async function verifyEmail(token, body) {
  try {
    const res = await axios.post(
      `${BACKEND_URL}/v1/auth/verify-email?token=${token}`,
      body
    );
    return res.data.message;
  } catch (error) {
    console.dir(error);
  }
}
