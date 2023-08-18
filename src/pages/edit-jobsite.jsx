import JobsiteFormPage from "@/components/jobsite/JobsiteFormPage";
import { BACKEND_URL } from "@/lib/constants";
import axios from "axios";

export default function EditJobsitePage() {
  return <JobsiteFormPage isEditMode />;
}

EditJobsitePage.auth = true;
