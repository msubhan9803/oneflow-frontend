export function formatDate(isoDateString) {
  const options = { year: "numeric", month: "short", day: "numeric" };
  const date = new Date(isoDateString);
  return date.toLocaleDateString("en-US", options);
}
