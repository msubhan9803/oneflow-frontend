import JobsiteFormPage from "@/components/jobsite/JobsiteFormPage";

export default function EditJobsitePage({ initialData }) {
  return <JobsiteFormPage initialData={initialData} />;
}

EditJobsitePage.auth = true;
