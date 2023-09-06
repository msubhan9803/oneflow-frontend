import useAddExtraTests from "@/lib/tests/useAddExtraTests";
import { useState } from "react";

export default function AddTestsModal({ refetchRequest, id }) {
  const { mutate: addExtraTests, isLoading } = useAddExtraTests();

  const [number, setNumber] = useState(1);

  const increaseNumber = () => {
    setNumber((n) => Math.min(n + 1, 5));
  };
  const decreaseNumber = () => {
    setNumber((n) => Math.max(n - 1, 1));
  };

  const handleClick = () => {
    addExtraTests([id, Math.max(1, Math.min(5, number))], {
      onSuccess: () => {
        document.querySelector("button#close-add-test-modal").click();
        setNumber(1);
        refetchRequest();
      },
    });
  };

  return (
    <div
      id="rd_addTestsModal"
      className="modal fade mx-auto"
      data-bs-backdrop="static"
      tabIndex={-1}
      role="dialog"
      aria-labelledby="rd_addTestsModal"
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
            <h2 className="fs-1 fw-normal text-center">Additional tests</h2>
            <p>Enter the amount below</p>
          </div>
          <div className="modal-body">
            <div className="quantity-counter">
              <div className="js-quantity-counter row align-items-start">
                <div className="col text-start">
                  <span className="d-block small">No. of backflows</span>
                  <input
                    className="js-result form-control form-control-quantity-counter"
                    min={1}
                    max={5}
                    type="number"
                    value={number}
                    onChange={(event) => setNumber(+event.target.value)}
                  />
                </div>
                {/* End Col */}
                <div className="col-auto">
                  <a
                    className="js-minus btn btn-outline-secondary btn-xs btn-icon rounded-circle"
                    href="#"
                    onClick={decreaseNumber}
                  >
                    <i className="bi bi-dash-lg" />
                  </a>
                  <a
                    className="js-plus btn btn-outline-secondary btn-xs btn-icon rounded-circle"
                    href="#"
                    onClick={increaseNumber}
                  >
                    <i className="bi bi-plus-lg" />
                  </a>
                </div>
                {/* End Col */}
              </div>
              {/* End Row */}
            </div>
          </div>
          <div className="modal-footer justify-content-center p-3">
            <button
              type="button"
              className="btn btn-soft-secondary btn-sm br-100"
              data-bs-dismiss="modal"
              id="close-add-test-modal"
            >
              No, cancel
            </button>
            <button
              type="button"
              className="btn btn-primary btn-sm br-100"
              onClick={handleClick}
              disabled={isLoading}
            >
              Yes, add
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
