import useBackflows from "@/lib/backflows/useBackflows";
import { formatDateToMMDDYYYY } from "@/lib/utils";

export default function Backflows({ jobsiteId }) {
  const { data, isFetching, isLoading } = useBackflows(jobsiteId, "jobsite_id");

  return (
    <div className="col-lg-6 border-right">
      <div className="card shadow-none border-0 mb-4">
        {/* Header */}
        <div className="card-header px-4">
          <div className="d-flex justify-content-between align-items-center">
            <h3 className="display-5 mb-0 fw-normal">Backflows</h3>
          </div>
        </div>
        {/* End Header */}
        {/* Table: PENDING */}
        <div>
          <div className="justify-content-between px-4 py-3 align-items-center d-flex gap-2">
            <div className="col-12">
              <input
                id="searchInput"
                type="text"
                className="form-control"
                placeholder="Search..."
                aria-label="Search users"
              />
            </div>
          </div>
          <div className="table-responsive">
            <table className="js-table table table-borderless table-thead-bordered table-nowrap table-align-middle card-table">
              <thead className="thead-light">
                <tr>
                  <th data-sort="text" data-sort-state={0}>
                    Serial no.
                    <i className="bi bi-chevron-expand bi-rotate" />
                  </th>
                  <th data-sort="text" data-sort-state={0}>
                    Device info
                    <i className="bi bi-chevron-expand bi-rotate" />
                  </th>
                  <th data-sort="text" data-sort-state={0}>
                    Location
                    <i className="bi bi-chevron-expand bi-rotate" />
                  </th>
                  <th data-sort="text" data-sort-state={0}>
                    Last tested <i className="bi bi-chevron-expand bi-rotate" />
                  </th>
                </tr>
              </thead>
              <tbody>
                {data?.results?.map((backflow) => (
                  <tr key={backflow._id}>
                    <td>
                      <a
                        href="#"
                        className="mb-0 text-dark serial-no"
                        data-bs-toggle="offcanvas"
                        data-bs-target="#backflowReports"
                        aria-controls="backflowReports"
                      >
                        {backflow.serialNumber}
                      </a>
                    </td>
                    <td>
                      {/* MAKE + MODEL */}
                      <div className="d-flex flex-column">
                        <span className="acc-type-text">Make &amp; Model</span>
                        <span>{backflow.makeModel}</span>
                      </div>
                    </td>
                    <td>
                      <p className="table-text">{backflow.deviceLocation}</p>
                    </td>
                    <td>
                      <p className="table-text">
                        {formatDateToMMDDYYYY(backflow.updatedAt)}
                      </p>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
        {/* End Table */}
        {/* Footer */}
        <div className="card-footer mb-0 pb-0" style={{ marginTop: "auto" }}>
          {/* Pagination */}
          <p
            id="noResultsMsg"
            className="text-center"
            style={{ display: data?.results?.length ? "none" : "block" }}
          >
            {isFetching || isLoading ? "Loading..." : "No data..."}
          </p>
          <div className="d-flex align-items-center justify-content-between">
            <span>{data?.totalResults} Backflows</span>
            <nav id="paginationNav" aria-label="Page navigation">
              <ul className="pagination justify-content-end"></ul>
            </nav>
          </div>
          {/* End Pagination */}
        </div>
        {/* End Footer */}
      </div>
    </div>
  );
}
