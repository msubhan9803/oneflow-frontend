import useAuth from "@/lib/hooks/useAuth";
import useDowngradePlan from "@/lib/subscription/useDowngradePlan";
import { toast } from "react-toastify";

export default function DowngradeModal({ selectedPlan }) {
  const { refetchUserDetails } = useAuth();

  const { mutate: downgrade, isLoading: downgrading } = useDowngradePlan();

  const handleDowngrade = () => {
    downgrade(selectedPlan?.id, {
      onSuccess: (data) => {
        toast.success(data.message);
        refetchUserDetails();
        document.querySelector("#close-downgrade-modal").click();
      },
      onError: (error) => {
        if (typeof error === "string") toast.error(error);
      },
    });
  };

  return (
    <div
      id="up_downgradePlanModal"
      className="modal fade mx-auto"
      data-bs-backdrop="static"
      tabIndex={-1}
      role="dialog"
      aria-labelledby="up_downgradePlanModal"
      aria-hidden="true"
    >
      <div
        className="modal-dialog modal-dialog-centered modal-sm mx-auto"
        role="document"
        style={{ width: "23rem" }}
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
              id="close-downgrade-modal"
            />
          </div>
          <div className="pt-4">
            <h2 className="fs-1 fw-normal text-center">Are you sure?</h2>
          </div>
          <div className="modal-body">
            <img
              src="/assets/img/icons/alert.svg"
              className="mb-4 w-25"
              alt=""
            />
            <p className="fw-light">
              If you downgrade now, you will lose access to your paid plan and
              you’ll have to repurchase it again if you change your mind later.
            </p>
          </div>
          <div className="modal-footer justify-content-center p-3">
            <button
              type="button"
              className="btn btn-light btn-sm of-br"
              data-bs-dismiss="modal"
            >
              Keep plan
            </button>
            <button
              type="button"
              className="btn btn-primary btn-sm of-br"
              onClick={handleDowngrade}
              disabled={downgrading}
            >
              Continue
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
