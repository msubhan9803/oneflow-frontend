import useApplyTripFee from "@/lib/tests/useApplyTripFee";
import clsx from "clsx";
import axios from "axios";
import { useState, useEffect } from "react";
import Spinner from "@/components/shared/Spinner";
import { toast } from "react-toastify";
import { BACKEND_URL } from "@/lib/constants";
import useAuthHeaders from "@/lib/hooks/useAuthHeaders";

export default function ApplyTripFeeModal({ refetchRequest, request }) {
  const { mutate: applyTripFee, isLoading: applingTripFee } = useApplyTripFee();
  const [tripFee, setTripFee] = useState();
  const authHeaders = useAuthHeaders();
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    const modalElement = document.getElementById("rd_tripFeeModal");

    const handleModalOpen = async () => {
      setLoading(true);
      const result = await axios.get(
        `${BACKEND_URL}/v1/scheduledTests/getCostCalculation?jobsiteId=${
          request?.jobsiteId?.id
        }&numberOfBackflow=${1}`,
        { headers: authHeaders }
      );
      const { ratePerBackflowTest } = result.data;
      setTripFee(ratePerBackflowTest);
      setLoading(false);
    };

    const handleModalClose = () => {
      setTripFee();
    };

    modalElement.addEventListener("show.bs.modal", handleModalOpen);
    modalElement.addEventListener("hidden.bs.modal", handleModalClose);

    return () => {
      modalElement.removeEventListener("show.bs.modal", handleModalOpen);
      modalElement.removeEventListener("hidden.bs.modal", handleModalClose);
    };
  }, [request?.jobsiteId?.id, authHeaders]);

  const handleClick = () => {
    applyTripFee(
      {
        id: request?.id,
        tripFee,
      },
      {
        onSuccess: () => {
          toast.success("Charge successful");
          document.querySelector("#close-trip-modal").click();
          refetchRequest();
        },
        onError: () => {
          toast.error("Charge failed");
        },
      }
    );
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
              Charge {request?.createdByUser?.fullName} a trip fee?
            </p>

            <div className="form-floating mb-4">
              {loading ? (
                <div className="tw-flex tw-justify-center">
                  <Spinner />
                </div>
              ) : (
                <>
                  <input
                    type="text"
                    name="Trip Fee"
                    id="cr_tripfee"
                    placeholder="Trip Fee"
                    className={clsx("form-control")}
                    value={tripFee}
                    onChange={(e) => setTripFee(e.target.value)}
                  />
                  <label htmlFor="cr_tripfee">Trip fee</label>
                </>
              )}
            </div>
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
              disabled={applingTripFee || loading}
            >
              Yes, charge
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
