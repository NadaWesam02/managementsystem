const studentData = JSON.parse(localStorage.getItem("studentData"));
const historyBody = document.getElementById("history-body");

if (studentData) {
  const date = new Date(studentData.registrationDate);
  const formattedDate = date.toLocaleString();

  const row = `
    <tr>
      <td>${formattedDate}</td>
      <td>${studentData.studentId}</td>
      <td><span>Registered</span></td>
    </tr>
  `;
  historyBody.innerHTML = row;
} else {
  historyBody.innerHTML = `
    <tr>
      <td colspan="3">No registration data found.</td>
    </tr>
  `;
}