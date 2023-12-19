import { useQuery } from "react-query";
import useAuthHeaders from "../hooks/useAuthHeaders";
import { BACKEND_URL } from "../constants";
import axios from "axios";
import { z } from "zod";

const netPaymentTermSchema = z.object({
  fullName: z.string(),
  roleOrJobTitle: z.string(),
  phoneNumber: z.string(),
  email: z.string().optional(),
  paymentTerms: z.string(),
});

const currentSubscriptionPlanSchema = z.object({
  name: z.string(),
  maxJobsites: z.number(),
  price: z.number(),
  createdAt: z.string().datetime(),
  updatedAt: z.string().datetime(),
  id: z.string(),
});

const subscriptionsTrackingSchema = z.array(
  z.object({
    _id: z.string(),
    subscribedPlan: z.string(),
    subscriptionStartedDate: z.string().datetime(),
  })
);

const userSchema = z.object({
  netPaymentTerm: netPaymentTermSchema,
  role: z.string(),
  isEmailVerified: z.boolean(),
  isAccountEnabled: z.boolean(),
  isNetPaymentTermRequired: z.boolean(),
  accountType: z.string(),
  companyName: z.string(),
  email: z.string(),
  firstName: z.string(),
  lastName: z.string(),
  phoneNumber: z.string(),
  isTermsAndConditionsAccepted: z.boolean(),
  createdAt: z.string().datetime(),
  updatedAt: z.string().datetime(),
  currentSubscriptionPlan: currentSubscriptionPlanSchema,
  subscriptionsTracking: subscriptionsTrackingSchema,
  fullName: z.string(),
  id: z.string(),
  isNetTermsApprovedByAdmin: z.string().optional(),
  stripe: z
    .object({
      cardBrand: z.string().optional(),
      cardExpMonth: z.string().optional(),
      cardExpYear: z.string().optional(),
      cardLast4: z.string().optional(),
      paymentMethodId: z.string().optional(),
      stripeCustomerId: z.string().optional(),
    })
    .optional(),
});

const resultsSchema = z.array(userSchema);

const schema = z.object({
  results: resultsSchema,
  page: z.number(),
  limit: z.number(),
  totalPages: z.number(),
  totalResults: z.number(),
});

/**
 *
 * @returns {import("react-query").UseQueryResult<z.infer<schema>, unknown>}
 */
export default function useUsers({
  sortBy = {
    field: "",
    direction: "",
  },
  searchTerm = "",
  filters = {},
  pageIndex = 1,
  config = {},
  limit = 10,
  populate = "currentSubscriptionPlan",
} = {}) {
  const headers = useAuthHeaders();

  const sortParam =
    sortBy.field && sortBy.direction
      ? encodeURIComponent(`${sortBy.field}:${sortBy.direction}`)
      : "";

  const params = {
    populate,
    search: searchTerm,
    sortBy: sortParam ? sortParam.concat(",createdAt:desc") : "createdAt:desc",
    page: pageIndex,
    limit,
    ...filters,
  };

  return useQuery(
    ["users", headers, params],
    () =>
      axios
        .get(
          `${BACKEND_URL}/v1/users/getAllUsers?${Object.entries(params)
            .map(([key, value]) => value && `${key}=${value}`)
            .filter(Boolean)
            .join("&")}`,
          { headers }
        )
        .then((res) => res.data),
    {
      initialData: {
        results: [],
        page: 1,
        limit: 10,
        totalPages: 0,
        totalResults: 0,
      },
      enabled: !!headers?.Authorization,
      ...config,
    }
  );
}
