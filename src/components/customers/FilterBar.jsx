import {
  IS_NET_TERMS_APPROVED_BY_ADMIN_TYPES,
  SUBSCRIPTION_TYPES,
  USER_ACCOUNT_TYPES,
} from "@/lib/constants";
import {
  camelCaseToRegularCase,
  camelToTitleCase,
  capitalize,
} from "@/lib/utils";

export default function FilterBar({ filters, setFilters }) {
  const getFieldProps = (field) => ({
    value: filters[field],
    onChange: (event) =>
      setFilters((f) => ({ ...f, [field]: event.target.value })),
  });

  return (
    <div
      className="offcanvas offcanvas-end"
      datas-bs-backdrop="false"
      tabIndex={-1}
      id="offcanvasRight"
      aria-labelledby="offcanvasRightLabel"
    >
      <div className="offcanvas-header">
        <h1 id="offcanvasRightLabel" className="fw-normal">
          Filters
        </h1>
        <button
          type="button"
          className="btn-close"
          data-bs-dismiss="offcanvas"
          aria-label="Close"
        />
      </div>
      <div className="offcanvas-body">
        <div className="mb-3">
          <label htmlFor="cus_accountTypeFilter" className="form-label">
            Account type
          </label>
          <select
            id="cus_accountTypeFilter"
            className="form-select"
            {...getFieldProps("accountType")}
          >
            <option value="">All</option>
            {Object.entries(USER_ACCOUNT_TYPES).map(([key, label]) => (
              <option key={key} value={key}>
                {capitalize(label)}
              </option>
            ))}
          </select>
        </div>
        <div className="mb-3">
          <label htmlFor="cus_planTypeFilter" className="form-label">
            Plan type
          </label>
          <select
            id="cus_planTypeFilter"
            className="form-select"
            {...getFieldProps("currentSubscriptionPlan")}
          >
            <option value="">All</option>
            {Object.keys(SUBSCRIPTION_TYPES).map((type) => (
              <option key={type} value={type}>
                {camelCaseToRegularCase(type).toUpperCase()}
              </option>
            ))}
            {/* Add other plan types if needed */}
          </select>
        </div>
        <div className="mb-3">
          <label htmlFor="cus_paymentMethodFilter" className="form-label">
            Payment method
          </label>
          <select
            id="cus_paymentMethodFilter"
            className="form-select"
            {...getFieldProps("cardBrand")}
          >
            <option value="">All</option>
            {"visa,mastercard,amex,none".split(",").map((type) => (
              <option key={type} value={type}>
                {capitalize(camelCaseToRegularCase(type))}
              </option>
            ))}
          </select>
        </div>
        <div className="mb-3">
          <label htmlFor="cus_accountStatusFilter" className="form-label">
            Account status
          </label>
          <select
            id="cus_accountStatusFilter"
            className="form-select"
            {...getFieldProps("isNetTermsApprovedByAdmin")}
          >
            <option value="">All</option>
            {Object.keys(IS_NET_TERMS_APPROVED_BY_ADMIN_TYPES).map((type) => (
              <option key={type} value={type}>
                {camelToTitleCase(type)}
              </option>
            ))}
          </select>
        </div>
        <div>
          <button
            id="cus_resetFiltersBtn"
            className="btn btn-soft-primary br-100"
            onClick={() =>
              setFilters((f) =>
                Object.keys(f).reduce(
                  (acc, curr) => ({ ...acc, [curr]: "" }),
                  {}
                )
              )
            }
          >
            <i className="bi bi-x-circle-fill me-2" />
            Reset filters
          </button>
        </div>
      </div>
    </div>
  );
}
