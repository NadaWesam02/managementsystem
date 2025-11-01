const saveRoutes = JSON.parse(localStorage.getItem("studentData"));
  

if (saveRoutes) {
    location.replace("./index.html");
}


// manage register and saved data user
document.getElementById('registration-form').addEventListener('submit', function (e) {
  e.preventDefault();

  const name = document.getElementById('name').value.trim();
  const studentId = document.getElementById('studentId').value.trim();
  const email = document.getElementById('email').value.trim();
  const password = document.getElementById('password').value.trim();
  const registrationDate = new Date().toISOString(); 
  const messageError = document.querySelector(".message-error");
  const logined =  document.querySelector(".logined");

  const student = {
    name,
    studentId,
    email,
    password,
    isRegistered: true,
    registrationDate
  };

  const passwordRegex = /^(?=.*[a-zA-Z])(?=.*\d).{8,}$/;
  const studentIdRegex = /^\d{6}$/;

  try {
    // Validate student ID
    if (!studentIdRegex.test(studentId)) {
      messageError.textContent = "Student ID must be exactly 6 digits.";
      messageError.classList.add("show");
      return;
    }

    // Validate password
    if (!passwordRegex.test(password)) {
      messageError.textContent = "Password must be at least 8 characters and include letters and numbers.";
      messageError.classList.add("show");
      return;
    }

    localStorage.setItem("studentData", JSON.stringify(student));
    messageError.classList.remove("show");
    // alert("Registration successful!");
    logined.classList.add("show");

    setTimeout(() => {
      window.location.reload()
      window.location.href = "./history.html";
    }, 900)

  } catch (error) {
    console.log(error);
  }
});

  