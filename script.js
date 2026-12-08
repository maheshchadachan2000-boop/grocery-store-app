// Easily customize currency & delivery rules here
const CURRENCY = "₹";
const FREE_DELIVERY_THRESHOLD = 499;
const DELIVERY_FEE = 40;
const STORAGE_KEY = "freshbasket_cart_v1";

/**
 * Generates crisp, offline-ready SVG product illustrations.
 * You can replace any product's `image` property with a local path like "images/apple.jpg".
 */
function makeProductImage(emoji, bgStart, bgEnd, label) {
  const svg = `
    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 320 240">
      <defs>
        <linearGradient id="g" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stop-color="${bgStart}"/>
          <stop offset="100%" stop-color="${bgEnd}"/>
        </linearGradient>
      </defs>
      <rect width="320" height="240" fill="url(#g)"/>
      <circle cx="160" cy="112" r="66" fill="rgba(255,255,255,0.68)"/>
      <text x="160" y="132" font-size="72" text-anchor="middle">${emoji}</text>
      <text x="160" y="210" font-family="sans-serif" font-size="15" font-weight="600" fill="rgba(15,23,42,0.55)" text-anchor="middle">${label}</text>
    </svg>
  `.trim();
  return `data:image/svg+xml;charset=UTF-8,${encodeURIComponent(svg)}`;
}

// Product Catalog
const PRODUCTS = [
  {
    id: 1,
    name: "Fresh Red Apples",
    category: "Fruits",
    unit: "1 kg (5–6 pcs)",
    price: 180,
    mrp: 220,
    image: makeProductImage("🍎", "#fee2e2", "#fecaca", "Crisp & Sweet"),
  },
  {
    id: 2,
    name: "Organic Bananas",
    category: "Fruits",
    unit: "1 dozen",
    price: 65,
    mrp: 80,
    image: makeProductImage("🍌", "#fef9c3", "#fef08a", "Naturally Ripened"),
  },
  {
    id: 3,
    name: "Sweet Strawberries",
    category: "Fruits",
    unit: "250 g pack",
    price: 120,
    mrp: 150,
    image: makeProductImage("🍓", "#ffe4e6", "#fecdd3", "Farm Picked"),
  },
  {
    id: 4,
    name: "Fresh Broccoli",
    category: "Vegetables",
    unit: "500 g",
    price: 75,
    mrp: 95,
    image: makeProductImage("🥦", "#dcfce7", "#bbf7d0", "Rich in Fiber"),
  },
  {
    id: 5,
    name: "Red Tomatoes",
    category: "Vegetables",
    unit: "1 kg",
    price: 48,
    mrp: 60,
    image: makeProductImage("🍅", "#ffedd5", "#fed7aa", "Vine Ripened"),
  },
  {
    id: 6,
    name: "Crunchy Carrots",
    category: "Vegetables",
    unit: "500 g",
    price: 42,
    mrp: 55,
    image: makeProductImage("🥕", "#ffedd5", "#fdba74", "Sweet & Fresh"),
  },
  {
    id: 7,
    name: "Farm Fresh Milk",
    category: "Dairy",
    unit: "1 Litre",
    price: 68,
    mrp: 72,
    image: makeProductImage("🥛", "#e0f2fe", "#bae6fd", "Full Cream"),
  },
  {
    id: 8,
    name: "Cheddar Cheese Block",
    category: "Dairy",
    unit: "200 g",
    price: 145,
    mrp: 175,
    image: makeProductImage("🧀", "#fef3c7", "#fde68a", "Rich & Creamy"),
  },
  {
    id: 9,
    name: "Cultured Salted Butter",
    category: "Dairy",
    unit: "100 g",
    price: 58,
    mrp: 62,
    image: makeProductImage("🧈", "#fef9c3", "#fde047", "100% Pure Dairy"),
  },
  {
    id: 10,
    name: "Whole Wheat Bread",
    category: "Bakery",
    unit: "400 g loaf",
    price: 52,
    mrp: 60,
    image: makeProductImage("🍞", "#fef3c7", "#fed7aa", "Baked Daily"),
  },
  {
    id: 11,
    name: "Butter Croissants",
    category: "Bakery",
    unit: "Pack of 2",
    price: 110,
    mrp: 130,
    image: makeProductImage("🥐", "#ffedd5", "#fde68a", "Flaky & Golden"),
  },
  {
    id: 12,
    name: "Classic Salted Chips",
    category: "Snacks",
    unit: "150 g party pack",
    price: 50,
    mrp: 60,
    image: makeProductImage("🥔", "#fef9c3", "#fed7aa", "Crispy Crunch"),
  },
  {
    id: 13,
    name: "Dark Chocolate Bar",
    category: "Snacks",
    unit: "100 g (70% Cocoa)",
    price: 135,
    mrp: 160,
    image: makeProductImage("🍫", "#f3e8ff", "#e9d5ff", "Smooth Cocoa"),
  },
  {
    id: 14,
    name: "Roasted Almonds",
    category: "Snacks",
    unit: "200 g pouch",
    price: 240,
    mrp: 290,
    image: makeProductImage("🥜", "#fef3c7", "#e7e5e4", "Lightly Salted"),
  },
  {
    id: 15,
    name: "100% Orange Juice",
    category: "Beverages",
    unit: "1 Litre",
    price: 125,
    mrp: 145,
    image: makeProductImage("🧃", "#ffedd5", "#fed7aa", "No Added Sugar"),
  },
  {
    id: 16,
    name: "Artisan Cold Brew Coffee",
    category: "Beverages",
    unit: "250 ml bottle",
    price: 95,
    mrp: 115,
    image: makeProductImage("☕", "#e7e5e4", "#d6d3d1", "Smooth Roast"),
  },
];

