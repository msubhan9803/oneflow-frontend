import DashboardLayout from "@/components/layout/dashboard";
import LoadingScreen from "@/components/shared/LoadingScreen";
import {
  BACKEND_URL,
  MEDIA_ENDPOINT,
  PAYMENT_TERMS_VALUES,
  ROUTES,
  YES_NO_ANSWERS,
} from "@/lib/constants";
import useAuth from "@/lib/hooks/useAuth";
import useRequest from "@/lib/tests/useRequest";
import {
  camelCaseToRegularCase,
  formatDate,
  formatDateWithTime,
  snakeToRegularCase,
} from "@/lib/utils";
import clsx from "clsx";
import Link from "next/link";

import UpdateStatusModal from "@/components/request/UpdateStatusModal";
import useRequestLogs from "@/lib/tests/useRequestLogs";
import ConfirmRequestModal from "@/components/request/ConfirmRequestModal";
import ApplyTripFeeModal from "@/components/request/ApplyTripFeeModal";
import AddTestsModal from "@/components/request/AddTestsModal";
import ConfirmModal from "@/components/shared/ConfirmModal";
import { useRouter } from "next/router";
import useDeleteTest from "@/lib/tests/useDeleteTest";
import useBackendCalculations from "@/lib/tests/useBackendCalculations";

