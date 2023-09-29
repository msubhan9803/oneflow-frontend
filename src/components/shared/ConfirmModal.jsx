export default function ConfirmModal({
  id,
  onConfirm,
  isLoading,
  title,
  message,
}) {
  return (
    <div
      id={id}
      className="modal fade mx-auto"
      data-bs-backdrop="static"
      tabIndex={-1}
      role="dialog"
      aria-labelledby={id}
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
            <h2 className="fs-1 fw-normal text-center">{title}</h2>
          </div>
          <div className="modal-body">
            <img
              src="/assets/img/icons/alert.svg"
              className="mb-4 w-25"
              alt=""
            />
            <p className="fw-normal">{message}</p>
          </div>
          <div className="modal-footer justify-content-center p-3">
            <button
              type="button"
              className="btn btn-light btn-sm of-br"
              data-bs-dismiss="modal"
              id={id + "-closer"}
            >
              No, cancel
            </button>
            <button
              type="button"
              className="btn btn-primary btn-sm of-br"
              onClick={onConfirm}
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