const CATEGORIES = [
  { name: "All", icon: "🛒" },
  { name: "Fruits", icon: "🍎" },
  { name: "Vegetables", icon: "🥦" },
  { name: "Dairy", icon: "🥛" },
  { name: "Bakery", icon: "🍞" },
  { name: "Snacks", icon: "🍿" },
  { name: "Beverages", icon: "🧃" },
];

// Application State
const state = {
  category: "All",
  search: "",
  sort: "featured",
  cart: loadCart(),
};

// DOM Elements
const els = {
  searchInput: document.getElementById("searchInput"),
  clearSearchBtn: document.getElementById("clearSearchBtn"),
  categoryFilters: document.getElementById("categoryFilters"),
  sortSelect: document.getElementById("sortSelect"),
  catalogHeading: document.getElementById("catalogHeading"),
  resultsCount: document.getElementById("resultsCount"),
  productGrid: document.getElementById("productGrid"),
  emptyState: document.getElementById("emptyState"),
  resetFiltersBtn: document.getElementById("resetFiltersBtn"),

  openCartBtn: document.getElementById("openCartBtn"),
  closeCartBtn: document.getElementById("closeCartBtn"),
  cartOverlay: document.getElementById("cartOverlay"),
  cartDrawer: document.getElementById("cartDrawer"),
  headerCartCount: document.getElementById("headerCartCount"),
  headerCartTotal: document.getElementById("headerCartTotal"),
  drawerItemCount: document.getElementById("drawerItemCount"),
  deliveryProgressText: document.getElementById("deliveryProgressText"),
  deliveryProgressBar: document.getElementById("deliveryProgressBar"),
  cartItemsContainer: document.getElementById("cartItemsContainer"),
  cartFooter: document.getElementById("cartFooter"),
  cartSubtotal: document.getElementById("cartSubtotal"),
  cartDelivery: document.getElementById("cartDelivery"),
  cartTotal: document.getElementById("cartTotal"),
  clearCartBtn: document.getElementById("clearCartBtn"),
  checkoutBtn: document.getElementById("checkoutBtn"),

  checkoutModal: document.getElementById("checkoutModal"),
  closeCheckoutBtn: document.getElementById("closeCheckoutBtn"),
  checkoutFormView: document.getElementById("checkoutFormView"),
  checkoutForm: document.getElementById("checkoutForm"),
  checkoutItemsList: document.getElementById("checkoutItemsList"),
  checkoutSubtotal: document.getElementById("checkoutSubtotal"),
  checkoutDelivery: document.getElementById("checkoutDelivery"),
  checkoutTotal: document.getElementById("checkoutTotal"),
  formError: document.getElementById("formError"),
  orderSuccessView: document.getElementById("orderSuccessView"),
  orderReceipt: document.getElementById("orderReceipt"),
  continueShoppingBtn: document.getElementById("continueShoppingBtn"),
  toastContainer: document.getElementById("toastContainer"),
};

