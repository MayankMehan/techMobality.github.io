function updateClock() {
const now = new Date();

    const hours = now.getHours().toString().padStart(2, '0');
    const mins = now.getMinutes().toString().padStart(2, '0');
    const secs = now.getSeconds().toString().padStart(2, '0');

const day = now.getDate().toString().padStart(2, '0');
const month = (now.getMonth() + 1).toString().padStart(2, '0');
const year = now.getFullYear();

document.getElementById("time").textContent = `${hours}:${mins}:${secs}`;
document.getElementById("date").textContent = `${day}-${month}-${year}`;
}

setInterval(updateClock, 1000);
updateClock();

document.getElementById("btnUserLogin").addEventListener("click", function () {
    window.open("usercheck.html", "_blank");

});

document.getElementById("btnCheckform").addEventListener("click", function () {
    window.open("checkform.html", "_blank");

});

document.getElementById("btnMore1").addEventListener("click", function () {
    window.open("user-login-details.html", "_blank");

});

document.getElementById("btnMore2").addEventListener("click", function () {
    window.open("user-login-details.html", "_blank");

});


// Get stored display name
const displayName = localStorage.getItem("adminDisplayName");

// Show it in the panel
if (displayName) {
    document.getElementById("adminNameDisplay").textContent = "Logged in as: " + displayName;
} else {
    document.getElementById("adminNameDisplay").textContent = "Logged in as: Unknown";
}

