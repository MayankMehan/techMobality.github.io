function saveAccount() {
      const username = document.getElementById("username").value;
      const password = document.getElementById("password").value;
      const confirmPassword = document.getElementById("confirm-password").value;
      const error = document.getElementById("error-msg");
      const success = document.getElementById("success-msg");

      if (password !== confirmPassword) {
        error.textContent = "Passwords do not match!";
        success.textContent = "";
        return false;
      }

      // Store in localStorage
      const userData = {
        username,
        password
      };
      localStorage.setItem("technobilityUser", JSON.stringify(userData));

      success.textContent = "Account created successfully!";
      error.textContent = "";

      setTimeout(() => {
        window.location.href = "userloginform.html";
      }, 1500);

      return false;
    }

  function createAccount() {
    const name = document.getElementById("name").value;
    const username = document.getElementById("username").value;
    const email = document.getElementById("email").value;
    const phone = document.getElementById("phone").value;
    const password = document.getElementById("password").value;
    const confirmPassword = document.getElementById("confirmPassword").value;

    if (password !== confirmPassword) {
      alert("Passwords do not match!");
      return false;
    }

    const newUser = {
      name,
      username,
      email,
      phone,
      password,
      createdAt: new Date().toLocaleString()
    };

    let users = JSON.parse(localStorage.getItem("technobilityUsers")) || [];
    users.push(newUser);
    localStorage.setItem("technobilityUsers", JSON.stringify(users));

    window.location.href = "usercheck.html";
    return false;
  }



  function saveAccount() {
    const fullname = document.getElementById("fullname").value;
    const username = document.getElementById("username").value;
    const email = document.getElementById("email").value;
    const phone = document.getElementById("phone").value;
    const password = document.getElementById("password").value;
    const confirmPassword = document.getElementById("confirm-password").value;
    const error = document.getElementById("error-msg");
    const success = document.getElementById("success-msg");

    if (password !== confirmPassword) {
      error.textContent = "Passwords do not match!";
      success.textContent = "";
      return false;
    }

    const newUser = {
      fullname,
      username,
      email,
      phone,
      password,
      createdAt: new Date().toLocaleString()
    };

    let users = JSON.parse(localStorage.getItem("technobilityUsers")) || [];
    users.push(newUser);
    localStorage.setItem("technobilityUsers", JSON.stringify(users));

    success.textContent = "Account created successfully!";
    error.textContent = "";

    setTimeout(() => {
      window.location.href = "userloginform.html"; // Redirect to check page
    }, 1500);

    return false;
  }


  document.getElementById("registerForm").addEventListener("submit", function(e) {
  e.preventDefault();

  const fullname = document.getElementById("fullname").value;
  const username = document.getElementById("username").value;
  const email = document.getElementById("email").value;
  const phone = document.getElementById("phone").value;
  const password = document.getElementById("password").value;

  const createdAt = new Date().toLocaleString();

  const newUser = {
    fullname,
    username,
    email,
    phone,
    password,
    createdAt
  };

  const users = JSON.parse(localStorage.getItem("technobilityUsers")) || [];
  users.push(newUser);
  localStorage.setItem("technobilityUsers", JSON.stringify(users));

  // Redirect to login page instead of check.html
  window.location.href = "login.html";
});


function saveAccount() {
  const fullname = document.getElementById("fullname").value;
  const username = document.getElementById("username").value;
  const email = document.getElementById("email").value;
  const phone = document.getElementById("phone").value;
  const password = document.getElementById("password").value;
  const confirmPassword = document.getElementById("confirm-password").value;
  const error = document.getElementById("error-msg");
  const success = document.getElementById("success-msg");

  if (password !== confirmPassword) {
    error.textContent = "Passwords do not match!";
    success.textContent = "";
    return false;
  }

  const newUser = {
    fullname,
    username,
    email,
    phone,
    password,
    createdAt: new Date().toLocaleString()
  };

  let users = JSON.parse(localStorage.getItem("technobilityUsers")) || [];
  users.push(newUser);
  localStorage.setItem("technobilityUsers", JSON.stringify(users));

  success.textContent = "Account created successfully!";
  error.textContent = "";

  setTimeout(() => {
    window.location.href = "userloginform.html"; // Redirect to login
  }, 1500);

  return false;
}


