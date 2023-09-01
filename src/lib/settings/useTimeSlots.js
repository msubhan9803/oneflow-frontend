import axios from "axios";
import { useQuery } from "react-query";
import { BACKEND_URL } from "../constants";
import useAuthHeaders from "../hooks/useAuthHeaders";
import { z } from "zod";

export default function useTimeSlots() {
  const authHeaders = useAuthHeaders();
  return useQuery(
    ["timeslots", authHeaders.Authorization],
    () =>
      axios
        .get(`${BACKEND_URL}/v1/settings/getAllTimeSlots`, {
          headers: authHeaders,
        })
        .then((res) => z.array(z.string()).parse(res.data))
        .then((timeSlots) => Array.from(new Set(timeSlots))),
    {
      enabled: !!authHeaders.Authorization,
    }
  );
}
