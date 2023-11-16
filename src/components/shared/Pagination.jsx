import clsx from "clsx";

export default function Pagination({ data, pageIndex, setPageIndex }) {
  const NUM_OF_PAGES = data?.totalPages;
  const MAX_PAGES = 7;
  const START_PAGES =
    NUM_OF_PAGES > MAX_PAGES
      ? Math.min(3, Math.round(NUM_OF_PAGES / 2))
      : NUM_OF_PAGES - 1;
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
      {NUM_OF_PAGES < MAX_PAGES
        ? Array.from({ length: NUM_OF_PAGES }).map((_, i) => (
            <Page key={i} i={i} />
          ))
        : [
            ...Array.from({ length: START_PAGES }).map((_, i) => (
              <Page key={i} i={i} />
            )),
            NUM_OF_PAGES > MAX_PAGES + 2 && pageIndex > START_PAGES + 1 && (
              <li className="page-item" key="...1">
                <span className="page-link">...</span>
              </li>
            ),
            pageIndex > START_PAGES && (
              <Page key={pageIndex - 1} i={pageIndex - 1} />
            ),
            pageIndex < NUM_OF_PAGES && (
              <li className="page-item" key="...2">
                <span className="page-link">...</span>
              </li>
            ),
            ...Array.from({ length: END_PAGES })
              .map((_, i) => <Page key={i} i={NUM_OF_PAGES - i} />)
              .reverse(),
          ]}
      <li className="page-item">
        <button
          className="page-link"
          aria-label="Next"
          style={{
            opacity: pageIndex >= NUM_OF_PAGES ? 0.5 : 1,
          }}
          disabled={pageIndex >= NUM_OF_PAGES}
          onClick={() => setPageIndex(Math.min(NUM_OF_PAGES, pageIndex + 1))}
        >
          <span aria-hidden="true">&raquo;</span>
        </button>
      </li>
    </ul>
  );
}
