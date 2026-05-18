function togglePasswordVisibility() {
    const passwordInput = document.getElementById("password");
    const toggleCheckbox = document.getElementById("togglePassword");

    if (toggleCheckbox.checked) {
        passwordInput.type = "text";
    } else {
        passwordInput.type = "password";
    }
}

function adminLogin() {
    const username = document.getElementById("username").value.toLowerCase();
    const password = document.getElementById("password").value;

    const correctPassword = "admin123";

    const adminUsers = {
        "devil": "Devil",
        "Shubham": "Shubham",
        "zita": "Zita"
    };

    if (password === correctPassword && adminUsers[username]) {
        // Save the display name to localStorage
        localStorage.setItem("adminDisplayName", adminUsers[username]);

        alert("Login successful! Welcome, " + adminUsers[username] + ".");

        setTimeout(() => {
            window.location.href = "admindashboard.html";
        }, 500);
    } else {
        alert("Invalid username or password");
    }
}
