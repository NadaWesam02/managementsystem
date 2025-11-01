
const signupBtn = document.querySelector('.button-header');
const logout =  document.getElementById("loguot");
const buttons = document.querySelectorAll(".buttons");

console.log(buttons);


window.addEventListener('DOMContentLoaded', function () {
    const studentData = JSON.parse(localStorage.getItem("studentData"));

    if (studentData && studentData.isRegistered) {

      logout.addEventListener('click', () => {
        localStorage.removeItem("studentData");
      });
    }
  });

  


  window.addEventListener("DOMContentLoaded", () => {
    const studentData = JSON.parse(localStorage.getItem("studentData"));
  
    const historyLink = document.getElementById("historyLink");
    const calendarLink = document.getElementById("calendarLink");
    const navRegister = document.querySelector(".navbar ul li:nth-child(2)");


    if (studentData && studentData.isRegistered) {
      // User is registered
      buttons.forEach(e => e.style.display = "none");
      if (signupBtn) signupBtn.style.display = "none";
      if (logout) logout.style.display = "inline-block";
    } else {
      // User is not registered
      if (signupBtn) signupBtn.style.display = "inline-block";
      if (logout) logout.style.display = "none";
      buttons.forEach(e => e.style.display = "block");
    }
    
     if (studentData){
      navRegister.style.display = "none"
     }

  
    if (!studentData || !studentData.registrationDate) {
      // Hide History and Calendar if user not registered
      if (historyLink) historyLink.style.display = "none";
      if (calendarLink) calendarLink.style.display = "none";
      if (logout) logout.style.display = "none";
    }

  });
  

// manage click event show toggle
const navbar = document.querySelector(".navbar");
const toggle =  document.querySelector(".toggle");



toggle.addEventListener("click", (e) => {
    navbar.classList.toggle("active")
    e.currentTarget.classList.toggle("show")
})





  