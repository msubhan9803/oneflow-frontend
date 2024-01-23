export const LIVE_WEBSITE_URL = "https://oneflowbackflow.com";

export const ROUTES = Object.freeze({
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
  upgrade_plan: "/upgrade-plan",
  jobsite: "/jobsite",
  schedule_test: "/schedule-test",
  check_status: "/check-status",
  requests: "/requests",
  request_confirmation: "/request-confirmation",
  request: "/request",
  terms_and_conditions: `${LIVE_WEBSITE_URL}/terms-of-service`,
  customers: "/customers",
  reports: "/reports",
  report: "/report",
  admin_settings: "/admin-settings",
  account: "/account",
  reschedule: "/reschedule",
  report_an_issue: `${LIVE_WEBSITE_URL}/report-an-issue`,
  contact: `${LIVE_WEBSITE_URL}/#contact`,
  websiteUrl: "https://www.oneflowbackflow.com/",
});

export const UNPROTECTED_ROUTES = [
  ROUTES.login,
  ROUTES.signup,
  ROUTES.forgot_password,
  ROUTES.reset_password,
  ROUTES.terms_and_conditions,
  ROUTES.net_terms,
  ROUTES.account_verfication,
  ROUTES.reschedule,
  ROUTES.report_an_issue,
  ROUTES.contact,
];

export const ADMIN_ONLY_ROUTES = [ROUTES.customers, ROUTES.admin_settings];

export const FIELD_REQUIRED_MESSAGE = "Field required.";

const RUNNING_DEV_SERVER =
  process.env.NODE_ENV === "development" ? true : false;

export const BACKEND_URL = RUNNING_DEV_SERVER
  ? "http://localhost:4000/api"
  : "https://app.oneflowbackflow.com/api";
// "https://app.oneflowbackflow.com/api";

export const SUPPORT_EMAIL = "service@oneflowbackflow.com";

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

const stripeTestKey =
  "pk_test_51NkLIdA1EMChZuc9J51iXrRrDTN9ErNiKPrcTupENjGHPQ1QkOhi97Nsbf8esX2RYqf9pKnjuNuSKTU1mocrXaPa00r8C4uBCf";

const stripeLiveKey =
  "pk_live_51NkLIdA1EMChZuc9tRVGY2LOOneKqFPRdMixtP2msB5hFOPFXhgNCiPo35rb0OIyYPjo1s7uiOY6ropPUEjeauQD00JXBuSqZy";

// export const stripePublishableKey =
//   "pk_test_51NkLIdA1EMChZuc9J51iXrRrDTN9ErNiKPrcTupENjGHPQ1QkOhi97Nsbf8esX2RYqf9pKnjuNuSKTU1mocrXaPa00r8C4uBCf";
export const stripePublishableKey = RUNNING_DEV_SERVER
  ? stripeTestKey
  : stripeLiveKey;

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
  "expired",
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

export const SUBSCRIPTION_TYPES = {
  free: "free",
  pro: "pro",
  proPlus: "proPlus",
};

export const MAX_BACKFLOWS = 99;

export const LOGIN_PAGE_REDIRECT_TYPES = {
  forced: "forced",
  planUpdates: "planUpdates",
};
