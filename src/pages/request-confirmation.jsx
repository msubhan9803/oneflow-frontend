import DashboardLayout from "@/components/layout/dashboard";
import LoadingScreen from "@/components/shared/LoadingScreen";
import { PAYMENT_TERMS_VALUES, ROUTES } from "@/lib/constants";
import useAuth from "@/lib/hooks/useAuth";
import useRequest from "@/lib/tests/useRequest";
import { formatDate } from "@/lib/utils";
import Link from "next/link";
import { useRouter } from "next/router";

export default function RequestConfirmation() {
  const router = useRouter();
  const { user } = useAuth();

  const { data, isLoading } = useRequest(router.query.id, "service_number");

  return (
    <>
      <div className="content container mb-8">
        <div className="row justify-content-center">
          <div className="col-lg-12 col-12">
            {/* HEADER */}
            <div className="d-flex mb-3 mb-sm-5 align-items-center justify-content-between">
              <div>
                <h1 className="display-3 fw-normal mb-1">
                  Request confirmation
                </h1>
              </div>
            </div>
            {/*  1 CONTACT DETAILS */}
            <div className="col-12">
              <div className="card of-br">
                {/* Header */}
                <div className="card-body">
                  {/* PRIMARY CONTACT NAME  */}
                  <div className="row justify-content-center">
                    <div className="col-sm-4 col-12 mb-4">
                      <span className="text-small text-uppercase text-dark">
                        Service CONFIRMATION no.
                      </span>
                      <h3 className="fs-2 mb-0 text-dark fw-normal">
                        OF#{data?.serviceConfirmationNumber}
                      </h3>
                    </div>
                    <div className="col-sm-4 col-12 mb-4">
                      <span className="text-small text-uppercase text-dark">
                        SERVICE REQUEST DATE
                      </span>
                      <h3 className="fs-2 mb-0 text-dark fw-normal">
                        {formatDate(data?.scheduledDate)}
                      </h3>
                    </div>
                    <div className="col-sm-4 col-12 mb-4">
                      <span className="text-small text-uppercase text-dark">
                        SERVICE REQUEST Time
                      </span>
                      <h3 className="fs-2 mb-0 text-dark fw-normal">
                        {data?.preferredScheduledTime}
                      </h3>
                    </div>
                  </div>
                  <span className="divider-start text-dark h3 fw-light mb-4 py-4">
                    Cost summary
                  </span>
                  <div className="row">
                    {/* COST SUMMARY DETAILS */}
                    {/* NO. OF BACKFLOWS */}
                    <div className="d-flex flex-column flex-lg-row justify-content-sm-between mb-sm-2 mb-3">
                      {/* Left: Fee desciption */}
                      <div>
                        <span>
                          No. of backflow tests:{" "}
                          <span className="text-dark text-decoration-underline">
                            {data?.numberOfBackflows}
                          </span>
                        </span>
                      </div>
                      {/* Right: Fees */}
                      <div>
                        <span className="fs-3 text-dark fee">
                          $
                          {(
                            data?.backflowTestFee * data?.numberOfBackflows
                          ).toFixed(2)}
                        </span>
                      </div>
                    </div>
                    {/* RUSH/EMERGENCY FEE */}
                    <div className="d-flex flex-column flex-lg-row justify-content-sm-between mb-sm-2 mb-3">
                      {/* Left: Fee desciption */}
                      <div>
                        <p className="mb-0">Rush/emergency fee</p>
                        <span className="text-small text-uppercase">
                          The service request date is less than 48 Hours
                        </span>
                      </div>
                      {/* Right: Fees */}
                      <div>
                        <span className="fs-3 text-dark fee">
                          ${data?.rushFee.toFixed(2)}
                        </span>
                      </div>
                    </div>
                    {/* TAXES */}
                    <div className="d-flex flex-column flex-lg-row justify-content-sm-between mb-sm-2 mb-3">
                      {/* Left: Fee desciption */}
                      <div>
                        <span>Taxes</span>
                      </div>
                      {/* Right: Fees */}
                      <div>
                        <span className="fs-3 text-dark fee">
                          ${data?.tax.toFixed(2)}
                        </span>
                      </div>
                    </div>
                    {/* SERVICE FEE */}
                    <div className="d-flex flex-column flex-lg-row justify-content-sm-between mb-sm-2 mb-3">
                      {/* Left: Fee desciption */}
                      <div>
                        <span>Service fee</span>
                      </div>
                      {/* Right: Fees */}
                      <div>
                        <span className="fs-3 text-dark fee">
                          ${data?.serviceFee.toFixed(2)}
                        </span>
                      </div>
                    </div>
                    {/* TOTAL FEES*/}
                    <div className="d-flex flex-column flex-lg-row justify-content-sm-between mb-sm-2 mb-3">
                      {/* Left: Fee desciption */}
                      <div>
                        <p className="fw-normal fs-3 text-dark mb-0">TOTAL</p>
                        {user?.isNetPaymentTermRequired && (
                          <span className="fs-6">
                            Due on{" "}
                            {formatDate(
                              new Date(
                                Date.now() +
                                  PAYMENT_TERMS_VALUES[
                                    user?.netPaymentTerm?.paymentTerms
                                  ] *
                                    24 *
                                    60 *
                                    60 *
                                    1000
                              )
                            )}
                          </span>
                        )}
                      </div>
                      {/* Right: Fees */}
                      <div>
                        <p className="fs-3 text-dark fee">
                          ${data?.total.toFixed(2)}
                        </p>
                      </div>
                    </div>
                    <div>
                      {/* DUE NOW FEES*/}
                      {user?.isNetPaymentTermRequired && (
                        <div className="d-flex flex-column flex-lg-row justify-content-sm-between mb-sm-2 mb-3">
                          {/* Left: Fee desciption */}
                          <div>
                            <p className="fw-normal fs-3 text-dark mb-0">
                              DUE NOW
                            </p>
                          </div>
                          {/* Right: Fees */}
                          <div>
                            <p className="fs-3 text-dark fee">$0.00</p>
                          </div>
                        </div>
                      )}
                    </div>
                    {/* COST SUMMARY DETAILS */}
                    <div className="d-flex align-items-center mb-4 mt-4">
                      <i className="bi bi-patch-check me-2 fs-2 text-primary" />
                      <div className="col-12 col-sm-7">
                        <p className="mb-0 fw-light lh-1">
                          Thank you for booking with us. A member of the One
                          Flow Back flow team will contact your shortly to
                          confirm your backflow service request.
                        </p>
                      </div>
                    </div>
                    <span className="divider-end text-dark h3 fw-light mb-4 py-2" />
                    <div className="d-flex align-items-center justify-content-between mb-3">
                      <Link
                        href={`${ROUTES.check_status}?id=${encodeURIComponent(
                          data?.serviceConfirmationNumber
                        )}`}
                        className="btn btn-soft-primary br-100 me-4"
                      >
                        <i className="bi bi-check-circle-fill me-1" />
                        Check status
                      </Link>
                    </div>
                  </div>
                </div>
                {/* End Header */}
              </div>
            </div>
          </div>
        </div>
      </div>

      <LoadingScreen show={isLoading || !data} />
    </>
  );
}

RequestConfirmation.getLayout = (page) => (
  <DashboardLayout title="Request Confirmation - One Flow">
    {page}
  </DashboardLayout>
);