export default function RequestDetails({ id }) {
  const { user, role } = useAuth();

  const isAdmin = role === "admin";

  const router = useRouter();

  const {
    data: request,
    isLoading,
    refetch: refetchRequest,
  } = useRequest(id, "service_number");

  const { data: logs, refetch: refetchLogs } = useRequestLogs(
    request?.id,
    "id"
  );
  const { mutate: deleteTest } = useDeleteTest();

  const {
    data: { ratePerBackflowTest },
  } = useBackendCalculations(
    request?.jobsiteId?.id,
    request?.numberOfBackflows
  );

  return (
    <>
      <div className="content container">
        <div className="row justify-content-center">
          <div className="col-lg-12 col-12">
            {/* HEADER */}
            <div className="d-flex mb-3 mb-sm-5 align-items-center justify-content-between pb-5 border-bottom border-dark-gray">
              <Link
                href={ROUTES.requests}
                className="btn btn-icon btn-primary me-3 rounded-pill fw-bold"
              >
                <i className="bi bi-chevron-left" />
              </Link>
              {isAdmin ? (
                <a
                  href="#"
                  className="btn btn-soft-primary br-100"
                  data-bs-toggle="offcanvas"
                  data-bs-target="#confirmRequest"
                  aria-controls="confirmRequest"
                >
                  <i className="bi bi-check-circle-fill me-1" />
                  Confirm request
                </a>
              ) : (
                <Link
                  href={
                    ROUTES.check_status +
                    `?id=${request?.serviceConfirmationNumber}`
                  }
                  className="btn btn-soft-primary br-100"
                >
                  <i className="bi bi-info-circle me-1"></i> Check status
                </Link>
              )}
            </div>
            <div className="col-12">
              <div className="row justify-content-between">
                <div className="col-lg-6 col-sm-4 col-12 mb-4">
                  <span className="text-intro text-uppercase text-dark">
                    Request no.
                  </span>
                  <h1 className="display-3 mb-3 text-dark fw-light">
                    OF#{request?.serviceConfirmationNumber}
                  </h1>
                  <span
                    className={clsx(
                      "badge rounded-pill status-badge fw-normal",
                      {
                        pending: "bg-soft-secondary",
                        scheduled: "bg-soft-info",
                        repairsNeeded: "bg-soft-danger",
                        passed: "bg-soft-primary text-primary",
                        notAvailable: "bg-soft-danger",
                      }[request?.currentStatus] || "bg-soft-secondary"
                    )}
                  >
                    {camelCaseToRegularCase(request?.currentStatus)}
                  </span>
                </div>
                <div className="col-lg-6 col-sm-6 col-12 mb-4 text-sm-end text-start">
                  <div className="mb-3">
                    <span className="text-intro text-uppercase text-dark">
                      Service Address
                    </span>
                    <h3
                      className={clsx(
                        "mb-0 text-dark fw-light",
                        request?.jobsiteId?.streetAddress
                          ? "display-5"
                          : "display 5"
                      )}
                    >
                      {request?.jobsiteId?.streetAddress ??
                        `LAT: ${request?.jobsiteId?.latitude}, LONG: ${request?.jobsiteId?.longitude}`}
                    </h3>
                  </div>
                  {isAdmin && (
                    <div className="d-flex align-items-center justify-content-lg-end">
                      <a
                        href="#"
                        className="btn btn-sm btn-soft-secondary br-100 text-uppercase"
                        data-bs-toggle="modal"
                        data-bs-target="#rd_updateStatusModal"
                      >
                        Update Status <i className="bi bi-chevron-down ms-3" />
                      </a>
                      <div className="dropdown">
                        <a
                          href="#"
                          className="ms-2 btn btn-icon btn-primary br-100 btn-sm dropdown-toggle"
                          id="moreActions"
                          data-bs-toggle="dropdown"
                          aria-expanded="false"
                        >
                          <i className="bi bi-three-dots" />
                        </a>
                        <div
                          className="dropdown-menu dropdown-menu-end mt-1"
                          aria-labelledby="dropdownMenuButtonWithIcon"
                        >
                          <a
                            className="dropdown-item"
                            href="#"
                            data-bs-toggle="modal"
                            data-bs-target="#rd_tripFeeModal"
                          >
                            <i className="bi-car-front dropdown-item-icon" />{" "}
                            Apply trip fee
                          </a>
                          <a
                            className="dropdown-item"
                            href="#"
                            data-bs-toggle="modal"
                            data-bs-target="#rd_addTestsModal"
                          >
                            <i className="bi-plus-lg dropdown-item-icon" />{" "}
                            {"Add extra fees"}
                          </a>
                          <a
                            className="dropdown-item"
                            href="#"
                            data-bs-toggle="modal"
                            data-bs-target="#rd_deleteTestModal"
                          >
                            <i className="bi-trash3 dropdown-item-icon" />{" "}
                            Delete request
                          </a>
                        </div>
                      </div>
                    </div>
                  )}
                </div>
              </div>
            </div>
            {/*  1 CONTACT DETAILS */}
            <div className="col-12 mb-5">
              <div className="card of-br">
                <div className="card-header">
                  <div className="d-flex align-items-center justify-content-between">
                    <div className="d-flex align-items-center">
                      <span className="rd-number me-3 bg-soft-primary p-0">
                        1
                      </span>
                      <span className="fs-3 text-dark">Contact details</span>
                    </div>
                  </div>
                </div>
                {/* Header */}
                <div className="card-body">
                  {/* CONTACT DETAILS */}
                  <div>
                    <div className="row mb-2">
                      <div className="col-sm-6">
                        <p className="details-label mb-0">
                          Primary contact name
                        </p>
                      </div>
                      <div className="col-sm-6">
                        <p className="details-value">
                          {request?.primaryContactName}
                        </p>
                      </div>
                    </div>
                    <div className="row mb-2">
                      <div className="col-sm-6">
                        <p className="details-label mb-0">Email address</p>
                      </div>
                      <div className="col-sm-6">
                        <p className="details-value">{request?.email}</p>
                      </div>
                    </div>
                    <div className="row mb-2">
                      <div className="col-sm-6">
                        <p className="details-label mb-0">Phone no.</p>
                      </div>
                      <div className="col-sm-6">
                        <p className="details-value">{request?.phoneNumber}</p>
                      </div>
                    </div>
                  </div>
                </div>
                {/* End Header */}
              </div>
            </div>
            {/*  2 SERVICE REQUESTS DETAILS */}
            <div className="col-12 mb-5">
              <div className="card of-br">
                <div className="card-header">
                  <div className="d-flex align-items-center justify-content-between">
                    <div className="d-flex align-items-center">
                      <span className="rd-number me-3 bg-soft-primary p-0">
                        2
                      </span>
                      <span className="fs-3 text-dark">Service details</span>
                    </div>
                  </div>
                </div>
                {/* Header */}
                <div className="card-body">
                  <div>
                    <div className="row mb-2">
                      <div className="col-sm-6">
                        <p className="details-label mb-0">County</p>
                      </div>
                      <div className="col-sm-6">
                        <p className="details-value">
                          {request?.jobsiteId?.county.name}
                        </p>
                      </div>
                    </div>
                    <div className="row mb-2">
                      <div className="col-sm-6">
                        <p className="details-label mb-0">Requested date</p>
                      </div>
                      <div className="col-sm-6">
                        <p className="details-value">
                          {formatDate(request?.scheduledDate)}
                        </p>
                      </div>
                    </div>
                    <div className="row mb-2">
                      <div className="col-sm-6">
                        <p className="details-label mb-0">
                          Requested arrival window
                        </p>
                      </div>
                      <div className="col-sm-6">
                        <p className="details-value">
                          {request?.preferredScheduledTime}
                        </p>
                      </div>
                    </div>
                    {request?.confirmedDate && (
                      <div className="row mb-2">
                        <div className="col-sm-6">
                          <p className="details-label mb-0">Confirmed date</p>
                        </div>
                        <div className="col-sm-6">
                          <p className="details-value">
                            {request?.confirmedDate == "N/A"
                              ? "N/A"
                              : formatDate(request?.confirmedDate)}
                          </p>
                        </div>
                      </div>
                    )}
                    {request?.confirmedArrivalTime && (
                      <div className="row mb-2">
                        <div className="col-sm-6">
                          <p className="details-label mb-0">
                            Confirmed arrival window
                          </p>
                        </div>
                        <div className="col-sm-6">
                          <p className="details-value">
                            {request?.confirmedArrivalTime}
                          </p>
                        </div>
                      </div>
                    )}
                    <div className="row mb-2">
                      <div className="col-sm-6">
                        <p className="details-label mb-0">No. of backflows</p>
                      </div>
                      <div className="col-sm-6">
                        <p className="details-value">
                          {request?.numberOfBackflows}
                        </p>
                      </div>
                    </div>
                    <div className="row mb-2">
                      <div className="col-sm-6">
                        <p className="details-label mb-0">Site survey?</p>
                      </div>
                      <div className="col-sm-6">
                        <p className="details-value text-capitalize">
                          {request?.isSiteSurvey === true
                            ? YES_NO_ANSWERS.yes
                            : YES_NO_ANSWERS.no}
                        </p>
                      </div>
                    </div>
                    {request?.reportFileUrl && (
                      <div className="row mb-2">
                        <div className="col-sm-6">
                          <p className="details-label mb-0">Attached report</p>
                        </div>
                        <div className="col-sm-6">
                          <p className="details-value">
                            <Link
                              className="text-dark text-decoration-underline"
                              href={`${BACKEND_URL}${MEDIA_ENDPOINT}/${request?.reportFileUrl}`}
                              target="_blank"
                            >
                              View
                            </Link>
                          </p>
                        </div>
                      </div>
                    )}
                    <div className="row mb-2">
                      <div className="col-sm-6">
                        <p className="details-label mb-0">
                          New installation/replacement?
                        </p>
                      </div>
                      <div className="col-sm-6">
                        <p className="details-value text-capitalize">
                          {request?.newInstallationOrReplacement
                            ? YES_NO_ANSWERS.yes
                            : YES_NO_ANSWERS.no}
                        </p>
                      </div>
                    </div>
                  </div>
                  <span className="divider-start text-dark h3 fw-light mb-4 py-3">
                    Accessibility details
                  </span>
                  <div>
                    <div className="row mb-2">
                      <div className="col-sm-6">
                        <p className="details-label mb-0">
                          Any locked backflows?
                        </p>
                      </div>
                      <div className="col-sm-6">
                        <p className="details-value text-capitalize">
                          {snakeToRegularCase(request?.anyLockedBackflows) ||
                            "N/A"}
                        </p>
                      </div>
                    </div>
                    <div className="row mb-2">
                      <div className="col-sm-6">
                        <p className="details-label mb-0">
                          Any backflows requiring onsite staff to access?
                        </p>
                      </div>
                      <div className="col-sm-6">
                        <p className="details-value text-capitalize">
                          {snakeToRegularCase(
                            request?.anyLockedBackflowRequiringOnsiteStaff
                          ) || "N/A"}
                        </p>
                      </div>
                    </div>
                  </div>
                  <div>
                    <div className="row mb-2">
                      <div className="col-sm-6">
                        <p className="details-label mb-0">
                          Are you testing a fire line?
                        </p>
                      </div>
                      <div className="col-sm-6">
                        <p className="details-value text-capitalize">
                          {snakeToRegularCase(request?.isFireLineTest) || "N/A"}
                        </p>
                      </div>
                    </div>
                    <div className="row mb-2">
                      <div className="col-sm-6">
                        <p className="details-label mb-0">Is there an alarm?</p>
                      </div>
                      <div className="col-sm-6">
                        <p className="details-value text-capitalize">
                          {snakeToRegularCase(request?.isAlarm) || "N/A"}
                        </p>
                      </div>
                    </div>
                    <div className="row mb-2">
                      <div className="col-sm-6">
                        <p className="details-label mb-0">
                          Do you know how to put it into test mode?
                        </p>
                      </div>
                      <div className="col-sm-6">
                        <p className="details-value text-capitalize">
                          {snakeToRegularCase(request?.isTestMode) || "N/A"}
                        </p>
                      </div>
                    </div>
                    <div className="row mb-2">
                      <div className="col-sm-6">
                        <p className="details-label mb-0">
                          Fire alarm disclaimer
                        </p>
                      </div>
                      <div className="col-sm-6">
                        <p className="details-value text-capitalize">
                          {request?.fireAlarmConsent ? "Acknowledged" : "N/A"}
                        </p>
                      </div>
                    </div>
                  </div>
                  <span className="divider-start text-dark h3 fw-light mb-4 py-3" />
                  <div>
                    {/* ADDITIONAL INFO */}
                    <div className="row mb-2">
                      <div className="col-sm-6">
                        <p className="details-label mb-0">
                          Additional instructions
                        </p>
                      </div>
                      <div className="col-sm-5">
                        <p className="details-value">
                          {request?.additionalInstructions}
                        </p>
                      </div>
                    </div>
                  </div>
                </div>
                {/* End Header */}
              </div>
            </div>
            {/*  3 COST DETAILS */}
            <div className="col-12 mb-5">
              <div className="card of-br">
                <div className="card-header">
                  <div className="d-flex align-items-center justify-content-between">
                    <div className="d-flex align-items-center">
                      <span className="rd-number me-3 bg-soft-primary p-0">
                        3
                      </span>
                      <span className="fs-3 text-dark">Cost summary</span>
                    </div>
                  </div>
                </div>
                {/* Header */}
                <div className="card-body">
                  {/* COST DETAILS */}
                  <div className="row">
                    {/* COST SUMMARY DETAILS */}
                    {/* NO. OF BACKFLOWS */}
                    <div className="d-flex flex-column flex-lg-row justify-content-sm-between mb-sm-2 mb-3">
                      {/* Left: Fee desciption */}
                      <div>
                        <p className="details-label mb-0">
                          No. of backflow tests: (x{request?.numberOfBackflows})
                        </p>
                      </div>
                      {/* Right: Fees */}
                      <div>
                        <span className="fs-3 text-dark fee">
                          ${request?.backflowTestFee?.toFixed(2)}
                        </span>
                      </div>
                    </div>
                    {/* RUSH/EMERGENCY FEE */}
                    <div className="d-flex flex-column flex-lg-row justify-content-sm-between mb-sm-2 mb-3">
                      {/* Left: Fee desciption */}
                      <div>
                        <p className="details-label mb-0">Additional fees</p>
                        <span className="text-small text-uppercase">
                          The service request date is less than 36 Hours
                        </span>
                      </div>
                      {/* Right: Fees */}
                      <div>
                        <span className="fs-3 text-dark fee">
                          ${request?.rushFee?.toFixed(2)}
                        </span>
                      </div>
                    </div>
                    {/* TOTAL FEES*/}
                    <div className="d-flex flex-column flex-lg-row justify-content-sm-between mb-sm-2 mb-3">
                      {/* Left: Fee desciption */}
                      <div>
                        <p className="fw-normal fs-3 text-dark mb-0">Total</p>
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
                          ${request?.total?.toFixed(2)}
                        </p>
                      </div>
                    </div>

                    {/* DUE NOW FEES*/}
                    {/* <div>
                      {role !== "user" && (
                        <div className="d-flex flex-column flex-lg-row justify-content-sm-between mb-sm-2 mb-3">
                          <div>
                            <p className="fw-normal fs-3 text-dark mb-0">
                              Due now
                            </p>
                          </div>
                          <div>
                            <p className="fs-3 text-dark fee">$0.00</p>
                          </div>
                        </div>
                      )}
                    </div> */}
                    {/* COST SUMMARY DETAILS */}
                  </div>
                </div>
                {/* End Header */}
              </div>
            </div>
            {/*  4 CUSTOMER */}
            <div className="col-12 mb-7">
              <div className="card of-br">
                <div className="card-header">
                  <div className="d-flex align-items-center justify-content-between">
                    <div className="d-flex align-items-center">
                      <span className="rd-number me-3 bg-soft-primary p-0">
                        4
                      </span>
                      <span className="fs-3 text-dark">Request log</span>
                    </div>
                  </div>
                </div>
                {/* Header */}
                <div className="card-body">
                  {/* COST DETAILS */}
                  <div className="row">
                    {logs?.map((log) => (
                      <div
                        className="d-flex align-items-center justify-content-between mb-4"
                        key={log.id}
                      >
                        <div className="d-flex flex-column">
                          <span className="text-intro text-uppercase text-black">
                            {log.logMessage}
                          </span>
                          {log.reasonDescription && (
                            <span className="fs-6 fw-light text-uppercase">
                              Reason: {log.reasonDescription}
                            </span>
                          )}
                          <span className="fs-6 fw-light text-uppercase">
                            {log.logDescription}
                          </span>
                        </div>
                        <div className="d-flex flex-column">
                          
                          <span className="fs-6 fw-light text-uppercase">
                            Reason : {log?.reasonDescription}
                          </span>
                        </div>
                        <div className="d-flex flex-column text-end">
                          {isAdmin && (
                            <span className="text-intro text-uppercase text-black">
                              {log?.createdByUser}
                            </span>
                          )}
                          <span className="fs-6 fw-light text-uppercase">
                            {formatDateWithTime(log.updatedAt)}
                          </span>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
                {/* End Header */}
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Modals */}
      {isAdmin && (
        <>
          <UpdateStatusModal
            onSuccess={() => {
              refetchRequest();
              refetchLogs();
            }}
            id={request?.id}
          />
          <ApplyTripFeeModal
            refetchRequest={() => {
              refetchRequest();
              refetchLogs();
            }}
            request={request}
          />
          <AddTestsModal
            refetchRequest={() => {
              refetchRequest();
              refetchLogs();
            }}
            id={request?.id}
          />
          <ConfirmRequestModal
            refetchRequest={() => {
              refetchRequest();
              refetchLogs();
            }}
            request={request}
          />
          <ConfirmModal
            id="rd_deleteTestModal"
            title="Delete Test?"
            message="Are you sure you want to delete this test?"
            onConfirm={() =>
              deleteTest(request?.id, {
                onSuccess: () => {
                  document
                    .querySelector("#rd_deleteTestModal" + "-closer")
                    .click();
                  router.push(ROUTES.requests);
                },
              })
            }
            isLoading={isLoading}
          />
        </>
      )}

      {/* Loading Screen */}
      <LoadingScreen show={isLoading || !request} />
    </>
  );
}

export const getServerSideProps = (ctx) => ({
  props: {
    id: ctx.params.id,
  },
});

RequestDetails.getLayout = (page) => (
  <DashboardLayout title="Request Details - One Flow">{page}</DashboardLayout>
);
