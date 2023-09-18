import { useState } from "react";
import useNotes from "@/lib/jobsite/useNotes";
import { useAutoAnimate } from "@formkit/auto-animate/react";
import { formatDateWithTime } from "@/lib/utils";
import useAuth from "@/lib/hooks/useAuth";
import useDeleteNote from "@/lib/jobsite/useDeleteNote";

export default function NotesDrawer({ jobsiteId }) {
  const { data: notes, refetch } = useNotes(jobsiteId);

  const [parent] = useAutoAnimate();

  return (
    <div
      className="offcanvas offcanvas-end reports-drawer"
      datas-bs-backdrop="false"
      tabIndex={-1}
      id="reportNotes"
      aria-labelledby="reportNotesLabel"
    >
      <div className="offcanvas-header">
        <div>
          <h1 id="offcanvasRightLabel" className="fw-normal mb-1">
            Notes
          </h1>
        </div>
        <button
          type="button"
          className="btn-close"
          data-bs-dismiss="offcanvas"
          aria-label="Close"
        />
      </div>
      <div className="offcanvas-body">
        <div className="row mb-3" ref={parent}>
          {notes?.map((note) => (
            <Note key={note.id} note={note} refetch={refetch} />
          ))}
        </div>
      </div>
    </div>
  );
}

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
 * @param {object} props
 * @param {Note} props.note
 */
const Note = ({ note, refetch }) => {
  const [clickedDelete, setClickedDelete] = useState(false);
  const [parent] = useAutoAnimate();
  const { role } = useAuth();
  const { mutate: deleteNote, isLoading, isSuccess } = useDeleteNote();

  return (
    <div
      className="col-12"
      style={{ opacity: isLoading || isSuccess ? 0.5 : 1 }}
    >
      <div className="note-item border-bottom">
        <div className="row d-flex justify-content-between">
          <div className="col-sm-11 col-11">
            <div className="note-header d-flex flex-column mb-2">
              <span className="fs-4 fw-normal text-dark">
                {formatDateWithTime(note?.updatedAt)}
              </span>
            </div>
            <p className="note-text">{note?.noteText}</p>
          </div>
          {role === "admin" && (
            <div className="col-auto col-1">
              <span
                className="cursor-pointer"
                onClick={() => setClickedDelete(true)}
              >
                <i className="bi bi-trash3 text-secondary" />
              </span>
            </div>
          )}
          <div ref={parent}>
            {clickedDelete && role === "admin" && (
              <div className="p-3 d-flex align-items-center justify-content-between mt-3 text-intro text-dark badge bg-light">
                <span>Delete note?</span>
                <div>
                  <span
                    className="text-secondary me-3 cursor-pointer"
                    onClick={() =>
                      deleteNote(note?.id, { onSuccess: () => refetch() })
                    }
                  >
                    <i className="bi bi-check-lg text-primary me-1" />
                    YES
                  </span>
                  <span
                    className="text-secondary cursor-pointer"
                    onClick={() => setClickedDelete(false)}
                  >
                    <i className="bi bi-x-lg text-danger me-1" />
                    NO
                  </span>
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};
