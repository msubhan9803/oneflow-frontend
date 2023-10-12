import JobsiteFormPage from "@/components/jobsite/JobsiteFormPage";
import DashboardLayout from "@/components/layout/dashboard";

export default function EditJobsitePage() {
  return <JobsiteFormPage isEditMode />;
}

EditJobsitePage.getLayout = (page) => (
  <DashboardLayout title="Edit Jobsite - One Flow">{page}</DashboardLayout>
);
