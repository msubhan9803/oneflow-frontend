import { ROUTES } from "@/lib/constants";
import Link from "next/link";
import { useEffect } from "react";

import scheduleTestImage from "@/assets/img/schedule-test.png";
import Image from "next/image";
import useJobsites from "@/lib/jobsite/useJobsites";
import { useRef } from "react";
import { useRouter } from "next/router";

const LOCAL_STORAGE_KEY = "greatJobMessageShown";

export default function GreatJob() {
  const { data: jobsites } = useJobsites();

  const router = useRouter();

  useEffect(() => {
    const timeoutCallback = () => {
      const { bootstrap } = window;

      if (
        bootstrap &&
        // !localStorage.getItem(LOCAL_STORAGE_KEY) &&
        jobsites?.results?.length === 1
      ) {
        const element = document.getElementById(LOCAL_STORAGE_KEY);

        window.greatJobModal = new bootstrap.Modal(element);

        window.greatJobModal?.show?.();

        // localStorage.setItem(LOCAL_STORAGE_KEY, "true");
      }
    };

    const handle = setTimeout(timeoutCallback, 1500);

    return () => {
      clearTimeout(handle);
    };
  }, [jobsites]);

  return (
    <div
      id={LOCAL_STORAGE_KEY}
      className="modal fade mx-auto"
      tabIndex={-1}
      role="dialog"
      aria-labelledby={LOCAL_STORAGE_KEY}
      aria-hidden="true"
    >
      <div
        className="modal-dialog modal-dialog-centered modal-sm mx-auto"
        role="document"
      >
        <div className="modal-content text-center">
          <div className="pt-4">
            <h2 className="fs-1 fw-normal text-center">Great Job!</h2>
            <p>
              You created your first jobsite. <br /> Time to schedule a test
            </p>
          </div>
          <div className="modal-body">
            <Image
              className="tw-w-[188px] tw-h-[144px]"
              src={scheduleTestImage}
              alt="Schedule a test"
            />
          </div>
          <div className="justify-content-center tw-pt-6 tw-pb-8">
            <button
              onClick={() => {
                window?.greatJobModal?.hide?.();
                router.push(ROUTES.schedule_test);
              }}
              className="btn btn-primary br-100"
            >
              Schedule a test
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
