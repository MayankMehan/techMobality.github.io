document.getElementById("loginForm").addEventListener("submit", function (e) {
  e.preventDefault(); // prevent default form submission

  const enteredUsername = document.getElementById("username").value;
  const enteredPassword = document.getElementById("password").value;
  const error = document.getElementById("error-msg");
  const success = document.getElementById("success-msg");

  const users = JSON.parse(localStorage.getItem("technobilityUsers")) || [];

  const matchedUser = users.find(user => user.username === enteredUsername && user.password === enteredPassword);

  if (matchedUser) {
    localStorage.setItem("loggedInUser", JSON.stringify(matchedUser));
    error.textContent = "";
    success.textContent = "Login successful!";
    setTimeout(() => {
      window.location.href = "TechMobality.html";
    }, 1000);
  } else {
    error.textContent = "Invalid username or password! Type carefully.";
    success.textContent = "";
  }
});

function switchAdmin() {
  window.location.href = "Adminlogin.html";
}
