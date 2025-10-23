const products = [
  { id: 1, name: "Goldener Ring", price: 59.99, img: "img/ring1.jpg" },
  { id: 2, name: "Silberkette", price: 79.99, img: "img/necklace1.jpg" },
  { id: 3, name: "Perlenarmband", price: 49.99, img: "img/bracelet1.jpg" },
  { id: 4, name: "Roségold-Ring", price: 89.99, img: "img/ring2.jpg" }
];

const grid = document.getElementById("productGrid");
const cartCount = document.getElementById("cartCount");

function loadCartCount() {
  const cart = JSON.parse(localStorage.getItem("cart") || "[]");
  cartCount.textContent = cart.reduce((sum, i) => sum + i.qty, 0);
}

function addToCart(id) {
  let cart = JSON.parse(localStorage.getItem("cart") || "[]");
  const item = cart.find(i => i.id === id);
  if (item) item.qty++;
  else cart.push({ id, qty: 1 });
  localStorage.setItem("cart", JSON.stringify(cart));
  loadCartCount();
}

function renderProducts() {
  grid.innerHTML = products.map(p => `
    <div class="product">
      <img src="${p.img}" alt="${p.name}">
      <h3>${p.name}</h3>
      <p><strong>${p.price.toFixed(2)} €</strong></p>
      <button class="btn" onclick="addToCart(${p.id})">In den Warenkorb</button>
    </div>
  `).join("");
}

document.getElementById("year").textContent = new Date().getFullYear();

renderProducts();
loadCartCount();