// Helpers
function formatMoney(amount) {
  return `${CURRENCY}${amount.toLocaleString("en-IN")}`;
}

function escapeHTML(str) {
  return String(str).replace(/[&<>"']/g, (ch) => ({
    "&": "&amp;",
    "<": "&lt;",
    ">": "&gt;",
    '"': "&quot;",
    "'": "&#39;",
  }[ch]));
}

function loadCart() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return [];
    const parsed = JSON.parse(raw);
    if (!Array.isArray(parsed)) return [];
    // Keep only valid products
    return parsed.filter(
      (item) => PRODUCTS.some((p) => p.id === item.id) && Number(item.qty) > 0
    );
  } catch {
    return [];
  }
}

function saveCart() {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(state.cart));
  } catch {
    // Ignore storage quota or privacy mode errors
  }
}

function getCartTotals() {
  let itemCount = 0;
  let subtotal = 0;

  for (const item of state.cart) {
    const product = PRODUCTS.find((p) => p.id === item.id);
    if (product) {
      itemCount += item.qty;
      subtotal += product.price * item.qty;
    }
  }

  const delivery =
    subtotal === 0 ? 0 : subtotal >= FREE_DELIVERY_THRESHOLD ? 0 : DELIVERY_FEE;
  const total = subtotal + delivery;

  return { itemCount, subtotal, delivery, total };
}

function showToast(message) {
  const toast = document.createElement("div");
  toast.className = "toast";
  toast.textContent = message;
  els.toastContainer.appendChild(toast);
  setTimeout(() => toast.remove(), 2200);
}

// Cart Actions
function getQtyInCart(productId) {
  const item = state.cart.find((i) => i.id === productId);
  return item ? item.qty : 0;
}

function addToCart(productId) {
  const product = PRODUCTS.find((p) => p.id === productId);
  if (!product) return;

  const existing = state.cart.find((i) => i.id === productId);
  if (existing) {
    existing.qty += 1;
  } else {
    state.cart.push({ id: productId, qty: 1 });
  }

  saveCart();
  renderProducts();
  renderCart();
  showToast(`Added ${product.name} to cart`);
}

function updateQty(productId, delta) {
  const index = state.cart.findIndex((i) => i.id === productId);
  if (index === -1) return;

  state.cart[index].qty += delta;
  if (state.cart[index].qty <= 0) {
    state.cart.splice(index, 1);
  }

  saveCart();
  renderProducts();
  renderCart();
}

function removeFromCart(productId) {
  const product = PRODUCTS.find((p) => p.id === productId);
  state.cart = state.cart.filter((i) => i.id !== productId);
  saveCart();
  renderProducts();
  renderCart();
  if (product) showToast(`Removed ${product.name}`);
}

function clearCart() {
  state.cart = [];
  saveCart();
  renderProducts();
  renderCart();
}

// Rendering
function renderCategories() {
  els.categoryFilters.innerHTML = CATEGORIES.map(
    (cat) => `
      <button
        class="category-pill ${state.category === cat.name ? "active" : ""}"
        data-category="${cat.name}"
        role="tab"
        aria-selected="${state.category === cat.name}"
      >
        ${cat.icon} ${cat.name}
      </button>
    `
  ).join("");
}

