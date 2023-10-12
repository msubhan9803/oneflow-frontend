import JobsiteFormPage from "@/components/jobsite/JobsiteFormPage";
import DashboardLayout from "@/components/layout/dashboard";

export default function AddJobsitePage() {
  return <JobsiteFormPage />;
}

AddJobsitePage.getLayout = (page) => (
  <DashboardLayout title="Add Jobsite - One Flow">{page}</DashboardLayout>
);
