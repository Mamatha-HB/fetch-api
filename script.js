const userList = document.getElementById("userList");
const errorElement = document.getElementById("error");
const reloadBtn = document.getElementById("reloadBtn");

async function fetchUsers() {
  userList.innerHTML = "";
  errorElement.textContent = "";
  try {
    const response = await fetch("https://jsonplaceholder.typicode.com/users");
    if (!response.ok) {
      throw new Error(`HTTP error! status: ${response.status}`);
    }
    const users = await response.json();
    users.forEach(user => {
      const userCard = document.createElement("div");
      userCard.className = "user-card";
      userCard.innerHTML = `
        <h2>${user.name}</h2>
        <p><strong>Email:</strong> ${user.email}</p>
        <p><strong>Address:</strong> ${user.address.street}, ${user.address.city}</p>
      `;
      userList.appendChild(userCard);
    });
  } catch (error) {
    errorElement.textContent = "Failed to fetch user data. Please check your internet connection.";
    console.error("Error:", error);
  }
}

reloadBtn.addEventListener("click", fetchUsers);

// Initial fetch
fetchUsers();
