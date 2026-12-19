// PRODUCT LIST
// Kisi product ka naam, category, price, rating, ya image badalne ke liye
// us product ke neeche wali line edit karein.
// Price Indian rupees mein hai. Image mein Unsplash photo ID daalein.

const products = [
  // # PRICE aur IMAGE yahan badlein: Linen Sunday Shirt
  { id: 1, name: "Linen Sunday Shirt", category: "Women", price: 3499, rating: 4.8, image: "photo-1598554747436-c9293d6a588f" },

  // # PRICE aur IMAGE yahan badlein: Everyday Denim
  { id: 2, name: "Everyday Denim", category: "Women", price: 4799, rating: 4.6, image: "photo-1541099649105-f69ad21f3246" },

  // # PRICE aur IMAGE yahan badlein: Relaxed Cotton Tee
  { id: 3, name: "Relaxed Cotton Tee", category: "Men", price: 1299, rating: 4.7, image: "photo-1521572163474-6864f9cf17ab" },

  // # PRICE aur IMAGE yahan badlein: Weekend Jacket
  { id: 4, name: "Weekend Jacket", category: "Men", price: 6299, rating: 4.9, image: "photo-1591047139829-d91aecb6caea" },

  // # PRICE aur IMAGE yahan badlein: Little Explorer Set
  { id: 5, name: "Little Explorer Set", category: "Kids", price: 2799, rating: 4.8, image: "photo-1519238263530-99bdd11df2ea" },

  // # PRICE aur IMAGE yahan badlein: Mini Colorful Hoodie
  { id: 6, name: "Mini Colorful Hoodie", category: "Kids", price: 2399, rating: 4.5, image: "photo-1519238263530-99bdd11df2ea" },

  // # PRICE aur IMAGE yahan badlein: Soft Knit Cardigan
  { id: 7, name: "Soft Knit Cardigan", category: "Women", price: 5299, rating: 4.7, image: "photo-1576566588028-4147f3842f27" },

  // # PRICE aur IMAGE yahan badlein: Classic Crew Sweater
  { id: 8, name: "Classic Crew Sweater", category: "Men", price: 4299, rating: 4.6, image: "photo-1618354691373-d851c5c3a990" }
];

let activeCategory = "All";
let cart = [];

const grid = document.querySelector("#product-grid");
const search = document.querySelector("#search");
const dialog = document.querySelector("#checkout-dialog");

// Rupees ko Indian format mein dikhata hai, jaise ₹3,499
function money(amount) {
  return new Intl.NumberFormat("en-IN", {
    style: "currency",
    currency: "INR",
    maximumFractionDigits: 0
  }).format(amount);
}

function renderProducts() {
  const term = search.value.trim().toLowerCase();

  const visible = products.filter(product =>
    (activeCategory === "All" || product.category === activeCategory) &&
    product.name.toLowerCase().includes(term)
  );

  grid.innerHTML = visible.length
    ? visible.map(product => `
      <article class="product-card">
        <img
          class="product-image"
          src="https://images.unsplash.com/${product.image}?auto=format&fit=crop&w=700&q=80"
          alt="${product.name}"
          loading="lazy"
        >
        <div class="product-info">
          <h3>${product.name}</h3>
          <div class="product-meta">
            <span>${product.category} · ${money(product.price)}</span>
            <span class="stars" aria-label="Rated ${product.rating} out of 5">
              ★ ${product.rating}
            </span>
          </div>
          <button class="add-button" data-add="${product.id}">Add to bag</button>
        </div>
      </article>
    `).join("")
    : "<p>No products match your search.</p>";
}

function updateCart() {
  document.querySelector("#cart-count").textContent = cart.length;

  const total = cart.reduce((sum, product) => sum + product.price, 0);

  document.querySelector("#order-summary").innerHTML = `
    ${cart.map(product => `
      <div class="summary-row">
        <span>${product.name}</span>
        <span>${money(product.price)}</span>
      </div>
    `).join("")}
    <div class="summary-row">
      <strong>Total</strong>
      <strong>${money(total)}</strong>
    </div>
  `;
}

document.querySelectorAll(".category").forEach(button => {
  button.addEventListener("click", () => {
    activeCategory = button.dataset.category;

    document.querySelectorAll(".category").forEach(item => {
      item.classList.toggle("active", item === button);
    });

    document.querySelector("#collection-title").textContent =
      activeCategory === "All"
        ? "Shop all"
        : `Shop ${activeCategory.toLowerCase()}`;

    renderProducts();
  });
});

search.addEventListener("input", renderProducts);

grid.addEventListener("click", event => {
  const button = event.target.closest("[data-add]");
  if (!button) return;

  const product = products.find(item => item.id === Number(button.dataset.add));
  cart.push(product);
  updateCart();
  showToast(`${product.name} added to your bag`);
});

document.querySelector("#cart-button").addEventListener("click", () => {
  if (!cart.length) {
    showToast("Your bag is empty");
    return;
  }

  dialog.showModal();
});

document.querySelector("#close-dialog").addEventListener("click", () => {
  dialog.close();
});

document.querySelector("#checkout-form").addEventListener("submit", event => {
  event.preventDefault();
  dialog.close();
  cart = [];
  updateCart();
  event.target.reset();
  showToast("Demo order placed. Thank you!");
});

let toastTimer;

function showToast(message) {
  const toast = document.querySelector("#toast");
  toast.textContent = message;
  toast.classList.add("show");

  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => toast.classList.remove("show"), 2400);
}

renderProducts();
updateCart();