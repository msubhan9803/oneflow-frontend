import useDeleteBackflow from "@/lib/backflows/useDeleteBackflow";

export default function DeleteTestModal({ selectedBackflow, onSuccess }) {
  const { mutate: deleteBackflow, isLoading } = useDeleteBackflow();

  const handleDelete = () => {
    deleteBackflow(selectedBackflow._id, {
      onSuccess: () => {
        onSuccess && onSuccess();
        document.querySelector("#delete-backflow-button").click();
      },
    });
  };

  return (
    <div
      id="of_deleteTestModal"
      className="modal fade mx-auto"
      data-bs-backdrop="static"
      tabIndex={-1}
      role="dialog"
      aria-labelledby="of_deleteTestModal"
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
              id="delete-backflow-button"
            />
          </div>
          <div className="pt-4">
            <h2
              className="fs-1 fw-normal text-center"
              id="exampleModalCenterTitle"
            >
              Delete test?
            </h2>
          </div>
          <div className="modal-body">
            <img
              src="/assets/img/icons/alert.svg"
              className="mb-4 w-25"
              alt=""
            />
            <p className="fw-light">
              {`Are you sure you want to delete this test? This action can't
                  be undone.`}
            </p>
          </div>
          <div className="modal-footer justify-content-center p-3">
            <button
              type="button"
              className="btn btn-light btn-sm of-br"
              data-bs-dismiss="modal"
            >
              No, cancel
            </button>
            <button
              type="button"
              className="btn btn-primary btn-sm of-br"
              onClick={handleDelete}
              disabled={isLoading || !selectedBackflow?._id}
            >
              Yes, delete
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
