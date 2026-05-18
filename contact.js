document.addEventListener("DOMContentLoaded", function () {
    const form = document.getElementById("contactForm");

    form.addEventListener("submit", function (e) {
    e.preventDefault();

    const formData = new FormData(form);
    const userEmail = document.getElementById("userEmail").value;

    formData.append("_cc", userEmail);
    formData.append("_autoresponse", "Thank you for contacting us. We have received your message.");
    formData.append("_captcha", "false");

    fetch("https://formsubmit.co/ajax/mayankmehan65@gmail.com", {
        method: "POST",
        body: formData
    })
    .then(response => {
        if (response.ok) {
        alert("Your message has been sent. Thank you!");
        window.location.href = "contact.html";
        } else {
        alert("Failed to send message. Please try again.");
        }
    })
    .catch(error => {
        console.error("Error:", error);
        alert("Error sending message.");
        });
    });
});