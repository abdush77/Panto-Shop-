document.addEventListener("DOMContentLoaded", () => {
    let userData = JSON.parse(localStorage.getItem("users"));

    if (!userData) {
        userData = {
            name: "Abdurahmon",
            email: "abdurahmon@gmail.com",
            phone: "+998 90 123 45 67",
            city: "Toshkent",
            country: "O‘zbekiston",
            products: [
                { title: "Sofa", price: 250 },
                { title: "Lamp", price: 50 },
                { title: "Chair", price: 120 }
            ]
        };

        localStorage.setItem("user", JSON.stringify(userData));
    }

    document.getElementById("profileName").textContent = userData.name;
    document.getElementById("profileEmail").textContent = userData.email;
    document.getElementById("profilePhone").textContent = userData.phone;

    document.getElementById("infoName").textContent = userData.name;
    document.getElementById("infoEmail").textContent = userData.email;
    document.getElementById("infoPhone").textContent = userData.phone;
    document.getElementById("infoCity").textContent = userData.city;
    document.getElementById("infoCountry").textContent = userData.country;

    const productList = document.getElementById("productList");
    productList.innerHTML = "";

    userData.products.forEach(product => {
        const li = document.createElement("li");
        li.className = "bg-gray-100 rounded-lg p-3 flex justify-between items-center";
        li.innerHTML = `
      <span>${product.title}</span>
      <span class="text-sm text-gray-500">$${product.price}</span>
    `;
        productList.appendChild(li);
    });
});

