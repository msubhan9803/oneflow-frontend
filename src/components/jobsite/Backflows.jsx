import { useState } from "react";
import useBackflows from "@/lib/backflows/useBackflows";
import { formatDate } from "@/lib/utils";
import useDebounce from "@/lib/hooks/useDebounce";
import clsx from "clsx";
import useSortBy from "@/lib/hooks/useSortBy";
import { useEffect } from "react";
import Link from "next/link";
import { BACKEND_URL, MEDIA_ENDPOINT } from "@/lib/constants";

export default function Backflows({ jobsiteId }) {
  const [searchTerm, setSearchTerm] = useState("");
  const debouncedSearchTerm = useDebounce(searchTerm, 500);

  const [pageIndex, setPageIndex] = useState(1);

  const { sortBy, handleSortClick } = useSortBy();

  const { data, isFetching, isLoading } = useBackflows(
    jobsiteId,
    "jobsite_id",
    {
      searchTerm: debouncedSearchTerm,
      pageIndex,
      sortBy,
    }
  );

  useEffect(() => {
    setPageIndex(1);
  }, [debouncedSearchTerm, sortBy]);

  return (
    <div className="col-lg-6 border-right">
      <div
        className="card shadow-none border-0 mb-4"
        style={{ display: "flex", flexDirection: "column", height: "100%" }}
      >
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
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
              />
            </div>
          </div>
          <div className="table-responsive">
            <table className="js-table table table-borderless table-thead-bordered table-nowrap table-align-middle card-table">
              <thead className="thead-light">
                <tr>
                  {[
                    {
                      header: "Serial no.",
                      key: "serialNumber",
                    },
                    {
                      header: "Device info",
                      key: "makeModel",
                    },
                    {
                      header: "Location",
                      key: "deviceLocation",
                    },
                    {
                      header: "Last tested",
                      key: "updatedAt",
                    },
                    {
                      header: "Snapshots",
                      key: "snapshotsLength",
                    },
                  ].map((item) => (
                    <th
                      key={item.header}
                      onClick={() => handleSortClick(item.key)}
                    >
                      {item.header + " "}
                      {item.key && (
                        <i className="bi bi-chevron-expand bi-rotate" />
                      )}
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {data?.results?.map((backflow) => (
                  <tr key={backflow._id}>
                    <td>
                      <span
                        // href="#"
                        className="mb-0 text-dark serial-no"
                        // data-bs-toggle="offcanvas"
                        // data-bs-target="#backflowReports"
                        // aria-controls="backflowReports"
                      >
                        {backflow.serialNumber}
                      </span>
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
                        {formatDate(backflow.updatedAt)}
                      </p>
                    </td>
                    <div className="d-flex flex-column">
                      {backflow.snapshots?.length ? (
                        backflow.snapshots?.map((snapshot) => (
                          <Link
                            href={`${BACKEND_URL}${MEDIA_ENDPOINT}/${snapshot}`}
                            key={snapshot}
                            className="text-secondary fs-6 text-decoration-underline text-uppercase fw-light"
                            target="_blank"
                          >
                            {snapshot
                              .split(".")
                              .slice(0, snapshot.split(".").length - 1)
                              .join(".")
                              .slice(0, 10)
                              .concat("." + snapshot.split(".").at(-1))}
                          </Link>
                        ))
                      ) : (
                        <span className="text-secondary fs-6 text-uppercase fw-light">
                          No snapshots
                        </span>
                      )}
                    </div>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
        {/* End Table */}
        {/* Footer */}
        <div
          className="card-footer mb-0 pb-0"
          style={{ flexGrow: "1", display: "flex", flexDirection: "column" }}
        >
          {/* Pagination */}
          <p
            id="noResultsMsg"
            className="text-center"
            style={{ display: data?.results?.length ? "none" : "block" }}
          >
            {isFetching || isLoading ? "Loading..." : "No data..."}
          </p>
          <div
            className="d-flex align-items-center justify-content-between"
            style={{ marginTop: "auto" }}
          >
            <span className="mb-2">{data?.totalResults} Backflows</span>
            <nav id="paginationNav" aria-label="Page navigation">
              <ul className="pagination justify-content-end">
                {Array.from({ length: data?.totalPages }).map((_, i) => (
                  <li
                    className={clsx(
                      "page-item br-100",
                      i + 1 === pageIndex && "active"
                    )}
                    key={`pagination${i}`}
                  >
                    <button
                      className="page-link br-100"
                      onClick={() => setPageIndex(i + 1)}
                    >
                      {i + 1}
                    </button>
                  </li>
                ))}
              </ul>
            </nav>
          </div>
          {/* End Pagination */}
        </div>
        {/* End Footer */}
      </div>
    </div>
  );
}
