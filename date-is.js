function isValid(date) {
  if (date instanceof Date) {
    return !isNaN(date.getTime());
  }
  if (typeof date === 'number') {
    return !isNaN(date);
  }
  return false;
}

function isAfter(date1, date2) {
  return date1.getTime() > date2.getTime();
}

function isBefore(date1, date2) {
  return date1.getTime() < date2.getTime();
}

function isFuture(date) {
  return isValid(date) && date.getTime() > Date.now();
}

function isPast(date) {
  return isValid(date) && date.getTime() < Date.now();
}
