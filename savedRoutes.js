const saveRoutes = JSON.parse(localStorage.getItem("studentData"));
  

if (!saveRoutes || !saveRoutes.registrationDate) {
    location.replace("./index.html");
}