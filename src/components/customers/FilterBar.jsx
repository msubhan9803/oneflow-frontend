import { USER_ACCOUNT_TYPES } from "@/lib/constants";

export default function FilterBar() {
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
          <select id="cus_accountTypeFilter" className="form-select">
            <option value="" disabled>
              All
            </option>
            {Object.entries(USER_ACCOUNT_TYPES).map(([key, label]) => (
              <option key={key} value={key}>
                {label}
              </option>
            ))}
          </select>
        </div>
        <div className="mb-3">
          <label htmlFor="cus_planTypeFilter" className="form-label">
            Plan type
          </label>
          <select id="cus_planTypeFilter" className="form-select">
            <option value>All</option>
            <option value="FREE">FREE</option>
            <option value="PRO">PRO</option>
            <option value="PRO PLUS">PRO PLUS</option>
            {/* Add other plan types if needed */}
          </select>
        </div>
        <div className="mb-3">
          <label htmlFor="cus_paymentMethodFilter" className="form-label">
            Payment method
          </label>
          <select id="cus_paymentMethodFilter" className="form-select">
            <option value>All</option>
            <option value="None">None</option>
            <option value="Visa">Visa</option>
            <option value="Mastercard">Mastercard</option>
            <option value="Amex">Amex</option>
          </select>
        </div>
        <div className="mb-3">
          <label htmlFor="cus_accountStatusFilter" className="form-label">
            Account status
          </label>
          <select id="cus_accountStatusFilter" className="form-select">
            <option value>All</option>
            <option value="Pending">Pending</option>
            <option value="Verified">Verified</option>
            <option value="Net terms">Net terms</option>
          </select>
        </div>
        <div>
          <a
            href="#"
            id="cus_resetFiltersBtn"
            className="btn btn-soft-primary br-100"
          >
            <i className="bi bi-x-circle-fill me-2" />
            Reset filters
          </a>
        </div>
      </div>
    </div>
  );
}
