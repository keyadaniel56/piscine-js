function firstDayWeek(week, year) {
  const yearNum = parseInt(year);

  // Get January 1st of the given year and its day of week (0=Sun, 1=Mon...6=Sat)
  const jan1 = new Date(yearNum, 0, 1);
  const jan1Day = jan1.getDay();

  // Calculate how many days to go back to reach the Monday of week 1.
  // If Jan 1 is Sunday (0), treat it as 7 so Monday is always "before" it.
  const dayOffset = jan1Day === 0 ? 6 : jan1Day - 1;

  // Monday of week 1 = Jan 1 minus its weekday offset
  const week1Monday = new Date(yearNum, 0, 1 - dayOffset);

  // Monday of the requested week
  const targetMonday = new Date(week1Monday);
  targetMonday.setDate(week1Monday.getDate() + (week - 1) * 7);

  // If the target Monday falls before Jan 1, return Jan 1 instead
  if (targetMonday < jan1) {
    return `01-01-${year}`;
  }

  // Format as dd-mm-yyyy
  const dd = String(targetMonday.getDate()).padStart(2, "0");
  const mm = String(targetMonday.getMonth() + 1).padStart(2, "0");
  const yyyy = targetMonday.getFullYear();

  return `${dd}-${mm}-${yyyy}`;
}