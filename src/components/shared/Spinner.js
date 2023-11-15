import React from "react";

export default function Spinner() {
  return (
    <div
      style={{
        border: "4px solid rgba(0, 0, 0, 0.1)",
        borderTop: "4px solid var(--bs-primary)",
        borderRadius: "50%",
        width: "40px",
        height: "40px",
        animation: "spin 1s linear infinite",
      }}
    ></div>
  );
}
