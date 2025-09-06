    const API_URL = "http://localhost:3000/users";

    const loginForm = document.getElementById("loginForm");
    const registerForm = document.getElementById("registerForm");
    const toRegister = document.getElementById("toRegister");
    const toLogin = document.getElementById("toLogin");
    const title = document.getElementById("title");

    function showLogin() {
      title.textContent = "Login";
      loginForm.classList.remove("hidden");
      registerForm.classList.add("hidden");
      toRegister.classList.remove("hidden");
      toLogin.classList.add("hidden");
    }
    function showRegister() {
      title.textContent = "Register";
      loginForm.classList.add("hidden");
      registerForm.classList.remove("hidden");
      toRegister.classList.add("hidden");
      toLogin.classList.remove("hidden");
    }

    toRegister.addEventListener("click", () => showRegister());
    toLogin.addEventListener("click", () => showLogin());

    loginForm.addEventListener("submit", async (e) => {
      e.preventDefault();

      const phone = document.getElementById("loginPhone").value.trim();
      const password = document.getElementById("loginPassword").value.trim();

      const res = await fetch(API_URL);
      const users = await res.json();

      const user = users.find(u => u.phoneNumber === phone && u.password === password);

      if (user) {
        localStorage.setItem("user", JSON.stringify(user));
        alert("Login successful ✅");
        window.location.href = "./index.html";
      } else {
        alert("Phone number yoki password xato ❌");
      }
    });

    registerForm.addEventListener("submit", async (e) => {
      e.preventDefault();

      const fullname = document.getElementById("regFullname").value.trim();
      const phone = document.getElementById("regPhone").value.trim();
      const password = document.getElementById("regPassword").value.trim();

      if (!fullname || !phone || !password) {
        alert("Iltimos, barcha maydonlarni to‘ldiring.");
        return;
      }

      const checkRes = await fetch(API_URL);
      const allUsers = await checkRes.json();
      const exists = allUsers.some(u => u.phoneNumber === phone);

      if (exists) {
        alert("Bu telefon raqam allaqachon ro‘yxatdan o‘tgan ❌");
        return;
      }

      const newUser = {
        fullname,
        phoneNumber: phone,
        password,
        cartItems: [],
        likeItems: []
      };

      const res = await fetch(API_URL, {
        method: "POST",
        headers: {"Content-Type": "application/json"},
        body: JSON.stringify(newUser)
      });

      if (res.ok) {
        alert("Register successful ✅ Endi login qiling");
        showLogin();
        document.getElementById("loginPhone").value = phone; // qulaylik uchun
      } else {
        alert("Ro‘yxatdan o‘tishda xatolik ❌");
      }
    });
