import React from "react";
import styles from "./LoadingScreen.module.css";
import clsx from "clsx";

export default function LoadingScreen({ show }) {
  return (
    <div className={clsx(styles.overlay, show && styles.show)}>
      <div className={styles.loadingContainer}>
        <div className={styles.spinner}></div>
        <p>Loading...</p>
      </div>
    </div>
  );
}
