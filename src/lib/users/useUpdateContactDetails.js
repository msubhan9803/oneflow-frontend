import axios from "axios";
import { useMutation } from "react-query";
import { BACKEND_URL } from "../constants";
import useAuthHeaders from "../hooks/useAuthHeaders";

// {
//   "firstName": "Mohammd Subhan",
//   "lastName": "User",
//   "fullName": "Mohammd Subhan User",
//   "email": "mohammadsubhan33@gmail.com",
//   "phoneNumber": "+923453423553",
//   "companyName": "Recreate Account after deletion"
// }

/**
 * @typedef {Object} ContactDetailsRequestBody
 * @property {string} firstName
 * @property {string} lastName
 * @property {string} fullName
 * @property {string} email
 * @property {string} phoneNumber
 * @property {string} companyName
 */

export default function useUpdateContactDetails() {
  const authHeaders = useAuthHeaders();

  return useMutation(
    /**
     *
     * @param {ContactDetailsRequestBody} data
     * @returns
     */
    (data) =>
      axios.post(`${BACKEND_URL}/v1/users/updateStripeAndAttatchStripeCustomerIdAndPmId`, data, {
        headers: authHeaders,
      })
  );
}