function getFilteredProducts() {
  const q = state.search.trim().toLowerCase();

  let list = PRODUCTS.filter((p) => {
    const matchesCat = state.category === "All" || p.category === state.category;
    const matchesSearch =
      !q ||
      p.name.toLowerCase().includes(q) ||
      p.category.toLowerCase().includes(q) ||
      p.unit.toLowerCase().includes(q);
    return matchesCat && matchesSearch;
  });

  if (state.sort === "price-asc") {
    list = [...list].sort((a, b) => a.price - b.price);
  } else if (state.sort === "price-desc") {
    list = [...list].sort((a, b) => b.price - a.price);
  } else if (state.sort === "name-asc") {
    list = [...list].sort((a, b) => a.name.localeCompare(b.name));
  }

  return list;
}

function renderProducts() {
  const products = getFilteredProducts();

  els.catalogHeading.textContent =
    state.category === "All" ? "All Groceries" : `${state.category}`;
  els.resultsCount.textContent = `${products.length} product${products.length === 1 ? "" : "s"}`;

  if (products.length === 0) {
    els.productGrid.innerHTML = "";
    els.emptyState.classList.remove("hidden");
    return;
  }

  els.emptyState.classList.add("hidden");

  els.productGrid.innerHTML = products
    .map((product) => {
      const qty = getQtyInCart(product.id);
      const discount =
        product.mrp > product.price
          ? Math.round(((product.mrp - product.price) / product.mrp) * 100)
          : 0;

      return `
        <article class="product-card">
          <div class="product-img-wrap">
            <img src="${product.image}" alt="${escapeHTML(product.name)}" loading="lazy" />
            ${discount > 0 ? `<span class="discount-badge">${discount}% OFF</span>` : ""}
          </div>
          <span class="product-category">${escapeHTML(product.category)}</span>
          <h3 class="product-title">${escapeHTML(product.name)}</h3>
          <p class="product-unit">${escapeHTML(product.unit)}</p>

          <div class="product-footer">
            <div class="price-box">
              <span class="price-current">${formatMoney(product.price)}</span>
              ${
                product.mrp > product.price
                  ? `<span class="price-old">${formatMoney(product.mrp)}</span>`
                  : ""
              }
            </div>

            ${
              qty === 0
                ? `<button class="add-btn" data-add="${product.id}">+ Add</button>`
                : `
                  <div class="qty-stepper" aria-label="Quantity controls for ${escapeHTML(product.name)}">
                    <button data-dec="${product.id}" aria-label="Decrease quantity">−</button>
                    <span>${qty}</span>
                    <button data-inc="${product.id}" aria-label="Increase quantity">+</button>
                  </div>
                `
            }
          </div>
        </article>
      `;
    })
    .join("");
}

