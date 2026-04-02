//creae function to show day and month
function showDate() {
  const date = new Date();
  const day = date.getDate();
  const monthNames = ["JANUARY", "FEBRUARY", "MARCH", "APRIL", "MAY", "JUNE", "JULY", "AUGUST", "SEPTEMBER", "OCTOBER", "NOVEMBER", "DECEMBER"];
  const month = monthNames[date.getMonth()];  

  document.getElementById("day").textContent = day;
  document.getElementById("month").textContent = month;
}

showDate();