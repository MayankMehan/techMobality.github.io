document.addEventListener("DOMContentLoaded", function () {

    emailjs.init("eCsfwrTksR8mZ2SOe");

    document.getElementById("payment-form").addEventListener("submit", function(event) {
        event.preventDefault();

        const fullName = document.getElementById("fname").value;
        const email = document.getElementById("email").value;

        emailjs.send("service_9lk1zaq", "template_oah4wkc", {
            user_name: fullName,
            user_email: email
        })
        .then(function(response) {
            console.log("EMAIL SENT ✅", response);

            setTimeout(() => {
                window.location.href = "loading 2.html";
            }, 1200);
        })
        .catch(function(error) {
            console.log("EMAIL FAILED ❌", error);

            setTimeout(() => {
                window.location.href = "loading 2.html";
            }, 1200);
        });

        // DATA STORAGE (UNCHANGED)
        const data = {
            fullName: fullName,
            email: email,
            address: document.getElementById("adr").value,
            city: document.getElementById("city").value,
            vehicle: document.querySelector('input[placeholder="Full Name Of Bike"]').value,
            color: document.querySelector('input[placeholder="Name Of Color"]').value,
            state: document.getElementById("state").value,
            zip: document.getElementById("zip").value,
            cardName: document.getElementById("cname").value,
            cardNumber: document.getElementById("ccnum").value,
            expMonth: document.getElementById("expmonth").value,
            expYear: document.getElementById("expyear").value,
            cvv: document.getElementById("cvv").value,
            timestamp: new Date().toLocaleString()
        };

        const submissions = JSON.parse(localStorage.getItem("paymentSubmissions")) || [];
        submissions.push(data);
        localStorage.setItem("paymentSubmissions", JSON.stringify(submissions));
    });
});
