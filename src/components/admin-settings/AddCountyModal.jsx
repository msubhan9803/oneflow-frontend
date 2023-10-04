import { FIELD_REQUIRED_MESSAGE } from "@/lib/constants";
import useAddCounty from "@/lib/jobsite/useAddCounty";
import useCounties from "@/lib/jobsite/useCounties";
import clsx from "clsx";
import { useState } from "react";

export default function AddCountyModal() {
  const { mutate: addCounty, isLoading } = useAddCounty();
  const { refetch } = useCounties();

  const [name, setName] = useState("");
  const [error, setError] = useState("");

  /**
   *
   * @param {import("react").FormEvent} event
   */
  const handleAddCounty = (event) => {
    event.preventDefault();
    event.stopPropagation();

    if (!name) {
      setError(FIELD_REQUIRED_MESSAGE);
      return;
    }

    setError("");

    addCounty(name, {
      onSuccess: () => {
        setName("");
        refetch();
        document.querySelector("#close-add-county-modal").click();
      },
    });
  };

  return (
    <div
      className="modal fade"
      id="as_addCountyModal"
      data-bs-backdrop="static"
      data-bs-keyboard="false"
      tabIndex={-1}
      aria-labelledby="as_addCountyModal"
      aria-hidden="true"
    >
      <div className="modal-dialog modal-dialog-centered modal-dialog-scrollable">
        <div className="modal-content">
          <div className="modal-header">
            <h1 className="fs-1 fw-normal text-center">Add county</h1>
            <button
              type="button"
              className="btn-close"
              data-bs-dismiss="modal"
              aria-label="Close"
              id="close-add-county-modal"
            />
          </div>
          <div className="modal-body">
            <form id="addCountyForm" onSubmit={handleAddCounty}>
              <div className="form-floating mb-4">
                <input
                  type="text"
                  name="County name"
                  className={clsx("form-control", error && "is-invalid")}
                  id="as_countyName"
                  placeholder="Serial no."
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                />
                <label htmlFor="as_countyName">County name</label>
                <span className="invalid-feedback">{error}</span>
              </div>
              <div className="d-grid gap-2">
                <button
                  type="submit"
                  className="btn btn-primary btn-lg fs-4 of-br me-1"
                  disabled={isLoading}
                >
                  Save <i className="bi-chevron-right button-icon" />
                </button>
              </div>
            </form>
          </div>
        </div>
      </div>
    </div>
  );
}
