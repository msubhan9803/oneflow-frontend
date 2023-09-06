import useApplyTripFee from "@/lib/tests/useApplyTripFee";

export default function ApplyTripFeeModal({ refetchRequest, id }) {
  const { mutate: applyTripFee } = useApplyTripFee();

  const handleClick = () => {
    applyTripFee(id, {
      onSuccess: () => {
        document.querySelector("#close-modal").click();
        refetchRequest();
      },
    });
  };

  return (
    <div
      id="rd_tripFeeModal"
      className="modal fade mx-auto"
      data-bs-backdrop="static"
      tabIndex={-1}
      role="dialog"
      aria-labelledby="rd_tripFeeModal"
      aria-hidden="true"
    >
      <div
        className="modal-dialog modal-dialog-centered modal-sm mx-auto"
        role="document"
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
            <h2 className="fs-1 fw-normal text-center">Apply a trip fee</h2>
          </div>
          <div className="modal-body">
            <img
              src="/assets/img/icons/alert.svg"
              className="mb-4 w-25"
              alt=""
            />
            <p className="fw-normal">
              Charge Charlie Harrell a trip fee of $50.00?
            </p>
          </div>
          <div className="modal-footer justify-content-center p-3">
            <button
              type="button"
              className="btn btn-soft-secondary btn-sm br-100"
              data-bs-dismiss="modal"
              id="close-modal"
            >
              No, cancel
            </button>
            <button
              type="button"
              className="btn btn-primary btn-sm br-100"
              onClick={handleClick}
            >
              Yes, charge
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
