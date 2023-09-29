import { useQuery } from "react-query";
import useAuthHeaders from "../hooks/useAuthHeaders";
import { BACKEND_URL, TEST_STATUSES } from "../constants";
import axios from "axios";
import useAuth from "../hooks/useAuth";
import { z } from "zod";

const statusSchema = z.object({
  time: z.string().datetime().nullable(),
  message: z.string().nullable().optional(),
});

const statusTrackingSchema = z.object({
  pending: statusSchema,
  scheduled: statusSchema,
  repairsNeeded: statusSchema,
  passed: statusSchema,
  notAvailable: statusSchema,
});

const scheduledTestRefSchema = z.object({
  _id: z.string(),
  statusTracking: statusTrackingSchema,
  isEnabled: z.boolean(),
  isPaid: z.boolean(),
  reportFileUrl: z.string().nullable(),
  isNetTerms: z.boolean(),
  isRush: z.boolean(),
  rank: z.number().int(),
  rushFee: z.number(),
  dueIn: z.string().datetime().nullable(),
  termsAndConditionsAccepted: z.boolean(),
  currentStatus: z.string(),
  backflowTestFee: z.number(),
  tax: z.number(),
  serviceFee: z.number(),
  jobsiteId: z.string(),
  primaryContactName: z.string(),
  phoneNumber: z.string(),
  email: z.string(),
  scheduledDate: z.string().datetime(),
  preferredScheduledTime: z.string(),
  numberOfBackflows: z.number().int(),
  newInstallationOrReplacement: z.boolean(),
  anyLockedBackflows: z.string(),
  anyBackflowInsideBuilding: z.string(),
  anyLockedBackflowRequiringOnsiteStaff: z.string(),
  isAlarm: z.string(),
  isTestMode: z.string(),
  additionalInstructions: z.string(),
  total: z.number(),
  serviceConfirmationNumber: z.string(),
  createdByUser: z.string(),
  createdAt: z.string().datetime(),
  updatedAt: z.string().datetime(),
  __v: z.number().int(),
  id: z.string(),
});

const countySchema = z.object({
  _id: z.string(),
  name: z.string(),
  createdAt: z.string().datetime(),
  updatedAt: z.string().datetime(),
  __v: z.number().int(),
  rateForCounty: z.number(),
  id: z.string(),
});

const createdByUserSchema = z.object({
  _id: z.string(),
  netPaymentTerm: z.object({
    fullName: z.string(),
    roleOrJobTitle: z.string(),
    phoneNumber: z.string(),
    email: z.string(),
    paymentTerms: z.string(),
  }),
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
  companyName: z.string(),
  password: z.string(),
  isTermsAndConditionsAccepted: z.boolean(),
  currentSubscriptionPlan: z.string(),
  subscriptionsTracking: z.array(
    z.object({
      _id: z.string(),
      subscribedPlan: z.string(),
      subscriptionStartedDate: z.string(),
    })
  ),
  isNetTermsApprovedByAdmin: z.string().optional(),
  createdAt: z.string(),
  updatedAt: z.string(),
  fullName: z.string(),
  __v: z.number().int(),
  id: z.string(),
});

const jobsiteRefSchema = z.object({
  _id: z.string(),
  autoTestAnnually: z.boolean(),
  status: z.string(),
  lastTestDate: z.string().nullable(),
  name: z.string(),
  county: countySchema,
  streetAddress: z.string(),
  latitude: z.number().nullable().optional(),
  longitude: z.number().nullable().optional(),
  billingAddress: z.string(),
  createdByUser: createdByUserSchema,
  createdAt: z.string(),
  updatedAt: z.string(),
  __v: z.number().int(),
  id: z.string(),
});

export const reportSchema = z.object({
  _id: z.string(),
  status: z.string(),
  files: z.array(z.string()),
  scheduledTestRef: scheduledTestRefSchema,
  jobsiteRef: jobsiteRefSchema,
  createdByUser: z.string(),
  createdAt: z.string(),
  updatedAt: z.string(),
  __v: z.number().int(),
  id: z.string(),
  filesLength: z.number().int(),
});

const resultsSchema = z.array(reportSchema);

const schema = z.object({
  results: resultsSchema,
  page: z.number().int(),
  limit: z.number().int(),
  recordsCount: z.number().int(),
  totalPages: z.number().int(),
  totalResults: z.number().int(),
});

/**
 * @typedef {z.infer<schema>} ReportsResults
 */

/**
 *
 * @returns {import("react-query").UseQueryResult<ReportsResults>}
 */

export default function useReports({
  sortBy = {
    field: "",
    direction: "",
  },
  searchTerm = "",
  filters = {},
  pageIndex = 1,
  config = {},
  limit = 10,
  populate = "createdByUser,jobsiteRef,scheduledTestRef",
  id,
} = {}) {
  const headers = useAuthHeaders();
  const { role } = useAuth();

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
    role === "admin" ? "getAllExistingReports" : "getMyAllReports";

  return useQuery(
    ["requests", headers, role, id, params],
    () =>
      axios
        .get(
          `${BACKEND_URL}/v1/reports/${endpoint}?${Object.entries(params)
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
        limit,
        totalPages: 0,
        totalResults: 0,
      },
      enabled: !!headers?.Authorization && !!role,
      ...config,
    }
  );
}
