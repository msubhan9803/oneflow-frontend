import useAuth from "@/lib/hooks/useAuth";

export default function UpgradeModal({ selectedPlan }) {
  const { user } = useAuth();

  return (
    <div
      id="up_upgradePlanModal"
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
        <div className="modal-content text-start">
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
          <div className="pt-4 ps-4">
            <h2 className="fs-1 fw-normal text-start">Pro (yearly)</h2>
          </div>
          <div className="modal-body text-start">
            <div className="border-bottom pb-1">
              <p className="mb-0 text-intro fs-5">Due today</p>
              <p className="fw-normal text-dark">
                <span className="display-3 fw-normal text-dark">$12.33 </span>
                USD
              </p>
              <p className="fw-light text-dark">
                Then $125 USD per year.
                <br /> Next payment 27 September, 2024
              </p>
            </div>
            {user?.stripe?.cardBrand ? (
              <div className="pt-3">
                <p className="mb-0 text-intro fs-5">Payment Method</p>
                <div className="d-flex align-items-center justify-content-between">
                  <p className="fw-light text-dark mb-0">
                    {user.stripe.cardBrand} ****7621
                  </p>
                  <a href="#">Change</a>
                </div>
              </div>
            ) : (
              <div></div>
            )}
          </div>
          <div className="modal-footer justify-content-center p-3">
            <button
              type="button"
              className="btn btn-light btn-sm of-br"
              data-bs-dismiss="modal"
            >
              Cancel
            </button>
            <button type="button" className="btn btn-primary btn-sm of-br">
              Confirm
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
