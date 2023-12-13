import React, { useEffect } from "react";
import styles from "./LoadingScreen.module.css";
import clsx from "clsx";

export default function LoadingScreenScheduleTest({
  show,
  absolute,
  label = "Loading...",
}) {
  useEffect(() => {
    const handleBeforeUnload = (e) => {
      e.preventDefault();
      e.returnValue = "";
    };

    window.addEventListener("beforeunload", handleBeforeUnload);

    return () => {
      window.removeEventListener("beforeunload", handleBeforeUnload);
    };
  }, []);

  return (
    <div
      className={clsx(
        styles.overlay,
        show && styles.show,
        absolute && styles.absolute
      )}
    >
      <div className={styles.loadingContainer}>
        <p className="tw-text-center tw-font-normal tw-text-[1.25rem] lg:tw-text-2xl">
          Do not refresh or leave this page. <br />
          We&apos;re processing your request.
        </p>

        <div className={styles.spinner}></div>
      </div>
    </div>
  );
}
