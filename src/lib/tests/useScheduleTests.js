import { useQuery } from "react-query";
import useAuthHeaders from "../hooks/useAuthHeaders";
import { BACKEND_URL } from "../constants";
import axios from "axios";
import useAuth from "../hooks/useAuth";

export default function useScheduleTests({
  sortBy = {},
  searchTerm = "",
  filters = {},
  pageIndex = 1,
  config = {},
  limit = 5,
  populate = "createdByUser",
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
          `${BACKEND_URL}/v1/jobsites/${endpoint}?${Object.entries(params)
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
      enabled: !!headers?.Authorization && !!user?.role,
      ...config,
    }
  );
}
