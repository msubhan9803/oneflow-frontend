import axios from "axios";
import { useQuery } from "react-query";
import { BACKEND_URL } from "../constants";
import useAuthHeaders from "../hooks/useAuthHeaders";
import { z } from "zod";

const statusSchema = z.object({
  time: z.string().nullable().optional(),
  message: z.string().nullable().optional(),
  details: z.string().nullable().optional(),
});

const countySchema = z.object({
  name: z.string(),
  createdAt: z.string(),
  updatedAt: z.string(),
  rateForCounty: z.number(),
  id: z.string(),
});

const jobsiteSchema = z.object({
  autoTestAnnually: z.boolean(),
  status: z.string(),
  lastTestDate: z.string().nullable(),
  name: z.string(),
  county: countySchema,
  streetAddress: z.string(),
  latitude: z.number().nullable(),
  longitude: z.number().nullable(),
  billingAddress: z.string(),
  createdByUser: z.string(),
  createdAt: z.string(),
  updatedAt: z.string(),
  id: z.string(),
});

const schema = z.object({
  stripe: z
    .object({
      products: z.array(z.unknown()).default([]),
    })
    .optional(),
  statusTracking: z.object({
    pending: statusSchema,
    scheduled: statusSchema,
    repairsNeeded: statusSchema,
    passed: statusSchema,
    notAvailable: statusSchema,
  }),
  isNetTerms: z.boolean(),
  rushFee: z.number(),
  dueIn: z.string().nullable(),
  termsAndConditionsAccepted: z.boolean(),
  currentStatus: z.string(),
  jobsiteId: jobsiteSchema,
  primaryContactName: z.string(),
  phoneNumber: z.string(),
  email: z.string(),
  scheduledDate: z.string(),
  preferredScheduledTime: z.string(),
  numberOfBackflows: z.number(),
  newInstallationOrReplacement: z.boolean(),
  anyLockedBackflows: z.string(),
  anyLockedBackflowRequiringOnsiteStaff: z.string(),
  isFireLineTest: z.string(),
  isAlarm: z.string(),
  isTestMode: z.string(),
  fireAlarmConsent: z.boolean(),
  additionalInstructions: z.string(),
  backflowTestFee: z.number(),
  tax: z.number(),
  serviceFee: z.number(),
  total: z.number().default(0),
  serviceConfirmationNumber: z.string(),
  reportFileUrl: z.string().nullable(),
  createdByUser: z.string(),
  createdAt: z.string(),
  updatedAt: z.string(),
  id: z.string(),
});

/**
 *
 * @param {string} id the id of the test
 * @param {"id" | "service_number"} type the type of id
 * @returns {import("react-query").UseQueryResult<z.infer<schema>, unknown>}
 */
export default function useRequest(id, type) {
  const authHeaders = useAuthHeaders();

  return useQuery(
    ["schedule-test", id],
    () =>
      axios
        .get(
          `${BACKEND_URL}/v1/scheduledTests/${
            type === "id"
              ? "getScheduledTestById"
              : "getScheduledTestByServiceConfirmationNumber"
          }/${encodeURIComponent(id)}`,
          { headers: authHeaders }
        )
        .then((res) => res.data),
    {
      enabled: !!authHeaders.Authorization && !!id,
    }
  );
}
