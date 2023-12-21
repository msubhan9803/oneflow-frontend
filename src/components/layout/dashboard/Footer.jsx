import { ROUTES } from "@/lib/constants";
import Link from "next/link";

export default function Footer(props) {
  return (
    <div className="footer" {...props}>
      <div className="row justify-content-between align-items-center">
        <div className="col">
          <p className="fs-6 mb-0">
            © {new Date().getFullYear()} One Flow Backflow, ltd
          </p>
        </div>
        {/* End Col */}
        <div className="col-auto">
          <div className="d-flex justify-content-end">
            <ul className="list-inline list-separator">
              <li className="list-inline-item">
                <Link
                  className="list-separator-link fs-6"
                  href={ROUTES.report_an_issue}
                  target="_blank"
                >
                  Report Issue
                </Link>
              </li>
              <li className="list-inline-item">
                <Link
                  className="list-separator-link fs-6"
                  href={ROUTES.contact}
                  target="_blank"
                >
                  Contact
                </Link>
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
