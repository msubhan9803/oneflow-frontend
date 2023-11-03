export default function Footer(props) {
  return (
    <div className="footer" {...props}>
      <div className="row justify-content-between align-items-center">
        <div className="col">
          <p className="fs-6 mb-0">© 2023 One Flow Backflow, ltd</p>
        </div>
        {/* End Col */}
        <div className="col-auto">
          <div className="d-flex justify-content-end">
            <ul className="list-inline list-separator">
              <li className="list-inline-item">
                <a
                  className="list-separator-link fs-6"
                  href="https://oneflowbackflow.com/report-an-issue"
                  target="_blank"
                >
                  FAQ
                </a>
              </li>
              <li className="list-inline-item">
                <a
                  className="list-separator-link fs-6"
                  href="https://oneflowbackflow.com/#contact"
                  target="_blank"
                >
                  Contact
                </a>
              </li>
            </ul>
          </div>
        </div>
        {/* End Col */}
      </div>
      {/* End Row */}
    </div>
  );
}
