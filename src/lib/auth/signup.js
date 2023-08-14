import axios from "axios";
import { AUTH_STATUS, BACKEND_URL } from "../constants";

/**
 *
 * @param {*} store
 * @param {Object} body
 * @param {string} body.accountType
 * @param {string} body.firstName
 * @param {string} body.lastName
 * @param {string} body.email
 * @param {string} body.phoneNumber
 * @param {string} body.companyName
 * @param {string} body.password
 * @param {boolean} body.isNetPaymentTermRequired
 * @param {Object} body.netPaymentTerm
 * @param {string} body.netPaymentTerm.fullName
 * @param {string} body.netPaymentTerm.roleOrJobTitle
 * @param {string} body.netPaymentTerm.phoneNumber
 * @param {string} body.netPaymentTerm.email
 * @param {string} body.netPaymentTerm.paymentTerms
 * @returns {Promise<string, string>}
 */

export default function signup(store, body) {
  return new Promise(async (resolve, reject) => {
    store.setStatus(AUTH_STATUS.loading);
    try {
      const res = await axios.post(`${BACKEND_URL}/v1/auth/register`, {
        ...body,
      });

      resolve(res.data.message);
    } catch (error) {
      console.dir(error);
      reject(error.response.data.error);
    }
  });
}
