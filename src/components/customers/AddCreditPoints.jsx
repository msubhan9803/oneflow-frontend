import { FIELD_REQUIRED_MESSAGE } from "@/lib/constants";
import useUpdateCreditPoints from "@/lib/users/useUpdateCreditPoints";
import clsx from "clsx";
import { useState } from "react";

export default function AddCreditPoints({ customer, refetch }) {
  const [points, setPoints] = useState("");
  const [pointsErr, setPointsErr] = useState("");

  const { mutate: updateCredit, isLoading } = useUpdateCreditPoints();

  const handleSubmit = async (e) => {
    e.preventDefault();

    setPointsErr("");

    if (points === "") {
      setPointsErr(FIELD_REQUIRED_MESSAGE);
    } else if (isNaN(+points)) {
      setPointsErr("Invalid number");
    } else {
      updateCredit(
        { id: customer?.id, points: +points + customer?.creditPoint },
        {
          onSuccess: () => {
            refetch();
            setPoints("");
            document.querySelector("#close-add-credit-modal").click();
          },
        }
      );
    }
  };

  return (
    <div
      id="ac_addCreditsModal"
      className="modal fade mx-auto"
      data-bs-backdrop="static"
      tabIndex={-1}
      role="dialog"
      aria-labelledby="ac_addCreditsModal"
      aria-modal="true"
    >
      <div
        className="modal-dialog modal-dialog-centered modal-sm mx-auto"
        role="document"
        style={{ width: "20rem" }}
      >
        <form className="modal-content" onSubmit={handleSubmit}>
          <div className="pt-4">
            <h2
              className="fs-1 fw-normal text-center"
              id="exampleModalCenterTitle"
            >
              Add credits
            </h2>
          </div>
          <div className="modal-body">
            <div className="form-floating mb-4">
              <input
                type="number"
                name="Add Credits"
                className={clsx("form-control", pointsErr && "is-invalid")}
                placeholder="Enter amount"
                value={points}
                onChange={(e) => setPoints(e.target.value)}
              />
              <label htmlFor="ac_creditAmount">Enter amount</label>
              <span className="invalid-feedback">{pointsErr}</span>
            </div>
          </div>
          <div className="modal-footer justify-content-center p-3">
            <button
              type="button"
              className="btn btn-light btn-sm of-br"
              data-bs-dismiss="modal"
              id="close-add-credit-modal"
            >
              No, cancel
            </button>
            <button
              type="submit"
              className="btn btn-primary btn-sm of-br"
              disabled={isLoading}
            >
              Add credits
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
