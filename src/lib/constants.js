export const ROUTES = {
  home: "/welcome",
  welcome: "/welcome",
  signup: "/signup",
  login: "/login",
  net_terms: "/payment-terms",
  account_verfication: "/account-verification",
  forgot_password: "/forgot-password",
  reset_password: "/reset-password",
  add_jobsite: "/add-jobsite",
  edit_jobsite: "/edit-jobsite",
  jobsites: "/jobsites",
  upgrade_plan: "#",
  jobsite: "/jobsite",
  schedule_test: "/schedule-test",
  check_status: "/check-status",
  requests: "/requests",
  request_confirmation: "/request-confirmation",
  request: "/request",
  terms_and_conditions: "#",
  customers: "/customers",
};

export const UNPROTECTED_ROUTES = [
  ROUTES.login,
  ROUTES.signup,
  ROUTES.forgot_password,
  ROUTES.reset_password,
  ROUTES.terms_and_conditions,
];

export const ADMIN_ONLY_ROUTES = [ROUTES.customers];

export const FIELD_REQUIRED_MESSAGE = "Field required.";

export const BACKEND_URL =
  process.env.NODE_ENV === "development"
    ? "http://localhost:4000"
    : "https://one-flow-api.vercel.app";

export const AUTH_STATUS = {
  unauthenticated: "unauthenticated",
  authenticated: "authenticated",
  loading: "loading",
};

export const JOBSITE_STATUS_TYPES = {
  in_use: "inUse",
  unassigned: "unassigned",
};

export const YES_NO_ANSWERS = {
  yes: "yes",
  no: "no",
  not_sure: "not_sure",
};

export const stripePublishableKey =
  "pk_test_51N40fHGZYQIem8Nz4F2ZcSQfqbIf2np8f3LcbMsQYnp5MTEKm2Qmbcpls5r8UaxktSYVItyyjcGbh5JW0lhYrGZX00BAifY2au";

export const PAYMENT_TERMS_VALUES = {
  net20: 20,
  net30: 30,
  net45: 45,
};

export const TEST_STATUSES = [
  "pending",
  "scheduled",
  "repairsNeeded",
  "passed",
  "notAvailable",
];

export const IS_NET_TERMS_APPROVED_BY_ADMIN_TYPES = Object.freeze({
  notApplicable: "notApplicable",
  pending: "pending",
  approved: "approved",
});

export const USER_ACCOUNT_TYPES = {
  commercial: "commercial",
  homeOwnerOrTenant: "Home owner/tenant",
};

export const MEDIA_ENDPOINT = "/v1/s3/getMedia";
