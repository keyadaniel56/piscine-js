function isFriday(date) {
  // getDay() returns 5 for Friday (0=Sun, 1=Mon, ..., 5=Fri, 6=Sat)
  return date.getDay() === 5;
}

function isWeekend(date) {
  const day = date.getDay();
  // 0 = Sunday, 6 = Saturday
  return day === 0 || day === 6;
}

function isLeapYear(date) {
  const year = date.getFullYear();
  // Divisible by 4 AND (not divisible by 100 OR divisible by 400)
  return (year % 4 === 0 && year % 100 !== 0) || year % 400 === 0;
}

function isLastDayOfMonth(date) {
  const year  = date.getFullYear();
  const month = date.getMonth(); // 0-indexed

  // Day 0 of next month = last day of current month
  const lastDay = new Date(year, month + 1, 0).getDate();

  return date.getDate() === lastDay;
}