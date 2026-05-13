function addWeek(date) {
  // Epoch date: 0001-01-01 (Monday)
  const epoch = new Date('0001-01-01');
  
  // Calculate the difference in milliseconds
  const diffMs = date - epoch;
  
  // Convert to days
  const diffDays = Math.floor(diffMs / (1000 * 60 * 60 * 24));
  
  // Map to 14-day week system using modulo
  const dayIndex = diffDays % 14;
  
  // 14-day week array
  const weekDays = [
    'Monday',
    'Tuesday',
    'Wednesday',
    'Thursday',
    'Friday',
    'Saturday',
    'Sunday',
    'secondMonday',
    'secondTuesday',
    'secondWednesday',
    'secondThursday',
    'secondFriday',
    'secondSaturday',
    'secondSunday'
  ];
  
  return weekDays[dayIndex];
}

function timeTravel({ date, hour, minute, second }) {
  // Create a copy of the date to avoid side effects
  const newDate = new Date(date);
  
  // Update the time components
  newDate.setHours(hour);
  newDate.setMinutes(minute);
  newDate.setSeconds(second);
  
  return newDate;
}
