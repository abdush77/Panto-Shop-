const usersContainer = document.getElementById("users");

async function getUsers() {
    try {
        const res = await fetch("http://localhost:3000/users");
        const users = await res.json();

        usersContainer.innerHTML = users.map(user => `
      <div class="bg-white rounded-2xl shadow-lg p-6 hover:scale-105 transition-transform duration-300">
        <h2 class="text-xl font-bold text-gray-800 mb-3">${user.fullname}</h2>
        <p class="text-gray-700"><span class="font-medium">📞 Telefon:</span> ${user.phoneNumber}</p>
        <p class="text-gray-700"><span class="font-medium">✉️ Email:</span> ${user.email}</p>
        <p class="text-gray-700"><span class="font-medium">🆔 ID:</span> ${user.id}</p>
      </div>
    `).join("");
    } catch (err) {
        usersContainer.innerHTML = `<p class="text-red-500">Xatolik: ${err.message}</p>`;
    }
}

getUsers();
