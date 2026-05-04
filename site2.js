const products = [
  { id: 1, name: "Casque Audio", price: 89.99, category: "tech", image: "https://images.unsplash.com/photo-1505740420928-5e560c06d30e?q=80&w=600" },
  { id: 2, name: "Montre Connectée", price: 129.99, category: "tech", image: "https://images.unsplash.com/photo-1523275335684-37898b6baf30?q=80&w=600" },
  { id: 3, name: "Sac Urban", price: 59.99, category: "mode", image: "https://images.unsplash.com/photo-1553062407-98eeb64c6a62?q=80&w=600" },
  { id: 4, name: "Sneakers", price: 99.99, category: "mode", image: "https://images.unsplash.com/photo-1542291026-7eec264c27ff?q=80&w=600" }
];

let cart = JSON.parse(localStorage.getItem("cart")) || [];

const productsContainer = document.getElementById("products");
const cartItems = document.getElementById("cart-items");
const cartTotal = document.getElementById("cart-total");
const cartCount = document.getElementById("cart-count");
const searchInput = document.getElementById("search");
const categoryFilter = document.getElementById("category");

function saveCart() {
  localStorage.setItem("cart", JSON.stringify(cart));
}

function displayProducts(list = products) {
  productsContainer.innerHTML = "";

  list.forEach(product => {
    const card = document.createElement("div");
    card.className = "product-card";

    card.innerHTML = `
      <img src="${product.image}" alt="${product.name}">
      <h3>${product.name}</h3>
      <p>${product.price.toFixed(2)} €</p>
      <button onclick="addToCart(${product.id})">Ajouter au panier</button>
    `;

    productsContainer.appendChild(card);
  });
}

function addToCart(id) {
  const product = products.find(p => p.id === id);
  const item = cart.find(p => p.id === id);

  if (item) {
    item.quantity++;
  } else {
    cart.push({ ...product, quantity: 1 });
  }

  saveCart();
  displayCart();
}

function displayCart() {
  cartItems.innerHTML = "";
  let total = 0;
  let count = 0;

  cart.forEach(item => {
    total += item.price * item.quantity;
    count += item.quantity;

    const div = document.createElement("div");
    div.className = "cart-item";

    div.innerHTML = `
      <span>${item.name}</span>
      <div>
        <button onclick="changeQuantity(${item.id}, -1)">-</button>
        <span>${item.quantity}</span>
        <button onclick="changeQuantity(${item.id}, 1)">+</button>
        <button onclick="removeFromCart(${item.id})">Supprimer</button>
      </div>
    `;

    cartItems.appendChild(div);
  });

  cartTotal.textContent = total.toFixed(2) + " €";
  cartCount.textContent = count;
}

function changeQuantity(id, amount) {
  const item = cart.find(p => p.id === id);
  if (!item) return;

  item.quantity += amount;

  if (item.quantity <= 0) {
    removeFromCart(id);
  } else {
    saveCart();
    displayCart();
  }
}

function removeFromCart(id) {
  cart = cart.filter(p => p.id !== id);
  saveCart();
  displayCart();
}

function filterProducts() {
  const search = searchInput.value.toLowerCase();
  const category = categoryFilter.value;

  const filtered = products.filter(product => {
    const matchSearch = product.name.toLowerCase().includes(search);
    const matchCategory = category === "all" || product.category === category;
    return matchSearch && matchCategory;
  });

  displayProducts(filtered);
}

function checkout() {
  if (cart.length === 0) {
    alert("Votre panier est vide.");
    return;
  }

  alert("Commande validée ! Paiement simulé.");
  cart = [];
  saveCart();
  displayCart();
}

searchInput.addEventListener("input", filterProducts);
categoryFilter.addEventListener("change", filterProducts);

displayProducts();
displayCart();