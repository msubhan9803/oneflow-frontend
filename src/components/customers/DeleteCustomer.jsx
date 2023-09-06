import useDeleteUser from "@/lib/users/useDeleteUser";

export default function DeleteCustomer({ id, refetch }) {
  const { mutate: deleteCustomer, isLoading } = useDeleteUser();

  const handleClick = () => {
    deleteCustomer(id, {
      onSuccess: () => {
        refetch();
        document.querySelector("#close-delete-modal").click();
      },
    });
  };

  return (
    <div
      id="anc_deleteCustomerModal"
      className="modal fade mx-auto"
      data-bs-backdrop="static"
      tabIndex={-1}
      role="dialog"
      aria-labelledby="anc_deleteCustomerModal"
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
            <h2
              className="fs-1 fw-normal text-center"
              id="exampleModalCenterTitle"
            >
              Delete Customer?
            </h2>
          </div>
          <div className="modal-body">
            <img
              src="/assets/img/icons/alert.svg"
              className="mb-4 w-25"
              alt=""
            />
            <p className="fw-normal">{`Are you sure you want to delete this customer? This action can't be undone.`}</p>
          </div>
          <div className="modal-footer justify-content-center p-3">
            <button
              type="button"
              className="btn btn-light btn-sm of-br"
              data-bs-dismiss="modal"
              id="close-delete-modal"
            >
              No, cancel
            </button>
            <button
              type="button"
              className="btn btn-primary btn-sm of-br"
              onClick={handleClick}
            >
              Yes, delete
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