function renderCart() {
  const { itemCount, subtotal, delivery, total } = getCartTotals();

  // Header & Drawer Counts
  els.headerCartCount.textContent = `${itemCount} item${itemCount === 1 ? "" : "s"}`;
  els.headerCartTotal.textContent = formatMoney(total);
  els.drawerItemCount.textContent = itemCount;

  // Free delivery progress bar
  const remaining = Math.max(0, FREE_DELIVERY_THRESHOLD - subtotal);
  const progress = Math.min(100, (subtotal / FREE_DELIVERY_THRESHOLD) * 100);
  els.deliveryProgressBar.style.width = `${progress}%`;

  if (subtotal === 0) {
    els.deliveryProgressText.innerHTML = `Add items worth <strong>${formatMoney(
      FREE_DELIVERY_THRESHOLD
    )}</strong> for FREE delivery`;
  } else if (remaining > 0) {
    els.deliveryProgressText.innerHTML = `Add <strong>${formatMoney(
      remaining
    )}</strong> more for <strong>FREE delivery</strong>`;
  } else {
    els.deliveryProgressText.innerHTML = `🎉 Yay! You unlocked <strong>FREE delivery</strong>`;
  }

  // Empty cart view
  if (state.cart.length === 0) {
    els.cartItemsContainer.innerHTML = `
      <div class="cart-empty">
        <div class="cart-empty-icon">🧺</div>
        <h3>Your cart is empty</h3>
        <p>Add fresh fruits, veggies, or snacks to get started.</p>
      </div>
    `;
    els.cartFooter.classList.add("hidden");
    return;
  }

  els.cartFooter.classList.remove("hidden");

  els.cartItemsContainer.innerHTML = state.cart
    .map((item) => {
      const product = PRODUCTS.find((p) => p.id === item.id);
      if (!product) return "";
      const lineTotal = product.price * item.qty;

      return `
        <div class="cart-item">
          <img src="${product.image}" alt="${escapeHTML(product.name)}" />
          <div class="cart-item-info">
            <div class="cart-item-title">${escapeHTML(product.name)}</div>
            <div class="cart-item-meta">${escapeHTML(product.unit)} • ${formatMoney(
        product.price
      )} each</div>
          </div>
          <div class="cart-item-actions">
            <strong>${formatMoney(lineTotal)}</strong>
            <div class="qty-stepper">
              <button data-dec="${product.id}" aria-label="Decrease quantity">−</button>
              <span>${item.qty}</span>
              <button data-inc="${product.id}" aria-label="Increase quantity">+</button>
            </div>
            <button class="remove-item-btn" data-remove="${product.id}">Remove</button>
          </div>
        </div>
      `;
    })
    .join("");

  els.cartSubtotal.textContent = formatMoney(subtotal);
  els.cartDelivery.textContent = delivery === 0 ? "FREE" : formatMoney(delivery);
  els.cartTotal.textContent = formatMoney(total);
}

// Drawer & Modal Controls
function openCart() {
  els.cartOverlay.classList.remove("hidden");
  els.cartDrawer.classList.add("open");
  els.cartDrawer.setAttribute("aria-hidden", "false");
}

function closeCart() {
  els.cartOverlay.classList.add("hidden");
  els.cartDrawer.classList.remove("open");
  els.cartDrawer.setAttribute("aria-hidden", "true");
}

function openCheckout() {
  if (state.cart.length === 0) return;

  closeCart();
  els.checkoutFormView.classList.remove("hidden");
  els.orderSuccessView.classList.add("hidden");
  els.formError.classList.add("hidden");

  const { subtotal, delivery, total } = getCartTotals();
  els.checkoutItemsList.innerHTML = state.cart
    .map((item) => {
      const product = PRODUCTS.find((p) => p.id === item.id);
      if (!product) return "";
      return `
        <div class="checkout-item-row">
          <span>${escapeHTML(product.name)} × ${item.qty}</span>
          <strong>${formatMoney(product.price * item.qty)}</strong>
        </div>
      `;
    })
    .join("");

  els.checkoutSubtotal.textContent = formatMoney(subtotal);
  els.checkoutDelivery.textContent = delivery === 0 ? "FREE" : formatMoney(delivery);
  els.checkoutTotal.textContent = formatMoney(total);

  els.checkoutModal.classList.remove("hidden");
}

function closeCheckout() {
  els.checkoutModal.classList.add("hidden");
}

// Event Listeners
els.searchInput.addEventListener("input", (e) => {
  state.search = e.target.value;
  els.clearSearchBtn.classList.toggle("hidden", !state.search);
  renderProducts();
});

els.clearSearchBtn.addEventListener("click", () => {
  state.search = "";
  els.searchInput.value = "";
  els.clearSearchBtn.classList.add("hidden");
  renderProducts();
  els.searchInput.focus();
});

els.categoryFilters.addEventListener("click", (e) => {
  const btn = e.target.closest("[data-category]");
  if (!btn) return;
  state.category = btn.dataset.category;
  renderCategories();
  renderProducts();
});

els.sortSelect.addEventListener("change", (e) => {
  state.sort = e.target.value;
  renderProducts();
});

