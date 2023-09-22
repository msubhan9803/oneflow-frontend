import { useState } from "react";

export default function useSortBy() {
  const [sortBy, setSortBy] = useState({
    field: "",
    direction: "",
  });

  const handleSortClick = (field) => {
    const direction = sortBy.direction
      ? sortBy.direction === "asc"
        ? "desc"
        : ""
      : "asc";

    setSortBy({
      field,
      direction: sortBy.field === field ? direction : "asc",
    });
  };

  return {
    sortBy,
    handleSortClick,
  };
}
