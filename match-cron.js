function matchCron(cron, date) {
  const [minute, hour, dayOfMonth, month, dayOfWeek] = cron.split(" ");

  // Extract date components
  const dateMinute     = date.getMinutes();
  const dateHour       = date.getHours();
  const dateDayOfMonth = date.getDate();
  const dateMonth      = date.getMonth() + 1; // getMonth() is 0-indexed

  // JS getDay(): 0=Sun, 1=Mon...6=Sat
  // Cron expects:  1=Mon, 2=Tue...7=Sun
  const jsDow = date.getDay();
  const dateDayOfWeek = jsDow === 0 ? 7 : jsDow; // convert Sunday from 0 → 7

  // Helper: wildcard always matches; otherwise compare as numbers
  const matches = (field, value) => field === "*" || parseInt(field) === value;

  return (
    matches(minute,     dateMinute)     &&
    matches(hour,       dateHour)       &&
    matches(dayOfMonth, dateDayOfMonth) &&
    matches(month,      dateMonth)      &&
    matches(dayOfWeek,  dateDayOfWeek)
  );
}