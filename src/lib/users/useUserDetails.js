import axios from "axios";
import { useQuery } from "react-query";
import { BACKEND_URL } from "../constants";
import useAuthHeaders from "../hooks/useAuthHeaders";
import { z } from "zod";
import { planSchema } from "../subscription/useSubscriptions";

const userSchema = z.object({
  netPaymentTerm: z.object({
    fullName: z.string(),
    roleOrJobTitle: z.string(),
    phoneNumber: z.string(),
    email: z.string(),
    paymentTerms: z.string(),
  }),
  stripe: {
    cardBrand: z.string(),
    cardExpMonth: z.string(),
    cardExpYear: z.string(),
    cardLast4: z.string(),
    country: z.string().optional(),
    paymentMethodId: z.string(),
    stripeCustomerId: z.string(),
    zipCode: z.string().optional(),
  },
  role: z.string(),
  isEmailVerified: z.boolean(),
  isAccountEnabled: z.boolean(),
  isAccountDeleted: z.boolean(),
  isNetPaymentTermRequired: z.boolean(),
  accountType: z.string(),
  firstName: z.string(),
  lastName: z.string(),
  email: z.string(),
  phoneNumber: z.string(),
  companyName: z.string().optional().nullable(),
  isTermsAndConditionsAccepted: z.boolean(),
  currentSubscriptionPlan: planSchema,
  isNetTermsApprovedByAdmin: z.string().optional().nullable(),
  createdAt: z.string(),
  updatedAt: z.string(),
  fullName: z.string(),
  id: z.string(),
  creditPoint: z.number().optional().nullable(),
});

/**
 * @typedef {z.infer<userSchema>} User
 */

/**
 *
 * @param {string} id
 * @param {ReturnType<typeof useAuthHeaders>} authHeaders
 * @param {import("react-query").QueryOptions<User>} options
 * @returns {import("react-query").UseQueryResult<User>}
 */
export default function useUserDetails(id, authHeaders, options = {}) {
  return useQuery(
    ["user-details", id, authHeaders],
    () =>
      axios
        .get(`${BACKEND_URL}/v1/users/getUserById/${id}`, {
          headers: authHeaders,
        })
        .then((res) => res.data),
    {
      enabled:
        !!id && !!authHeaders.Authorization && !!(options.enabled ?? true),
      ...options,
    }
  );
}
