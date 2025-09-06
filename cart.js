let wrapper = document.querySelector('.wrapper')
let user = JSON.parse(localStorage.getItem('user')) || { cartItems: [] }
let backBtn = document.querySelector('.btn_back')
let totalPriceEl = document.querySelector('.total_price')

// Cartdagi mahsulotlarni chiqarish
const IterationProducts = () => {
  wrapper.innerHTML = '' // eski elementlarni tozalash

  if (user.cartItems.length === 0) {
    wrapper.innerHTML = `
      <div class="text-center text-gray-500 text-lg">
        Savatchangiz bo‘sh 😔
      </div>`
    totalPriceEl.textContent = 0
    return
  }

  let total = 0

  user.cartItems.forEach((p, i) => {
    total += p.cost || 0

    let card = document.createElement('div')
    card.className = "w-[300px] bg-white rounded-2xl shadow-md overflow-hidden"

    card.innerHTML = `
      <img src="${p.img}" alt="${p.title}" 
     class="w-[100%] h-[150px] object-contain bg-gray-100" />
      <div class="p-4 w-[200px]">
        <p class="text-gray-400 text-sm">${p.category || ''}</p>
        <h3 class="font-semibold text-lg">${p.title}</h3>
        <div class="flex items-center text-yellow-400 my-2">★★★★★</div>
        <div class="flex justify-between items-center">
          <p class="text-xl font-bold text-gray-700">$${p.cost}</p>
          <button data-index="${i}" class="removeBtn w-10 h-10 flex items-center justify-center bg-red-600 hover:bg-red-700 text-white rounded-full">❌</button>
        </div>
      </div>
    `
    wrapper.appendChild(card)
  })

  totalPriceEl.textContent = total.toLocaleString()

  document.querySelectorAll('.removeBtn').forEach(btn => {
    btn.addEventListener('click', () => {
      let idx = btn.getAttribute('data-index')
      removeFromCart(idx)
    })
  })
}

function removeFromCart(index) {
  user.cartItems.splice(index, 1)
  localStorage.setItem('user', JSON.stringify(user))
  IterationProducts()
}

backBtn.addEventListener('click', () => {
  window.location.href = 'index.html'
})

IterationProducts()

let cartLengthEl = document.querySelector('.cart_length')

cartLengthEl.textContent = `(${user.cartItems.length})`

