import { useState } from "react";
import { BACKEND_URL } from "@/lib/constants";
import useAuthHeaders from "@/lib/hooks/useAuthHeaders";
import axios from "axios";
import { useMutation } from "react-query";

export default function DeleteNote({ id, onSuccess }) {
  const authHeaders = useAuthHeaders();
  const { mutate: deleteNote, isLoading } = useMutation(
    () =>
      axios.delete(`${BACKEND_URL}/v1/notes/deleteNote/${id}`, {
        headers: authHeaders,
      }),
    {
      onSuccess: () => {
        document.querySelector("#cancelDeleteNote").click();
        onSuccess();
      },
    }
  );

  return (
    <div
      id="of_deleteNoteModal"
      className="modal fade mx-auto"
      data-bs-backdrop="static"
      tabIndex={-1}
      role="dialog"
      aria-labelledby="of_deleteNoteModal"
      aria-hidden="true"
    >
      <div
        className="modal-dialog modal-dialog-centered modal-sm mx-auto"
        role="document"
        style={{ width: "20rem" }}
      >
        <div className="modal-content text-center">
          <div
            className="position-absolute"
            style={{ right: "1.5rem", top: "1.5rem" }}
          >
            <button
              type="button"
              className="btn-close"
              data-bs-dismiss="modal"
              aria-label="Close"
            />
          </div>
          <div className="pt-4">
            <h2 className="fs-1 fw-normal text-center">Delete note?</h2>
          </div>
          <div className="modal-body">
            <img
              src="/assets/img/icons/alert.svg"
              className="mb-4 w-25"
              alt=""
            />
            <p className="fw-normal">
              {
                "Are you sure you want to delete this note? This action can't be undone."
              }
            </p>
          </div>
          <div className="modal-footer justify-content-center p-3">
            <button
              type="button"
              className="btn btn-light btn-sm of-br"
              data-bs-dismiss="modal"
              id="cancelDeleteNote"
            >
              No, cancel
            </button>
            <button
              type="button"
              className="btn btn-primary btn-sm of-br"
              onClick={deleteNote}
              disabled={isLoading}
            >
              Yes, delete
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
