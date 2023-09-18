import axios from "axios";
import { useQuery, UseQueryResult } from "react-query";
import { BACKEND_URL } from "../constants";
import useAuthHeaders from "../hooks/useAuthHeaders";

/**
 * @typedef {Object} Note
 * @property {string} noteText
 * @property {string} jobsiteId
 * @property {string} createdByUser
 * @property {string} createdAt
 * @property {string} updatedAt
 * @property {string} id
 */

/**
 * Custom hook to fetch notes by jobsite ID.
 *
 * @param {string | undefined} id - The ID of the jobsite to fetch notes for.
 * @returns {UseQueryResult<Note[], Error>} The query result containing notes data.
 */
export default function useNotes(id) {
  const authHeaders = useAuthHeaders();

  return useQuery(
    ["notes", id],
    () =>
      axios
        .get(`${BACKEND_URL}/v1/notes/getAllNotesByJobsiteId/${id}`, {
          headers: authHeaders,
        })
        .then((res) => res.data),
    { enabled: !!authHeaders?.Authorization && !!id }
  );
}
