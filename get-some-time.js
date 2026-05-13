function firstDayWeek(week, year) {
  const yearNum = parseInt(year);

  // Use setUTCFullYear to correctly handle years < 100 (avoids JS 1900-offset bug)
  const jan1 = new Date(0);
  jan1.setUTCFullYear(yearNum, 0, 1); // month 0 = January, day 1

  const jan1Day = jan1.getUTCDay();

  // Offset back to Monday of week 1 (treat Sunday=0 as 7 for Mon-anchored weeks)
  const dayOffset = jan1Day === 0 ? 6 : jan1Day - 1;

  // Monday of week 1
  const week1Monday = new Date(0);
  week1Monday.setUTCFullYear(yearNum, 0, 1 - dayOffset);

  // Monday of the target week
  const targetMonday = new Date(0);
  targetMonday.setUTCFullYear(
    week1Monday.getUTCFullYear(),
    week1Monday.getUTCMonth(),
    week1Monday.getUTCDate() + (week - 1) * 7
  );

  // If target Monday is before Jan 1, return Jan 1 of the given year
  if (targetMonday < jan1) {
    const yyyy = String(yearNum).padStart(4, "0");
    return `01-01-${yyyy}`;
  }

  // Format as dd-mm-yyyy (zero-pad year to at least 4 digits)
  const dd = String(targetMonday.getUTCDate()).padStart(2, "0");
  const mm = String(targetMonday.getUTCMonth() + 1).padStart(2, "0");
  const yyyy = String(targetMonday.getUTCFullYear()).padStart(4, "0");

  return `${dd}-${mm}-${yyyy}`;
}