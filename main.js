const tabs = document.querySelectorAll(".tab-btn");
const sections = document.querySelectorAll(".category-section");


tabs.forEach(tab => {
    tab.addEventListener("click", () => {
        sections.forEach(sec => sec.classList.add("hidden"));
        tabs.forEach(btn => btn.classList.remove("text-blue-600"));
        const target = document.getElementById(tab.dataset.target);
        if (target) {
            target.classList.remove("hidden");
            tab.classList.add("text-blue-600");
        }
    });
});

async function getProducts() {
    try {
        const res = await fetch("http://localhost:3000/products");
        if (!res.ok) throw new Error("API fetchda xatolik");
        return await res.json();
    } catch (err) {
        console.error("Xato:", err);
        return [];
    }
}

const WRAPPER_ID_BY_CATEGORY = {
    chair: "chair-wrapper",
    beds: "beds-wrapper",
    sofas: "sofas-wrapper",
    lamps: "lamps-wrapper",
};

async function renderProducts() {
    const products = await getProducts();

    Object.values(WRAPPER_ID_BY_CATEGORY).forEach(id => {
        const el = document.getElementById(id);
        if (el) el.innerHTML = "";
    });

    products.forEach(p => {
        const wrapperId = WRAPPER_ID_BY_CATEGORY[p.category];
        const wrapper = document.getElementById(wrapperId);
        if (!wrapper) return;

        wrapper.insertAdjacentHTML(
            "beforeend",
            `
  <div class="w-[300px] bg-white rounded-2xl shadow-md overflow-hidden">
    <img src="${p.img}" alt="${p.title}" class="w-full h-[300px] object-contain" />
    <div class="p-4">
      <p class="text-gray-400 text-sm">${p.category}</p>
      <h3 class="font-semibold text-lg">${p.title}</h3>
      <div class="flex items-center text-yellow-400 my-2">★★★★★</div>
      <div class="flex justify-between items-center">
        <p class="text-xl font-bold text-gray-700">$${p.cost}</p>
        <button data-id="${p.id}" class="add-to-cart w-10 h-10 flex items-center justify-center bg-blue-900 text-white rounded-full">+</button>
      </div>
    </div>
  </div>
      `
        );
    });

    setupAllCarousels();

    setupCartButtons(products);
}

const stateByTrack = new Map();

function setupCarousel(trackId) {
    const track = document.getElementById(trackId);
    if (!track) return;

    const viewport = track.parentElement;
    const cards = Array.from(track.children);
    if (!cards.length) return;

    const gapRaw = getComputedStyle(track).gap || "24px";
    const gap = parseFloat(gapRaw);

    const cardW = cards[0].getBoundingClientRect().width;
    const step = cardW + gap;

    const visibleCount = Math.max(
        1,
        Math.floor((viewport.clientWidth + gap) / step)
    );
    const maxIndex = Math.max(0, cards.length - visibleCount);
    const prev = stateByTrack.get(trackId) || { index: 0 };
    const index = Math.min(prev.index, maxIndex);

    stateByTrack.set(trackId, { index, step, maxIndex, gap });

    track.style.transform = `translateX(-${index * step}px)`;
}

function setupAllCarousels() {
    Object.values(WRAPPER_ID_BY_CATEGORY).forEach(setupCarousel);
}

document.querySelectorAll("[data-dir]").forEach(btn => {
    btn.addEventListener("click", () => {
        const dir = Number(btn.dataset.dir);
        const trackId = btn.dataset.target;
        const track = document.getElementById(trackId);
        if (!track) return;

        const st = stateByTrack.get(trackId);
        if (!st) return;

        let nextIndex = st.index + dir;
        if (nextIndex > st.maxIndex) nextIndex = 0;
        if (nextIndex < 0) nextIndex = st.maxIndex;

        st.index = nextIndex;
        track.style.transform = `translateX(-${st.index * st.step}px)`;
    });
});

window.addEventListener("resize", () => setupAllCarousels());

renderProducts();

function setupCartButtons(products) {
    const buttons = document.querySelectorAll(".add-to-cart");
    buttons.forEach(btn => {
        btn.addEventListener("click", async () => {
            let user = JSON.parse(localStorage.getItem("user"));
            if (!user) {
                alert("Iltimos, avval login qiling!");
                return;
            }

            const id = btn.dataset.id;
            const product = products.find(p => p.id == id);

            let existing = user.cartItems.find(item => item.id === product.id);
            if (existing) {
                existing.count += 1;
            } else {
                user.cartItems.push({
                    id: product.id,
                    title: product.title,
                    img: product.img,
                    cost: product.cost,
                    count: 1
                });
            }

            localStorage.setItem("user", JSON.stringify(user));

            try {
                const res = await fetch(`http://localhost:3000/users/${user.id}`, {
                    method: "PATCH",
                    headers: {
                        "Content-Type": "application/json"
                    },
                    body: JSON.stringify({
                        cartItems: user.cartItems
                    })
                });

                if (!res.ok) throw new Error("DB yangilashda xatolik!");
                const updatedUser = await res.json();
                console.log("DB yangilandi ✅", updatedUser);
            } catch (err) {
                console.error("Xato:", err);
            }
        });
    });
}


let btn_auth = document.querySelector(".btn_auth");
if (btn_auth) {
    btn_auth.addEventListener('click', () => {
        window.location.href = './auth.html';
    });
}

let accaunt_name = document.querySelector('.accaunt_name');
let user = JSON.parse(localStorage.getItem('user'));
console.log(user);

if (user && user.fullname.length > 1) {
    accaunt_name.textContent = user.fullname;
}


const btn = document.getElementById("furnitureBtn");
const menu = document.getElementById("furnitureMenu");
let btn_cart = document.querySelector('.btn_cart')



btn_cart.addEventListener("click", () => {
    window.location.href = './cart.html'
})

btn.addEventListener("click", () => {
    menu.classList.toggle("hidden");
});

document.addEventListener("click", (e) => {
    if (!btn.contains(e.target) && !menu.contains(e.target)) {
        menu.classList.add("hidden");
    }
});

let users = JSON.parse(localStorage.getItem("users")) || { cartItems: [] }

const cart_count = document.querySelector(".cart_count")

cart_count.textContent = user.cartItems.length



const carousel = document.getElementById("carousel");
const nextBtn = document.getElementById("nextBtn");
const prevBtn = document.getElementById("prevBtn");

let index = 0;
const cardWidth = 300;

nextBtn.addEventListener("click", () => {
    const maxIndex = carousel.children.length - 3;
    if (index < maxIndex) {
        index++;
        carousel.style.transform = `translateX(-${index * cardWidth}px)`;
    }
});

prevBtn.addEventListener("click", () => {
    if (index > 0) {
        index--;
        carousel.style.transform = `translateX(-${index * cardWidth}px)`;
    }
});


const serviceNumber = document.getElementById("service-number");

function updateServiceNumber(newNumber) {
    serviceNumber.innerHTML = `
    Bizning xizmat raqam:
    <span class="font-semibold text-indigo-600">${newNumber}</span>
  `;
}

updateServiceNumber("+998 90 123 45 67");

document.getElementById("goTel").addEventListener("click", () => {
    window.location.href = "tel.html";
});



