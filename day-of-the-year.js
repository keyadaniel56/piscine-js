function dayOfTheYear(date) {
  const year = date.getFullYear();

  // Jan 1st of the same year, at midnight
  const jan1 = new Date(year, 0, 1);

  // Difference in milliseconds → convert to whole days → +1 to make Jan 1st = day 1
  const MS_PER_DAY = 1000 * 60 * 60 * 24;
  return Math.floor((date - jan1) / MS_PER_DAY) + 1;
}