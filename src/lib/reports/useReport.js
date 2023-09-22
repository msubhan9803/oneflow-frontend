import axios from "axios";
import { useQuery } from "react-query";
import { BACKEND_URL } from "../constants";
import useAuthHeaders from "../hooks/useAuthHeaders";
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
  statusTracking: statusTrackingSchema,
  isEnabled: z.boolean(),
  isPaid: z.boolean(),
  reportFileUrl: z.string().nullable(),
  isNetTerms: z.boolean(),
  isRush: z.boolean(),
  rank: z.number().int(),
  rushFee: z.number(),
  dueIn: z.string().datetime(),
  termsAndConditionsAccepted: z.boolean(),
  currentStatus: z.string(),
  backflowTestFee: z.number(),
  tax: z.number(),
  serviceFee: z.number(),
  jobsiteId: z.string(),
  primaryContactName: z.string(),
  phoneNumber: z.string(),
  email: z.string().email(),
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
  id: z.string(),
});

const countySchema = z.object({
  name: z.string(),
  createdAt: z.string().datetime(),
  updatedAt: z.string().datetime(),
  rateForCounty: z.number(),
  id: z.string(),
});

const createdByUserSchema = z.object({
  netPaymentTerm: z.object({
    fullName: z.string(),
    roleOrJobTitle: z.string(),
    phoneNumber: z.string(),
    email: z.string().email(),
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
  email: z.string().email(),
  phoneNumber: z.string(),
  companyName: z.string(),
  isTermsAndConditionsAccepted: z.boolean(),
  currentSubscriptionPlan: z.string(),
  subscriptionsTracking: z.array(
    z.object({
      _id: z.string(),
      subscribedPlan: z.string(),
      subscriptionStartedDate: z.string(),
    })
  ),
  isNetTermsApprovedByAdmin: z.string(),
  createdAt: z.string(),
  updatedAt: z.string(),
  fullName: z.string(),
  id: z.string(),
});

const jobsiteRefSchema = z.object({
  autoTestAnnually: z.boolean(),
  status: z.string(),
  lastTestDate: z.string().nullable(),
  name: z.string(),
  county: countySchema,
  streetAddress: z.string(),
  latitude: z.number(),
  longitude: z.number(),
  billingAddress: z.string(),
  createdByUser: createdByUserSchema,
  createdAt: z.string(),
  updatedAt: z.string(),
  id: z.string(),
});

export const reportSchema = z.object({
  status: z.string(),
  files: z.array(z.string()),
  scheduledTestRef: scheduledTestRefSchema,
  jobsiteRef: jobsiteRefSchema,
  createdByUser: z.string(),
  createdAt: z.string().datetime(),
  updatedAt: z.string().datetime(),
  id: z.string(),
});

/**
 * @typedef {import("zod").infer<typeof reportSchema>} Report
 */

/**
 *
 * @param {string} id the id of the report
 * @returns {import("react-query").UseQueryResult<Report, unknown>}
 */
export default function useReport(id) {
  const authHeaders = useAuthHeaders();

  return useQuery(
    ["report", id],
    () =>
      axios
        .get(
          `${BACKEND_URL}/v1/reports/getReportById/${encodeURIComponent(id)}`,
          { headers: authHeaders }
        )
        .then((res) => res.data),
    {
      enabled: !!authHeaders.Authorization && !!id,
    }
  );
}
