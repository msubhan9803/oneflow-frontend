import { useQuery } from "react-query";
import useAuthHeaders from "../hooks/useAuthHeaders";
import { BACKEND_URL, TEST_STATUSES } from "../constants";
import axios from "axios";
import useAuth from "../hooks/useAuth";
import { z } from "zod";

// Define schemas for nested objects
const statusTrackingSchema = z.object({
  pending: z.object({
    time: z.string(),
    message: z.string(),
  }),
  scheduled: z.object({
    time: z.string(),
    message: z.string(),
  }),
  repairsNeeded: z.object({
    time: z.string(),
    details: z.string(),
    message: z.string(),
  }),
  passed: z.object({
    time: z.string(),
    message: z.string(),
  }),
  notAvailable: z.object({
    time: z.string(),
    message: z.string(),
  }),
});

const createdByUserNetPaymentTermSchema = z.object({
  fullName: z.string(),
  roleOrJobTitle: z.string(),
  phoneNumber: z.string(),
  email: z.string(),
  paymentTerms: z.string(),
});

const createdByUserSubscriptionSchema = z.object({
  _id: z.string(),
  subscribedPlan: z.string(),
  subscriptionStartedDate: z.string(),
});

const createdByUserSchema = z.object({
  netPaymentTerm: createdByUserNetPaymentTermSchema,
  role: z.string(),
  isEmailVerified: z.boolean(),
  isNetPaymentTermRequired: z.boolean(),
  accountType: z.string(),
  firstName: z.string(),
  lastName: z.string(),
  email: z.string(),
  phoneNumber: z.string(),
  companyName: z.string(),
  isTermsAndConditionsAccepted: z.boolean(),
  createdAt: z.string(),
  updatedAt: z.string(),
  currentSubscriptionPlan: z.string(),
  subscriptionsTracking: z.array(createdByUserSubscriptionSchema),
  id: z.string(),
});

const jobsiteIdSchema = z.union([
  z.string(),
  z.object({
    autoTestAnnually: z.boolean(),
    status: z.string(),
    lastTestDate: z.string(),
    name: z.string(),
    county: z.string(),
    streetAddress: z.string(),
    latitude: z.number(),
    longitude: z.number(),
    billingAddress: z.string(),
    createdByUser: z.string(),
    createdAt: z.string(),
    updatedAt: z.string(),
    id: z.string(),
  }),
]);

const objectSchema = z.object({
  stripe: z.object({
    products: z.array(z.unknown()), // Empty array of unknown types
  }),
  statusTracking: statusTrackingSchema,
  isNetTerms: z.boolean(),
  rushFee: z.number(),
  dueIn: z.string(),
  termsAndConditionsAccepted: z.boolean(),
  currentStatus: z.enum(TEST_STATUSES),
  jobsiteId: jobsiteIdSchema,
  primaryContactName: z.string(),
  phoneNumber: z.string(),
  email: z.string(),
  scheduledDate: z.string(),
  preferredScheduledTime: z.string(),
  numberOfBackflows: z.number(),
  newInstallationOrReplacement: z.boolean(),
  anyLockedBackflows: z.string(),
  anyBackflowInsideBuilding: z.string(),
  anyLockedBackflowRequiringOnsiteStaff: z.string(),
  isAlarm: z.string(),
  isTestMode: z.string(),
  additionalInstructions: z.string(),
  backflowTestFee: z.number(),
  tax: z.number(),
  serviceFee: z.number(),
  total: z.number(),
  serviceConfirmationNumber: z.string(),
  reportFileUrl: z.string(),
  createdByUser: createdByUserSchema,
  createdAt: z.string(),
  updatedAt: z.string(),
  id: z.string(),
});

const schema = z.object({
  results: z.array(objectSchema),
  page: z.number(),
  limit: z.number(),
  totalPages: z.number(),
  totalResults: z.number(),
});

export default function useRequests({
  sortBy = {},
  searchTerm = "",
  filters = {},
  pageIndex = 1,
  config = {},
  limit = 5,
  populate = "createdByUser,jobsiteId",
} = {}) {
  const headers = useAuthHeaders();
  const { user } = useAuth();

  const sortParam = Object.entries(sortBy)
    .map(([key, value]) => (value ? `${key}:${value}` : ""))
    .filter(Boolean)
    .join(",");

  const params = {
    populate,
    search: searchTerm,
    sortBy: sortParam,
    page: pageIndex,
    limit,
    ...filters,
  };

  const endpoint =
    user?.role === "admin"
      ? "getAllExistingScheduledTests"
      : "getMyAllScheduledTests";

  return useQuery(
    ["requests", headers, user?.role, params],
    () =>
      axios
        .get(
          `${BACKEND_URL}/v1/scheduledTests/${endpoint}?${Object.entries(params)
            .map(([key, value]) => value && `${key}=${value}`)
            .filter(Boolean)
            .join("&")}`,
          { headers }
        )
        .then((res) => schema.parse(res.data)),
    {
      initialData: {
        results: [],
        page: 1,
        limit,
        totalPages: 0,
        totalResults: 0,
      },
      enabled: !!headers?.Authorization && !!user?.role,
      ...config,
    }
  );
}
