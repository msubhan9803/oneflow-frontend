import { TransformCase, fromSnake, toLower } from "case-alchemy";

export function formatDate(isoDateString) {
  const options = { year: "numeric", month: "short", day: "numeric" };
  const date = new Date(isoDateString);
  return date.toLocaleDateString("en-US", options);
}

/**
 * Converts an ISO date string to the format "Wed, Aug 8 2023 - 05:39PM".
 * @param {string} isoDate - The ISO date string to be formatted.
 * @returns {string} The formatted date string.
 */
export function formatDateWithTime(isoDate) {
  const months = [
    "Jan",
    "Feb",
    "Mar",
    "Apr",
    "May",
    "Jun",
    "Jul",
    "Aug",
    "Sep",
    "Oct",
    "Nov",
    "Dec",
  ];

  const date = new Date(isoDate);

  const dayOfWeek = ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"][
    date.getDay()
  ];

  const month = months[date.getMonth()];
  const day = date.getDate();
  const year = date.getFullYear();

  let hours = date.getHours();
  const ampm = hours >= 12 ? "PM" : "AM";
  hours = hours % 12;
  hours = hours ? hours : 12;

  const minutes = date.getMinutes().toString().padStart(2, "0");

  return `${dayOfWeek}, ${month} ${day} ${year} - ${hours}:${minutes}${ampm}`;
}

export function isWithin48Hours(date) {
  const now = new Date();
  const timeDifferenceInMilliseconds = date - now;
  const timeDifferenceInHours = timeDifferenceInMilliseconds / (1000 * 60 * 60);

  return Math.abs(timeDifferenceInHours) <= 48;
}

/**
 *
 * @param {string} str
 * @returns {string}
 */
export const capitalize = (str) => str[0].toUpperCase().concat(str.slice(1));

/**
 *
 * @param {string} camelCaseString input string
 * @returns regular case string
 */
export const camelCaseToRegularCase = (camelCaseString) =>
  (camelCaseString || "")
    .replace(/([a-z])([A-Z])/g, "$1 $2") // Insert space before capital letters
    .replace(/([A-Z])([A-Z][a-z])/g, "$1 $2") // Insert space between consecutive capital letters
    .toLowerCase(); // Convert to lowercase

const _snakeToRegularCase = TransformCase(fromSnake, toLower);
export const snakeToRegularCase = (str) => _snakeToRegularCase(str || "");
