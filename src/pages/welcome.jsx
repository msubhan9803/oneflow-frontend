import DashboardLayout from "@/components/layout/dashboard";
import { ROUTES } from "@/lib/constants";
import useAuth from "@/lib/hooks/useAuth";
import useJobsites from "@/lib/jobsite/useJobsites";
import Link from "next/link";

export default function Welcome() {
  const { user } = useAuth();
  const { data: jobsites } = useJobsites();

  const isTermUser = user?.isNetPaymentTermRequired;

  return (
    <DashboardLayout
      title="Welcome - One Flow"
      disableSidebar={jobsites.totalResults < 1}
    >
      <div className="content container">
        <div className="row justify-content-center pt-3">
          <div className="col-12">
            {/* HEADER */}
            <div className="d-flex mb-5 justify-content-center align-items-center">
              <div>
                <h1 className="display-3 fw-normal">Hi {user?.firstName},</h1>
              </div>
            </div>
            {/* WELCOME BANNER: EMPTY STATE */}
            <div className="d-flex flex-column align-items-center">
              <div className="zi-3 pb-4">
                <span className="avatar avatar-xxl avatar-circle">
                  <img
                    className="avatar-img"
                    src="../assets/img/160x160/img6.jpg"
                    alt="Image Description"
                  />
                </span>
              </div>
              <div className="col-md-5 col-lg-4">
                <div
                  className="pt-5 text-center mb-0 text-dark of-br p-4 border border-2"
                  rsole="alert"
                >
                  <h2 className="mb-2 fw-normal">Welcome to One Flow!</h2>
                  <p className="mb-4 fs-4 text-gray-700 fw-light">
                    {isTermUser
                      ? `While you wait for your payment terms request to be approved, save some time by adding your jobsites`
                      : `You're now minutes away from scheduling your first
                      backflow. Let's begin!`}
                  </p>
                  <Link
                    href={ROUTES.add_jobsite}
                    className="btn btn-sm btn-soft-primary of-br fs-4"
                  >
                    <i className="bi bi-plus-circle-fill me-2" />
                    Add a jobsite
                  </Link>
                </div>
              </div>
            </div>
          </div>
        </div>
        {/* End Row */}
      </div>
    </DashboardLayout>
  );
}

Welcome.auth = true;
