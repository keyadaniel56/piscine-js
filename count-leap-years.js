function countLeapYears(date) {
  const year = date.getFullYear() - 1; // "up to but not including" the given year

  if (year < 1) return 0;

  // Mathematical formula — no loop needed:
  // Leap years = divisible by 4, minus divisible by 100, plus divisible by 400
  return (
    Math.floor(year / 4) -
    Math.floor(year / 100) +
    Math.floor(year / 400)
  );
}