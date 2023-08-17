import JobsiteFormPage from "@/components/jobsite/JobsiteFormPage";
import { BACKEND_URL } from "@/lib/constants";
import axios from "axios";

export default function EditJobsitePage() {
  return <JobsiteFormPage isEditMode />;
}

// export const getServerSideProps = async ({ query }) => {
//   if (!query.id)
//     return {
//       notFound: true,
//     };

//   const res = await axios.get(
//     `${BACKEND_URL}/v1/jobsites/getJobsiteById/${query.id}`
//   );

//   const jobsite = res.data;
//   return {
//     props: {
//       initialData: {
// jobsite_name: jobsite.name,
// county: jobsite.county.id,
// street_address: jobsite.streetAddress,
// lat: jobsite.latitude,
// long: jobsite.longitude,
// billing_address: jobsite.billingAddress,
// auto_test: jobsite.autoTestAnnually,
//       },
//     },
//   };
// };

EditJobsitePage.auth = true;
