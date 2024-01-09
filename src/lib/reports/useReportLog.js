import { z } from "zod";
import useAuthHeaders from "../hooks/useAuthHeaders";
import { useQuery } from "react-query";
import axios from "axios";
import { BACKEND_URL } from "../constants";

const emailValueSchema = z.object({
  nameOfOrganization: z.string(),
  organizationEmail: z.string(),
});

const sentToSchema = z.array(
  z.object({
    label: z.string(),
    value: emailValueSchema,
  })
);

const ccSchema = z.array(
  z.object({
    label: z.string(),
    value: z.union([z.string(), z.boolean()]),
  })
);

const filesSchema = z.array(
  z.object({
    fileKey: z.string(),
  })
);

const reportSchema = z.object({});

const resultSchema = z.object({
  sentTo: sentToSchema,
  cc: ccSchema,
  files: filesSchema,
  reportRef: z.string(),
  createdAt: z.string(),
  updatedAt: z.string(),
  id: z.string(),
});

const responseSchema = z.object({
  results: z.array(resultSchema),
  page: z.number(),
  limit: z.number(),
  totalPages: z.number(),
  totalResults: z.number(),
});

/**
 * @typedef {import("zod").infer<responseSchema>} ReportLog
 */

/**
 * @param { string } id
 * @param { number } pageIndex
 */
export default function useReportLogs(id, pageIndex) {
  const authHeaders = useAuthHeaders();

  return useQuery(
    ["report-log", id],
    /**
     * @returns {Promise<ReportLog>}
     */
    () =>
      axios
        .get(
          `${BACKEND_URL}/v1/reportLogs/getAllReportLogs?reportId=${id}&page=${pageIndex}`,
          {
            headers: authHeaders,
          }
        )
        .then((res) => res.data),
    {
      enabled: !!authHeaders.Authorization && !!id,
    }
  );
}
