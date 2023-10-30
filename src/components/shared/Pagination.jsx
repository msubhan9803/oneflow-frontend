import clsx from "clsx";

export default function Pagination({ data, pageIndex, setPageIndex }) {
  const MAX_PAGES = 7;
  const START_PAGES =
    data?.totalPages > MAX_PAGES
      ? Math.min(3, Math.round(data?.totalPages / 2))
      : data?.totalPages - 1;
  const END_PAGES = 1;

  const Page = ({ i }) => {
    return (
      <li
        className={clsx("page-item br-100", i + 1 === pageIndex && "active")}
        key={`pagination${i}`}
      >
        <button
          className="page-link br-100"
          onClick={() => setPageIndex(i + 1)}
        >
          {i + 1}
        </button>
      </li>
    );
  };

  return (
    <ul className="pagination justify-content-end">
      <li className="page-item">
        <button
          className="page-link"
          aria-label="Previous"
          style={{
            opacity: pageIndex === 1 ? 0.5 : 1,
          }}
          disabled={pageIndex === 1}
          onClick={() => setPageIndex(Math.max(1, pageIndex - 1))}
        >
          <span aria-hidden="true">&laquo;</span>
        </button>
      </li>
      {data?.totalPages < MAX_PAGES
        ? Array.from({ length: data?.totalPages }).map((_, i) => (
            <Page key={i} i={i} />
          ))
        : [
            ...Array.from({ length: START_PAGES }).map((_, i) => (
              <Page key={i} i={i} />
            )),
            data?.totalPages > MAX_PAGES + 2 && pageIndex > START_PAGES + 1 && (
              <li className="page-item" key="...1">
                <span className="page-link">...</span>
              </li>
            ),
            pageIndex > START_PAGES && (
              <Page key={pageIndex - 1} i={pageIndex - 1} />
            ),
            pageIndex < data?.totalPages && (
              <li className="page-item" key="...2">
                <span className="page-link">...</span>
              </li>
            ),
            ...Array.from({ length: END_PAGES })
              .map((_, i) => <Page key={i} i={data?.totalPages - i} />)
              .reverse(),
          ]}
      <li className="page-item">
        <button
          className="page-link"
          aria-label="Next"
          style={{
            opacity: pageIndex >= data?.totalPages ? 0.5 : 1,
          }}
          disabled={pageIndex >= data?.totalPages}
          onClick={() =>
            setPageIndex(Math.min(data?.totalPages, pageIndex + 1))
          }
        >
          <span aria-hidden="true">&raquo;</span>
        </button>
      </li>
    </ul>
  );
}
