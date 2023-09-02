import React from "react";
import styles from "./LoadingScreen.module.css";
import clsx from "clsx";

export default function LoadingScreen({
  show,
  absolute,
  label = "Loading...",
}) {
  return (
    <div
      className={clsx(
        styles.overlay,
        show && styles.show,
        absolute && styles.absolute
      )}
    >
      <div className={styles.loadingContainer}>
        <div className={styles.spinner}></div>
        <p>{label}</p>
      </div>
    </div>
  );
}
