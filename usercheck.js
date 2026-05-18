const users = JSON.parse(localStorage.getItem("technobilityUsers")) || [];

const userList = document.getElementById("userList");

function highlightMatch(text, keyword) {
    if (!keyword) return text;
    const regex = new RegExp(`(${keyword})`, "gi");
    return text.replace(regex, '<span class="highlight">$1</span>');
}

function renderUsers(filteredUsers, keyword = "") {
    userList.innerHTML = "";

    if (filteredUsers.length === 0) {
        userList.innerHTML = "<h3>No user found with that keyword!</h3>";
        return;
    }

    filteredUsers.forEach((user, index) => {
        const box = document.createElement("div");
        box.className = "user-box";

        box.innerHTML = `
            <h3>User ${index + 1}</h3>
            <div class="info-item"><span>Name:</span> ${highlightMatch(user.fullname, keyword)}</div>
            <div class="info-item"><span>Username:</span> ${highlightMatch(user.username, keyword)}</div>
            <div class="info-item"><span>Email:</span> ${highlightMatch(user.email, keyword)}</div>
            <div class="info-item"><span>Phone:</span> ${highlightMatch(user.phone, keyword)}</div>
            <div class="info-item"><span>Password:</span> ${highlightMatch(user.password, keyword)}</div>
            <div class="info-item"><span>Account Created:</span> ${highlightMatch(user.createdAt, keyword)}</div>
        `;
        userList.appendChild(box);
    });
}

function filterUsers() {
    const searchValue = document.getElementById("searchInput").value.toLowerCase().trim();

    const filtered = users.filter(user => {
        const combinedInfo = Object.values(user).join(" ").toLowerCase();
        return combinedInfo.includes(searchValue);
    });

    renderUsers(filtered, searchValue);
}

// Initial render
renderUsers(users);