els.resetFiltersBtn.addEventListener("click", () => {
  state.category = "All";
  state.search = "";
  state.sort = "featured";
  els.searchInput.value = "";
  els.sortSelect.value = "featured";
  els.clearSearchBtn.classList.add("hidden");
  renderCategories();
  renderProducts();
});

// Event delegation for Product Grid & Cart Drawer
document.addEventListener("click", (e) => {
  const addBtn = e.target.closest("[data-add]");
  if (addBtn) {
    addToCart(Number(addBtn.dataset.add));
    return;
  }

  const incBtn = e.target.closest("[data-inc]");
  if (incBtn) {
    updateQty(Number(incBtn.dataset.inc), 1);
    return;
  }

  const decBtn = e.target.closest("[data-dec]");
  if (decBtn) {
    updateQty(Number(decBtn.dataset.dec), -1);
    return;
  }

  const removeBtn = e.target.closest("[data-remove]");
  if (removeBtn) {
    removeFromCart(Number(removeBtn.dataset.remove));
  }
});

els.openCartBtn.addEventListener("click", openCart);
els.closeCartBtn.addEventListener("click", closeCart);
els.cartOverlay.addEventListener("click", closeCart);

els.clearCartBtn.addEventListener("click", () => {
  clearCart();
  showToast("Cart cleared");
});

els.checkoutBtn.addEventListener("click", openCheckout);
els.closeCheckoutBtn.addEventListener("click", closeCheckout);

els.checkoutModal.addEventListener("click", (e) => {
  if (e.target === els.checkoutModal) closeCheckout();
});

document.addEventListener("keydown", (e) => {
  if (e.key === "Escape") {
    closeCart();
    closeCheckout();
  }
});

// Checkout Form Submission (Demo)
els.checkoutForm.addEventListener("submit", (e) => {
  e.preventDefault();

  const name = document.getElementById("custName").value.trim();
  const phone = document.getElementById("custPhone").value.trim();
  const email = document.getElementById("custEmail").value.trim();
  const address = document.getElementById("custAddress").value.trim();
  const city = document.getElementById("custCity").value.trim();
  const pin = document.getElementById("custPin").value.trim();
  const payment =
    document.querySelector('input[name="paymentMethod"]:checked')?.value ||
    "Cash on Delivery";

  if (!name || !phone || !email || !address || !city || !pin) {
    els.formError.textContent = "Please fill in all required customer details.";
    els.formError.classList.remove("hidden");
    return;
  }

  if (!/^\S+@\S+\.\S+$/.test(email)) {
    els.formError.textContent = "Please enter a valid email address.";
    els.formError.classList.remove("hidden");
    return;
  }

  if (phone.replace(/\D/g, "").length < 8) {
    els.formError.textContent = "Please enter a valid phone number.";
    els.formError.classList.remove("hidden");
    return;
  }

  els.formError.classList.add("hidden");

  const { itemCount, total } = getCartTotals();
  const orderId = `FB-${Math.floor(100000 + Math.random() * 900000)}`;

  els.orderReceipt.innerHTML = `
    <div><strong>Order ID:</strong> ${orderId}</div>
    <div><strong>Customer:</strong> ${escapeHTML(name)} (${escapeHTML(phone)})</div>
    <div><strong>Deliver To:</strong> ${escapeHTML(address)}, ${escapeHTML(city)} - ${escapeHTML(pin)}</div>
    <div><strong>Payment Method:</strong> ${escapeHTML(payment)}</div>
    <div><strong>Items Ordered:</strong> ${itemCount}</div>
    <div><strong>Total Paid (Demo):</strong> ${formatMoney(total)}</div>
    <div><strong>Estimated Delivery:</strong> 25–35 mins</div>
  `;

  clearCart();
  els.checkoutForm.reset();
  els.checkoutFormView.classList.add("hidden");
  els.orderSuccessView.classList.remove("hidden");
});

els.continueShoppingBtn.addEventListener("click", closeCheckout);

// Initial Render
renderCategories();
renderProducts();
renderCart();