import { FIELD_REQUIRED_MESSAGE } from "@/lib/constants";
import useAddExtraTests from "@/lib/tests/useAddExtraTests";
import clsx from "clsx";
import { useState } from "react";
import { toast } from "react-toastify";

const MAX_TESTS = 50;

export default function AddTestsModal({ refetchRequest, id }) {
  const { mutate: addExtraTests, isLoading } = useAddExtraTests();

  // const isLoading = false;
  // const addExtraTests = console?.log;

  const [showCustomExtraCost, setShowCustomExtraCost] = useState(false);

  const [customExtraCost, setCustomExtraCost] = useState("");

  const [customExtraCostErr, setCustomExtraCostErr] = useState("");

  const [number, setNumber] = useState(1);

  const [reasonDescription, setReasonDescription] = useState("");

  const [reasonDescriptionErr, setReasonDescriptionErr] = useState("");

  const increaseNumber = () => {
    setNumber((n) => Math.min(n + 1, MAX_TESTS));
  };
  const decreaseNumber = () => {
    setNumber((n) => Math.max(n - 1, 1));
  };

  const handleClick = () => {
    if (showCustomExtraCost) {
      let error = "";

      if (!Number(customExtraCost)) error = "Must be a number";

      if (!customExtraCost) error = FIELD_REQUIRED_MESSAGE;

      setCustomExtraCostErr(error);

      if (error) return;
    }

    if (!reasonDescription) {
      setReasonDescriptionErr(FIELD_REQUIRED_MESSAGE);
      return;
    }

    setReasonDescriptionErr("");

    addExtraTests(
      {
        id,
        numberOfTests: showCustomExtraCost
          ? 1
          : Math.max(1, Math.min(MAX_TESTS, number)),
        extraCost: showCustomExtraCost ? customExtraCost : 0,
        reasonDescription,
      },
      {
        onSuccess: (response) => {
          toast.success("Charge successful");
          document.querySelector("#close-add-test-modal").click();
          setNumber(1);
          refetchRequest();
        },
        onError: (error) => {
          toast.error(error.response?.data?.error);
        },
      }
    );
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
        <div className="modal-content">
          <div className="pt-4 text-center">
            <h2 className="fs-1 fw-normal text-center">Additional fees</h2>
            <p>
              The customer will be charged immediately. <br /> Proceed anyway?
            </p>
          </div>
          <div className="modal-body tw-flex tw-flex-col tw-gap-4">
            <div
              className={clsx(
                "quantity-counter",
                showCustomExtraCost &&
                  "tw-opacity-50 tw-pointer-events-none tw-transition-opacity"
              )}
            >
              <div className="js-quantity-counter row align-items-start">
                <div className="col text-start">
                  <span className="d-block small">No. of backflows</span>
                  <input
                    className="js-result form-control form-control-quantity-counter"
                    min={1}
                    max={MAX_TESTS}
                    type="number"
                    value={number}
                    onChange={(event) => setNumber(+event.target.value)}
                  />
                </div>
                {/* End Col */}
                <div className="col-auto">
                  <a
                    className="js-minus btn btn-outline-secondary btn-xs btn-icon rounded-circle me-1"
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
            <label className="col tw-self-start tw-text-start tw-pl-2">
              <input
                type="checkbox"
                onChange={(event) => {
                  setShowCustomExtraCost(event.target.checked);
                }}
                checked={showCustomExtraCost}
              ></input>
              <span className="ms-2">Custom price?</span>
            </label>
            {showCustomExtraCost && (
              <div className="form-floating">
                <input
                  placeholder="Enter amount"
                  className={clsx(
                    "toggle-password form-control form-control-lg",
                    customExtraCostErr && "is-invalid"
                  )}
                  name="extraCost"
                  id="extraCost"
                  value={customExtraCost}
                  onChange={(event) => {
                    setCustomExtraCost(event.target.value);
                  }}
                />
                <label htmlFor="extraCost">Enter amount</label>
                <span className="invalid-feedback">{customExtraCostErr}</span>
              </div>
            )}
            <div className="form-floating tw-pb-5">
              <input
                placeholder="Reason for fees.."
                className={clsx(
                  "toggle-password form-control form-control-lg",
                  reasonDescriptionErr && "is-invalid"
                )}
                name="extraCost"
                id="extraCost"
                value={reasonDescription}
                onChange={(event) => {
                  setReasonDescription(event.target.value.slice(0, 50));
                }}
              />
              <label htmlFor="extraCost">Reason for fees..</label>
              <span className="tw-absolute tw-right-1 tw-bottom-0 tw-ml-auto">
                {reasonDescription.length}/50
              </span>
              <span className="invalid-feedback tw-h-0 tw-my-0">
                {reasonDescriptionErr}
              </span>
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
