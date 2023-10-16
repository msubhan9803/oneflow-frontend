import { useQuery } from "react-query";
import useAuthHeaders from "../hooks/useAuthHeaders";
import { BACKEND_URL, TEST_STATUSES } from "../constants";
import axios from "axios";
import useAuth from "../hooks/useAuth";
import { z } from "zod";

const statusSchema = z.object({
  time: z.string().nullable().optional(),
  message: z.string().nullable().optional(),
  details: z.string().nullable().optional(),
});

const backflowStatusSchema = z.object(
  TEST_STATUSES.reduce(
    (acc, curr) => ({
      ...acc,
      [curr]: statusSchema,
    }),
    {}
  )
);

const createdByUserSchema = z.object({
  netPaymentTerm: z.object({
    fullName: z.string(),
    roleOrJobTitle: z.string(),
    phoneNumber: z.string(),
    email: z.string(),
    paymentTerms: z.string(),
  }),
  role: z.string(),
  isEmailVerified: z.boolean(),
  isNetPaymentTermRequired: z.boolean(),
  accountType: z.string(),
  companyName: z.string(),
  email: z.string(),
  firstName: z.string(),
  lastName: z.string(),
  phoneNumber: z.string(),
  isTermsAndConditionsAccepted: z.boolean(),
  createdAt: z.string(),
  updatedAt: z.string(),
  currentSubscriptionPlan: z.string(),
  subscriptionsTracking: z.array(
    z.object({
      _id: z.string(),
      subscribedPlan: z.string(),
      subscriptionStartedDate: z.string(),
    })
  ),
  id: z.string(),
});

const jobsiteIdSchema = z.object({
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
});

const statusTrackingSchema = z.object({
  pending: backflowStatusSchema,
  scheduled: backflowStatusSchema,
  repairsNeeded: backflowStatusSchema,
  passed: backflowStatusSchema,
  notAvailable: backflowStatusSchema,
});

const backflowResultSchema = z.object({
  stripe: z.object({
    products: z.array(z.unknown()),
  }),
  statusTracking: statusTrackingSchema,
  isNetTerms: z.boolean(),
  rushFee: z.number(),
  dueIn: z.string().nullable(),
  termsAndConditionsAccepted: z.boolean(),
  currentStatus: z.string(),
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
  results: z.array(backflowResultSchema),
  page: z.number(),
  limit: z.number(),
  totalPages: z.number(),
  totalResults: z.number(),
});

/**
 * @returns {import("react-query").UseQueryResult<z.infer<schema>>}
 */
export default function useRequests({
  sortBy = {
    field: "",
    direction: "",
  },
  searchTerm = "",
  filters = {},
  pageIndex = 1,
  config = {},
  limit = 10,
  populate = "createdByUser,jobsiteId",
  id,
} = {}) {
  const headers = useAuthHeaders();
  const { user } = useAuth();

  const sortParam =
    sortBy.field && sortBy.direction
      ? encodeURIComponent(`${sortBy.field}:${sortBy.direction}`)
      : "";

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
      ? id
        ? `getAllScheduledTestsByUserId/${id}`
        : "getAllExistingScheduledTests"
      : "getMyAllScheduledTests";

  return useQuery(
    ["requests", headers, user?.role, id, params],
    () =>
      axios
        .get(
          `${BACKEND_URL}/v1/scheduledTests/${endpoint}?${Object.entries(params)
            .map(([key, value]) => value && `${key}=${value}`)
            .filter(Boolean)
            .join("&")}`,
          { headers }
        )
        .then((res) => {
          // console.log(res.data);
          // return schema.safeParse(res.data);
          return res.data;
        }),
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
