/**
 * Checks if a given value is a valid date.
 * Accepts a Date object, number (timestamp), or date string.
 * @param {Date|number|string} date
 * @returns {boolean}
 */
function isValid(date) {
  const d = date instanceof Date ? date : new Date(date);
  return !isNaN(d.getTime());
}

/**
 * Returns true if date1 is after date2.
 * @param {Date} date1
 * @param {Date} date2
 * @returns {boolean}
 */
function isAfter(date1, date2) {
  return date1.getTime() > date2.getTime();
}

/**
 * Returns true if date1 is before date2.
 * @param {Date} date1
 * @param {Date} date2
 * @returns {boolean}
 */
function isBefore(date1, date2) {
  return date1.getTime() < date2.getTime();
}

/**
 * Returns true if the date is valid and occurs after the current time.
 * @param {Date} date
 * @returns {boolean}
 */
function isFuture(date) {
  return isValid(date) && date.getTime() > Date.now();
}

/**
 * Returns true if the date is valid and occurs before the current time.
 * @param {Date} date
 * @returns {boolean}
 */
function isPast(date) {
  return isValid(date) && date.getTime() < Date.now();
}


// --- Example usage ---
{
  const date1   = new Date("2024-01-01");
  const date2   = new Date("2023-01-01");
  const invalid = new Date("invalid");

  console.log(isValid(date1));                   // true
  console.log(isValid(invalid));                 // false
  console.log(isValid(Date.now()));              // true  (number timestamp)
  console.log(isAfter(date1, date2));            // true
  console.log(isBefore(date2, date1));           // true
  console.log(isFuture(new Date("2999-01-01"))); // true
  console.log(isPast(new Date("1999-12-31")));   // true
}