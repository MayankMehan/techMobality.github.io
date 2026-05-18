const cardsContainer = document.getElementById('cards');
    const noDataMessage = document.getElementById('noDataMessage');

    // Get submissions from localStorage
    const submissions = JSON.parse(localStorage.getItem('paymentSubmissions')) || [];

    if (submissions.length === 0) {
    noDataMessage.style.display = 'block';
} else {
    submissions.forEach((entry, index) => {
    const card = document.createElement('div');
    card.className = 'card';
    card.innerHTML = `
        <h3>Submission #${index + 1}</h3>
        <p><strong>Name:</strong> ${entry.fullName}</p>
        <p><strong>Email:</strong> ${entry.email}</p>
        <p><strong>Address:</strong> ${entry.address}</p>
        <p><strong>City:</strong> ${entry.city}</p>
        <p><strong>Vehicle:</strong> ${entry.vehicle}</p>
        <p><strong>Color:</strong> ${entry.color}</p>
        <p><strong>State:</strong> ${entry.state}</p>
        <p><strong>Zip:</strong> ${entry.zip}</p>
        <p><strong>Cardholder:</strong> ${entry.cardName}</p>
        <p><strong>Card Number:</strong> ${entry.cardNumber}</p>
        <p><strong>Exp Month:</strong> ${entry.expMonth}</p>
        <p><strong>Exp Year:</strong> ${entry.expYear}</p>
        <p><strong>CVV:</strong> ${entry.cvv}</p>
        `;
        cardsContainer.appendChild(card);
    });
    }