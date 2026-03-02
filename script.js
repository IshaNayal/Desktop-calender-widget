function updateCalendar() {
  const now = new Date();

  const day = now.getDate();
  const monthNames = [
    "January", "February", "March", "April", "May", "June",
    "July", "August", "September", "October", "November", "December"
  ];
  const month = monthNames[now.getMonth()];
  const year = now.getFullYear();

  // Update elements
  document.getElementById('day').textContent = day;
  document.getElementById('month').textContent = `${month} ${year}`; // e.g., "January 2026"

  // Generate calendar grid
  generateCalendar();
}

function generateCalendar() {
  const now = new Date();
  const year = now.getFullYear();
  const month = now.getMonth();

  const firstDay = new Date(year, month, 1);
  const lastDay = new Date(year, month + 1, 0);
  const daysInMonth = lastDay.getDate();
  const startingDayOfWeek = firstDay.getDay(); // 0 = Sunday

  

  let calendarHTML = '<div class="calendar-header">';
  dayNames.forEach(day => {
    calendarHTML += `<div class="day-name">${day}</div>`;
  });
  calendarHTML += '</div><div class="calendar-dates">';

  // Add empty cells for days before the first day
  for (let i = 0; i < startingDayOfWeek; i++) {
    calendarHTML += '<div class="date-cell empty"></div>';
  }

  // Add dates
  for (let date = 1; date <= daysInMonth; date++) {
    const isToday = date === now.getDate();
    calendarHTML += `<div class="date-cell${isToday ? ' today' : ''}">${date}</div>`;
  }

  calendarHTML += '</div>';

  document.getElementById('calendar-grid').innerHTML = calendarHTML;
}

// Call it once
updateCalendar();

// Optional: update every day automatically at midnight
setInterval(updateCalendar, 1000 * 60 * 60); // every hour
