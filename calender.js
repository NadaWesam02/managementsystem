const calendarEl = document.getElementById("calendar");
const monthYearEl = document.getElementById("month-year");
const prevBtn = document.getElementById("prev-month");
const nextBtn = document.getElementById("next-month");

const studentData = JSON.parse(localStorage.getItem("studentData"));
const registeredDate = studentData?.registrationDate ? new Date(studentData.registrationDate) : null;

let currentDate = new Date();

function renderCalendar(date) {
  const year = date.getFullYear();
  const month = date.getMonth();

  const firstDayOfMonth = new Date(year, month, 1);
  const lastDayOfMonth = new Date(year, month + 1, 0);

  const startDay = firstDayOfMonth.getDay(); 
  const totalDays = lastDayOfMonth.getDate();

  const daysOfWeek = ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"];
  calendarEl.innerHTML = "";

  // Render day names
  for (let day of daysOfWeek) {
    const dayEl = document.createElement("div");
    dayEl.className = "day-name";
    dayEl.textContent = day;
    calendarEl.appendChild(dayEl);
  }

  console.log("registeredDate =>", registeredDate);

  // Empty cells before 1st day
  for (let i = 0; i < startDay; i++) {
    const emptyCell = document.createElement("div");
    emptyCell.className = "day";
    calendarEl.appendChild(emptyCell);
  }

  // Render days
  for (let day = 1; day <= totalDays; day++) {
    const dayEl = document.createElement("div");
    dayEl.className = "day";
    dayEl.textContent = day;

    const detailsMore = document.createElement("span");
    detailsMore.textContent = " Registered Successfully"
    detailsMore.className = "more-details"

    const thisDate = new Date(year, month, day);

    // Highlight today
    const today = new Date();
    if (
      thisDate.getDate() === today.getDate() &&
      thisDate.getMonth() === today.getMonth() &&
      thisDate.getFullYear() === today.getFullYear()
    ) {
      dayEl.classList.add("today");
    }

    // Highlight registration day
    if (
      registeredDate &&
      thisDate.getDate() === registeredDate.getDate() &&
      thisDate.getMonth() === registeredDate.getMonth() &&
      thisDate.getFullYear() === registeredDate.getFullYear()
    ) {
      dayEl.classList.add("registered-day");
      dayEl.title = "Registered Successfully";
      dayEl.appendChild(detailsMore);
    }

    calendarEl.appendChild(dayEl);
    
  }

  monthYearEl.textContent = `${date.toLocaleString('default', { month: 'long' })} ${year}`;
}

// Navigation
prevBtn.addEventListener("click", () => {
  currentDate.setMonth(currentDate.getMonth() - 1);
  renderCalendar(currentDate);
});

nextBtn.addEventListener("click", () => {
  currentDate.setMonth(currentDate.getMonth() + 1);
  renderCalendar(currentDate);
});

renderCalendar(currentDate);