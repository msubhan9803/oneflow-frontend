import axios from "axios";
import { useMutation } from "react-query";
import { BACKEND_URL } from "../constants";
import useAuthHeaders from "../hooks/useAuthHeaders";

export default function useRegisterUser() {
  const authHeaders = useAuthHeaders();

  return useMutation(
    /**
     * Register a new user with the provided information.
     *
     * @param {Object} userData - User registration data.
     * @param {string} userData.accountType - The type of the user account (e.g., "commercial").
     * @param {string} userData.firstName - The first name of the user.
     * @param {string} userData.lastName - The last name of the user.
     * @param {string} userData.email - The user's email address.
     * @param {string} userData.phoneNumber - The user's phone number.
     * @param {string} userData.companyName - The name of the user's company.
     * @param {string} userData.password - The user's password.
     * @param {boolean} userData.isNetPaymentTermRequired - Indicates if net payment terms are required.
     * @param {Object} userData.netPaymentTerm - Net payment term information.
     * @param {string} userData.netPaymentTerm.fullName - Full name associated with net payment terms.
     * @param {string} userData.netPaymentTerm.roleOrJobTitle - Role or job title associated with net payment terms.
     * @param {string} userData.netPaymentTerm.phoneNumber - Phone number associated with net payment terms.
     * @param {string} userData.netPaymentTerm.email - Email address associated with net payment terms.
     * @param {string} userData.netPaymentTerm.paymentTerms - Payment terms (e.g., "net20").
     * @param {boolean} userData.isTermsAndConditionsAccepted - Indicates if terms and conditions are accepted.
     */
    (body) =>
      axios.post(
        `${BACKEND_URL}/v1/auth/newCustomerRegistrationByAdmin`,
        body,
        {
          headers: authHeaders,
        }
      )
  );
}
