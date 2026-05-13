function dayOfTheYear(date) {
  const year = date.getUTCFullYear();

  // Use setUTCFullYear to correctly handle years < 100 (avoids JS 1900-offset bug)
  const jan1 = new Date(0);
  jan1.setUTCFullYear(year, 0, 1); // Jan 1st of the same year, at UTC midnight

  const MS_PER_DAY = 1000 * 60 * 60 * 24;
  return Math.floor((date - jan1) / MS_PER_DAY) + 1;
}