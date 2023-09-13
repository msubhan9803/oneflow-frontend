export default function AddNoteModal() {
  return (
    <div
      id="of_addNoteModalReports"
      className="modal fade"
      data-bs-backdrop="static"
      tabIndex={-1}
      role="dialog"
      aria-labelledby="of_addNoteModalReports"
      aria-hidden="true"
    >
      <div className="modal-dialog modal-dialog-centered" role="document">
        <div className="modal-content">
          <div className="modal-header">
            <h2 className="fs-1 fw-normal text-center">Add note</h2>
            <button
              type="button"
              className="btn-close"
              data-bs-dismiss="modal"
              aria-label="Close"
            />
          </div>
          <form action>
            <div className="modal-body">
              <div className="d-flex justify-content-between">
                <label htmlFor="of_noteDetails" className="form-label">
                  Details
                </label>
                <span id="maxLengthCount" className="text-muted" />
              </div>
              <textarea
                className="js-count-characters-reports form-control"
                id="of_noteDetails"
                placeholder="Note details"
                rows={4}
                maxLength={250}
                data-hs-count-characters-options='{
                  "output": "#maxLengthCount"
                }'
                defaultValue={""}
              />
            </div>
            <div className="modal-footer justify-content-start p-3">
              <button
                type="button"
                className="btn btn-light btn-sm of-br"
                data-bs-dismiss="modal"
              >
                No, cancel
              </button>
              <button type="submit" className="btn btn-primary btn-sm of-br">
                Add note
              </button>
            </div>
          </form>
        </div>
      </div>
    </div>
  );
}
