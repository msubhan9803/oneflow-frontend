import useApplyTripFee from "@/lib/tests/useApplyTripFee";
import useBackendCalculations from "@/lib/tests/useBackendCalculations";
import { toast } from "react-toastify";

export default function ApplyTripFeeModal({ refetchRequest, request }) {
  const { mutate: applyTripFee } = useApplyTripFee();

  const { data: backendCalculations } = useBackendCalculations(
    request?.jobsiteId?.id,
    1
  );

  const handleClick = () => {
    applyTripFee(request?.id, {
      onSuccess: () => {
        toast.success("Charge successful");
        document.querySelector("#close-trip-modal").click();
        refetchRequest();
      },
      onError: () => {
        toast.error("Charge failed");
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
              Charge {request?.createdByUser?.fullName} a trip fee of $
              {backendCalculations?.ratePerBackflowTest.toFixed(2)}?
            </p>
          </div>
          <div className="modal-footer justify-content-center p-3">
            <button
              type="button"
              className="btn btn-soft-secondary btn-sm br-100"
              data-bs-dismiss="modal"
              id="close-trip-modal"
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
