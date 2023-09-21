import { useState } from "react";
import { BACKEND_URL } from "@/lib/constants";
import useAuthHeaders from "@/lib/hooks/useAuthHeaders";
import axios from "axios";
import { useMutation } from "react-query";

/**
 *
 * @param {object} props
 * @param {string} props.id
 * @param {function | undefined} props.onSuccess
 * @returns
 */
export default function CreateNote({ id, onSuccess }) {
  const authHeaders = useAuthHeaders();
  const { mutate: createNote, isLoading } = useMutation(
    (text) =>
      axios.post(
        `${BACKEND_URL}/v1/notes/createNote`,
        {
          noteText: text,
          jobsiteId: id,
        },
        {
          headers: authHeaders,
        }
      ),
    {
      onSuccess: () => {
        document.querySelector("#cancelAddNote").click();
        onSuccess && onSuccess();
      },
    }
  );

  const [details, setDetails] = useState("");
  const handleSubmit = (e) => {
    e.preventDefault();
    e.stopPropagation();
    if (!details) return;
    createNote(details);
    setDetails("");
  };

  return (
    <div
      id="of_addNoteModal"
      className="modal fade"
      data-bs-backdrop="static"
      tabIndex={-1}
      role="dialog"
      aria-labelledby="of_addNoteModal"
      aria-hidden="true"
    >
      <div className="modal-dialog modal-dialog-centered" role="document">
        <div className="modal-content">
          <div className="modal-header">
            <h2 className="fs-1 fw-normal text-center">Upload note</h2>
            <button
              type="button"
              className="btn-close"
              data-bs-dismiss="modal"
              aria-label="Close"
            />
          </div>
          <form onSubmit={handleSubmit}>
            <div className="modal-body">
              <div className="d-flex justify-content-between">
                <label htmlFor="of_noteDetails" className="form-label">
                  Details
                </label>
                <span id="maxLengthCount" className="text-muted">
                  {details.length || 0} / 250
                </span>
              </div>
              <textarea
                className="js-count-characters form-control"
                id="of_noteDetails"
                placeholder="Note details"
                rows={4}
                maxLength={250}
                value={details}
                onChange={(e) => setDetails(e.target.value)}
              />
            </div>
            <div className="modal-footer justify-content-start p-3">
              <button
                type="button"
                className="btn btn-light btn-sm of-br"
                id="cancelAddNote"
                data-bs-dismiss="modal"
              >
                No, cancel
              </button>
              <button
                type="submit"
                className="btn btn-primary btn-sm of-br"
                disabled={isLoading || !details}
              >
                Upload note
              </button>
            </div>
          </form>
        </div>
      </div>
    </div>
  );
}
