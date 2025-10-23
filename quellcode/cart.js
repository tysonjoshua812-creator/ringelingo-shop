const cartContainer = document.getElementById("cartItems");
const cartTotal = document.getElementById("cartTotal");
const checkoutBtn = document.getElementById("checkoutBtn");

const products = {
  1: { name: "Goldener Ring", price: 59.99 },
  2: { name: "Silberkette", price: 79.99 },
  3: { name: "Perlenarmband", price: 49.99 },
  4: { name: "Roségold-Ring", price: 89.99 }
};

function renderCart() {
  const cart = JSON.parse(localStorage.getItem("cart") || "[]");
  if (!cart.length) {
    cartContainer.innerHTML = "<p>Ihr Warenkorb ist leer.</p>";
    cartTotal.textContent = "";
    return;
  }

  let total = 0;
  cartContainer.innerHTML = cart.map(item => {
    const p = products[item.id];
    const subtotal = p.price * item.qty;
    total += subtotal;
    return `
      <div class="cart-item">
        <strong>${p.name}</strong> — ${item.qty} × ${p.price.toFixed(2)} € 
        = <strong>${subtotal.toFixed(2)} €</strong>
        <button onclick="removeItem(${item.id})" class="btn btn-small">Entfernen</button>
      </div>
    `;
  }).join("");

  cartTotal.innerHTML = `<h3>Gesamt: ${total.toFixed(2)} €</h3>`;
}

function removeItem(id) {
  let cart = JSON.parse(localStorage.getItem("cart") || "[]");
  cart = cart.filter(i => i.id !== id);
  localStorage.setItem("cart", JSON.stringify(cart));
  renderCart();
}

checkoutBtn.addEventListener("click", () => {
  alert("Dies ist eine Demo. In der echten Version würde jetzt die Bezahlung starten 💳");
  localStorage.removeItem("cart");
  renderCart();
});

document.getElementById("year").textContent = new Date().getFullYear();
renderCart();
