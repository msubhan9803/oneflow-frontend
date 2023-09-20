import { useState } from "react";
import { BACKEND_URL } from "@/lib/constants";
import useAuthHeaders from "@/lib/hooks/useAuthHeaders";
import axios from "axios";
import { useMutation } from "react-query";
import { FileInput } from "../shared/form/FileInput";
import { toast } from "react-toastify";

/**
 *
 * @param {object} props
 * @param {string} props.id
 * @param {function | undefined} props.onSuccess
 * @returns
 */
export default function AttachFile({ id, onSuccess }) {
  const authHeaders = useAuthHeaders();
  const { mutate: attachFile, isLoading } = useMutation(
    (data) =>
      axios.post(`${BACKEND_URL}/v1/reports/attatchFileToReport`, data, {
        headers: authHeaders,
      }),
    {
      onSuccess: () => {
        document.querySelector("#cancelAttachFile").click();
        onSuccess && onSuccess();
      },
    }
  );

  const [file, setFile] = useState();
  const handleSubmit = (e) => {
    e.preventDefault();
    e.stopPropagation();

    if (!file) return;

    const maxSizeInBytes = 5 * 1024 * 1024;

    if (file.size > maxSizeInBytes) {
      toast.error("File size cannot be more than 5MB");
      return;
    }

    const formData = new FormData();

    formData.append("file", file);
    formData.append("reportId", id);

    attachFile(formData);

    setFile(undefined);
  };

  return (
    <div
      id="attach-file-modal"
      className="modal fade"
      data-bs-backdrop="static"
      tabIndex={-1}
      role="dialog"
      aria-labelledby="attach-file-modal"
      aria-hidden="true"
    >
      <div className="modal-dialog modal-dialog-centered" role="document">
        <div className="modal-content">
          <div className="modal-header">
            <h2 className="fs-1 fw-normal text-center">Attach file</h2>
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
                <label htmlFor="file-input" className="form-label">
                  File
                </label>
              </div>
              <FileInput
                fileList={file ? [file] : []}
                onChange={(files) => setFile(files[0])}
                id="file-input"
                type="file"
                className="form-control form-control-standard"
                multiple={false}
              />
            </div>
            <div className="modal-footer justify-content-start p-3">
              <button
                type="button"
                className="btn btn-light btn-sm of-br"
                id="cancelAttachFile"
                data-bs-dismiss="modal"
              >
                No, cancel
              </button>
              <button
                type="submit"
                className="btn btn-primary btn-sm of-br"
                disabled={isLoading || !file}
              >
                Add note
              </button>
            </div>
          </form>
        </div>
      </div>
    </div>
  );
}
