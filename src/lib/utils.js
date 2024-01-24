import {
  TransformCase,
  fromCamel,
  fromSnake,
  toLower,
  toTitle,
} from "case-alchemy";
import { toast } from "react-toastify";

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

export function isWithinRushFeeLimit(date) {
  const now = new Date();
  const timeDifferenceInMilliseconds = date - now;
  const timeDifferenceInHours = timeDifferenceInMilliseconds / (1000 * 60 * 60);

  return Math.abs(timeDifferenceInHours) <= 36;
}

/**
 *
 * @param {string} str
 * @returns {string}
 */
export const capitalize = (str) =>
  str?.[0]?.toUpperCase().concat(str?.slice(1));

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

export function calculateTimeRemaining(dateString) {
  // Convert the date string to a Date object
  const targetDate = new Date(dateString);

  // Get the current date
  const currentDate = new Date();

  // Calculate the time difference in milliseconds
  const timeDifference = targetDate - currentDate;

  // Calculate days and hours
  const days = Math.floor(timeDifference / (1000 * 60 * 60 * 24));
  const hours = Math.floor(
    (timeDifference % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60)
  );

  // Construct the formatted time remaining string
  const timeRemaining = `${days}d ${hours}h`;

  return timeRemaining;
}

export const camelToTitleCase = TransformCase(fromCamel, toTitle);

export const slowDeepCopy = (data) => JSON.parse(JSON.stringify(data));

export const textOverflow = (text, maxLength) =>
  text.slice(0, maxLength) + (text.length > maxLength ? "..." : "");

/**
 *
 * @param {string | Date} inputDate
 * @returns
 */
export function formatDateToMMDDYYYY(
  inputDate,
  { delimiter = "-" } = { delimiter: "-" }
) {
  if (!inputDate) {
    return;
  }

  const date = new Date(inputDate);

  // Extract day, month, and year components
  const day = String(date.getDate()).padStart(2, "0");
  const month = String(date.getMonth() + 1).padStart(2, "0"); // Note: Months are zero-based
  const year = date.getFullYear();

  // Concatenate components in the desired format
  const formattedDate = `${month}${delimiter}${day}${delimiter}${year}`;

  return formattedDate;
}

/**
 * @template T
 * @param {T} obj
 * @param {Array<keyof T>} omitKeys
 * @returns {T}
 */
export function omit(obj, omitKeys) {
  return Object.keys(obj)
    .filter((key) => !omitKeys.includes(key))
    .reduce((acc, key) => {
      acc[key] = obj[key];
      return acc;
    }, {});
}

/**
 * @template T
 * @param {T} obj
 * @param {Array<keyof T>} pickKeys
 * @returns {T}
 */
export function pick(obj, pickKeys) {
  return pickKeys.reduce((acc, key) => {
    acc[key] = obj[key];
    return acc;
  }, {});
}

/**
 *
 * @param {Date | string} date base date
 * @param {number} duration
 * @param {"seconds" | "minutes" | "hours" | "days" | "weeks" | "months" | "years"} duration_type
 * @returns
 */
export function addDurationToDate(date, duration, duration_type) {
  date = new Date(date);

  const DURATIONS_TYPES_VALUES = {
    seconds: 1000,
    minutes: 1000 * 60,
    hours: 1000 * 60 * 60,
    days: 1000 * 60 * 60 * 24,
    weeks: 1000 * 60 * 60 * 24 * 7,
    months: 1000 * 60 * 60 * 24 * 30,
    years: 1000 * 60 * 60 * 24 * 365,
  };

  return new Date(
    date.getTime() + DURATIONS_TYPES_VALUES[duration_type] * duration
  );
}

export function slugify(str) {
  return str
    ?.toLowerCase()
    .replace(/[^\w ]+/g, "")
    .replace(/ +/g, "-");
}

/**
 * Removes falsy keys from an object and returns a new object with truthy keys.
 *
 * @param {Object} obj - The input object from which to remove falsy keys.
 * @returns {Object} A new object with only the truthy keys from the input object.
 */
export function removeFalsyKeys(obj) {
  // Use Object.keys() to get an array of keys
  const keys = Object.keys(obj);

  // Filter out keys with falsy values (false, undefined, null, "", 0, NaN)
  const truthyKeys = keys.filter((key) => (obj[key] ? key : false));

  // Create a new object with truthy keys using Object.fromEntries()
  const result = Object.fromEntries(truthyKeys.map((key) => [key, obj[key]]));

  return result;
}

export function formatISODateToMMDDYY(isoDateString) {
  if (!isoDateString) return "N/A";

  const date = new Date(isoDateString);
  const year = date.getFullYear() % 100; // Get the last two digits of the year
  const month = (date.getMonth() + 1).toString().padStart(2, "0"); // Month is 0-indexed
  const day = date.getDate().toString().padStart(2, "0");

  return `${month}/${day}/${year}`;
}

export function sum(arr) {
  return arr.reduce((a, b) => a + b, 0);
}

export function createSubmitFunction(formik) {
  /**
   *
   * @param {SubmitEvent} event
   */
  const handleSubmit = (event) => {
    event.preventDefault();

    formik.validateForm().then((errors) => {
      if (Object.keys(errors).length > 0)
        toast.error("Please check form for errors");
    });

    formik.handleSubmit(event);
  };

  return handleSubmit;
}

/**
 * Checks if the given date is a weekend (Saturday or Sunday).
 *
 * @param {string | Date} date - The date to check. Can be a string or a Date object.
 * @returns {boolean} - True if the date is a weekend, false otherwise or if the date is falsy.
 */
export function isWeekend(date) {
  if (!date) {
    return false;
  }

  let parsedDate;

  if (typeof date === "string") {
    parsedDate = new Date(date);
    // Check if the string is an invalid date
    if (isNaN(parsedDate.getTime())) {
      return false;
    }
  } else {
    parsedDate = date;
  }

  const dayOfWeek = parsedDate.getDay();
  return dayOfWeek === 0 || dayOfWeek === 6; // 0 = Sunday, 6 = Saturday
}

// Example usage
console.log(isWeekend("2024-01-20")); // true (Sunday)
console.log(isWeekend(new Date("2024-01-19"))); // true (Saturday)
console.log(isWeekend("invalid date string")); // false
console.log(isWeekend(null)); // false

/**
 * Checks if the given arrival window is within the working hours of 7 AM to 5 PM.
 *
 * @param {string} window - The arrival window in the format "HH:MM AM/PM - HH:MM AM/PM".
 * @returns {boolean} Returns true if the entire window is within working hours, false otherwise.
 */
export function isWithinWorkingHours(window) {
  const workingHoursStart = 7 * 60; // 7 AM in minutes
  const workingHoursEnd = 17 * 60; // 5 PM in minutes

  const [start, end] = window
    .split(" - ")
    .map((time) => convertToMinutes(time));

  return start >= workingHoursStart && end <= workingHoursEnd;
}

/**
 * Converts time in "HH:MM AM/PM" format to minutes since midnight.
 *
 * @param {string} timeStr - The time string in "HH:MM AM/PM" format.
 * @returns {number} The number of minutes since midnight.
 */
function convertToMinutes(timeStr) {
  const [time, modifier] = timeStr.split(" ");
  let [hours, minutes] = time.split(":").map(Number);

  if (hours === 12) {
    hours = 0;
  }
  if (modifier === "PM") {
    hours += 12;
  }

  return hours * 60 + minutes;
}
