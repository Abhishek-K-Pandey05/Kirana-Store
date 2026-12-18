const PRODUCTS = [
  { id: "atta-5kg", name: "Aashirvaad Shudh Chakki Atta", weight: "5 kg", category: "staples", price: 245, mrp: 280, emoji: "🌾" },
  { id: "rice-basmati", name: "India Gate Basmati Rice", weight: "1 kg", category: "staples", price: 135, mrp: 160, emoji: "🍚" },
  { id: "toor-dal", name: "Unpolished Toor (Arhar) Dal", weight: "1 kg", category: "staples", price: 158, mrp: 185, emoji: "🫘" },
  { id: "moong-dal", name: "Yellow Moong Dal", weight: "1 kg", category: "staples", price: 132, mrp: 150, emoji: "🥣" },
  { id: "tata-salt", name: "Tata Salt Iodised", weight: "1 kg", category: "staples", price: 26, mrp: 28, emoji: "🧂" },
  { id: "sugar-1kg", name: "Sulphur-Free White Sugar", weight: "1 kg", category: "staples", price: 48, mrp: 54, emoji: "🍬" },
  { id: "chana-dal", name: "Unpolished Chana Dal", weight: "1 kg", category: "staples", price: 94, mrp: 110, emoji: "🫘" },
  { id: "masoor-dal", name: "Red Masoor Dal", weight: "1 kg", category: "staples", price: 112, mrp: 130, emoji: "🥣" },
  { id: "rajma-chitra", name: "Kashmiri Rajma Chitra", weight: "500 g", category: "staples", price: 88, mrp: 105, emoji: "🫘" },
  { id: "kabuli-chana", name: "Kabuli Chana (Chickpeas)", weight: "500 g", category: "staples", price: 86, mrp: 100, emoji: "🌾" },
  { id: "besan-1kg", name: "Fortune Chakki Fresh Besan", weight: "1 kg", category: "staples", price: 118, mrp: 135, emoji: "🟡" },
  { id: "suji-500g", name: "Fine Suji / Rava", weight: "500 g", category: "staples", price: 36, mrp: 42, emoji: "🥣" },
  { id: "jaggery-500g", name: "Kolhapuri Organic Gud (Jaggery)", weight: "500 g", category: "staples", price: 52, mrp: 62, emoji: "🍯" },

  { id: "garam-masala", name: "Everest Garam Masala", weight: "100 g", category: "spices", price: 82, mrp: 95, emoji: "🌶️" },
  { id: "haldi-200g", name: "MDH Haldi (Turmeric) Powder", weight: "200 g", category: "spices", price: 62, mrp: 72, emoji: "🟡" },
  { id: "jeera-200g", name: "Whole Cumin (Jeera)", weight: "200 g", category: "spices", price: 118, mrp: 140, emoji: "🌿" },
  { id: "lal-mirch", name: "MDH Deggi Mirch Powder", weight: "100 g", category: "spices", price: 88, mrp: 98, emoji: "🌶️" },
  { id: "dhaniya-200g", name: "Everest Dhaniya (Coriander) Powder", weight: "200 g", category: "spices", price: 66, mrp: 76, emoji: "🌿" },
  { id: "rai-200g", name: "Black Mustard Seeds (Rai)", weight: "200 g", category: "spices", price: 42, mrp: 50, emoji: "⚫" },
  { id: "elaichi-50g", name: "Green Cardamom (Chhoti Elaichi)", weight: "50 g", category: "spices", price: 145, mrp: 175, emoji: "🫛" },
  { id: "hing-50g", name: "Everest Compounded Hing", weight: "50 g", category: "spices", price: 92, mrp: 105, emoji: "🧄" },

  { id: "sunflower-oil", name: "Fortune Sunlite Sunflower Oil", weight: "1 L", category: "oils", price: 138, mrp: 160, emoji: "🌻" },
  { id: "mustard-oil", name: "Dhara Kachi Ghani Mustard Oil", weight: "1 L", category: "oils", price: 165, mrp: 190, emoji: "🫒" },
  { id: "amul-ghee", name: "Amul Pure Cow Ghee", weight: "500 ml", category: "oils", price: 315, mrp: 345, emoji: "🧈" },
  { id: "groundnut-oil", name: "Fortune Filtered Groundnut Oil", weight: "1 L", category: "oils", price: 188, mrp: 215, emoji: "🥜" },
  { id: "soya-oil", name: "Saffola Active Blended Oil", weight: "1 L", category: "oils", price: 152, mrp: 178, emoji: "🫗" },

  { id: "amul-milk", name: "Amul Taaza Toned Milk", weight: "1 L", category: "dairy", price: 54, mrp: 56, emoji: "🥛" },
  { id: "amul-butter", name: "Amul Pasteurised Butter", weight: "100 g", category: "dairy", price: 56, mrp: 58, emoji: "🧈" },
  { id: "poha-500g", name: "Thick Indori Poha", weight: "500 g", category: "dairy", price: 38, mrp: 45, emoji: "🥣" },
  { id: "dabur-honey", name: "Dabur Pure Honey", weight: "500 g", category: "dairy", price: 195, mrp: 235, emoji: "🍯" },
  { id: "amul-paneer", name: "Amul Fresh Malai Paneer", weight: "200 g", category: "dairy", price: 88, mrp: 95, emoji: "🧀" },
  { id: "curd-400g", name: "Mother Dairy Classic Dahi", weight: "400 g", category: "dairy", price: 35, mrp: 38, emoji: "🥛" },
  { id: "quaker-oats", name: "Quaker Rolled Oats", weight: "1 kg", category: "dairy", price: 185, mrp: 215, emoji: "🥣" },
  { id: "kissan-jam", name: "Kissan Mixed Fruit Jam", weight: "500 g", category: "dairy", price: 155, mrp: 180, emoji: "🍓" },

  { id: "tata-tea", name: "Tata Tea Gold", weight: "500 g", category: "snacks", price: 248, mrp: 285, emoji: "🍵" },
  { id: "parle-g", name: "Parle-G Original Biscuits", weight: "800 g", category: "snacks", price: 80, mrp: 90, emoji: "🍪" },
  { id: "maggi-pack", name: "Maggi 2-Minute Noodles (Pack of 4)", weight: "280 g", category: "snacks", price: 56, mrp: 60, emoji: "🍜" },
  { id: "aloo-bhujia", name: "Haldiram's Aloo Bhujia", weight: "400 g", category: "snacks", price: 88, mrp: 100, emoji: "🥨" },
  { id: "nescafe-100g", name: "Nescafé Classic Instant Coffee", weight: "100 g", category: "snacks", price: 310, mrp: 350, emoji: "☕" },
  { id: "britannia-rusk", name: "Britannia Toastea Premium Rusk", weight: "400 g", category: "snacks", price: 62, mrp: 70, emoji: "🍞" },
  { id: "bournvita-500g", name: "Cadbury Bournvita", weight: "500 g", category: "snacks", price: 235, mrp: 265, emoji: "🥤" },

  { id: "surf-excel", name: "Surf Excel Easy Wash Detergent", weight: "1 kg", category: "household", price: 132, mrp: 155, emoji: "🫧" },
  { id: "vim-gel", name: "Vim Lemon Dishwash Gel", weight: "750 ml", category: "household", price: 145, mrp: 175, emoji: "🍋" },
  { id: "colgate-300g", name: "Colgate MaxFresh Toothpaste", weight: "300 g", category: "household", price: 168, mrp: 198, emoji: "🪥" },
  { id: "harpic-500ml", name: "Harpic Power Plus Toilet Cleaner", weight: "500 ml", category: "household", price: 98, mrp: 112, emoji: "🧴" },
  { id: "dettol-250ml", name: "Dettol Antiseptic Liquid", weight: "250 ml", category: "household", price: 138, mrp: 155, emoji: "🩹" },
  { id: "lifebuoy-pack", name: "Lifebuoy Total Soap (Pack of 4)", weight: "500 g", category: "household", price: 128, mrp: 148, emoji: "🧼" }
];

const FREE_DELIVERY_THRESHOLD = 499;
const DELIVERY_FEE = 25;
const STORAGE_KEY = "apna_kirana_cart_v1";

const state = {
  category: "all",
  search: "",
  sort: "featured",
  cart: loadCart()
};

const els = {
  productGrid: document.getElementById("productGrid"),
  emptyState: document.getElementById("emptyState"),
  catalogStatus: document.getElementById("catalogStatus"),
  categoryPills: document.getElementById("categoryPills"),
  searchInput: document.getElementById("searchInput"),
  clearSearchBtn: document.getElementById("clearSearchBtn"),
  sortSelect: document.getElementById("sortSelect"),
  resetFiltersBtn: document.getElementById("resetFiltersBtn"),
  addComboBtn: document.getElementById("addComboBtn"),

  openCartBtn: document.getElementById("openCartBtn"),
  closeCartBtn: document.getElementById("closeCartBtn"),
  cartDrawer: document.getElementById("cartDrawer"),
  cartBackdrop: document.getElementById("cartBackdrop"),
  cartCountBadge: document.getElementById("cartCountBadge"),
  cartItemsContainer: document.getElementById("cartItemsContainer"),
  cartFooter: document.getElementById("cartFooter"),
  deliveryProgressText: document.getElementById("deliveryProgressText"),
  deliveryProgressFill: document.getElementById("deliveryProgressFill"),
  billSubtotal: document.getElementById("billSubtotal"),
  billDelivery: document.getElementById("billDelivery"),
  billSavings: document.getElementById("billSavings"),
  billTotal: document.getElementById("billTotal"),

  checkoutForm: document.getElementById("checkoutForm"),
  whatsappOrderBtn: document.getElementById("whatsappOrderBtn"),
  rationForm: document.getElementById("rationForm"),
  rationFeedback: document.getElementById("rationFeedback"),
  orderModal: document.getElementById("orderModal"),
  orderModalDesc: document.getElementById("orderModalDesc"),
  closeModalBtn: document.getElementById("closeModalBtn"),
  toast: document.getElementById("toast"),
  yearSpan: document.getElementById("yearSpan")
};

function loadCart() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    return raw ? JSON.parse(raw) : {};
  } catch {
    return {};
  }
}

function saveCart() {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(state.cart));
  } catch {
    // Ignore storage quota errors
  }
}

function formatINR(amount) {
  return `₹${amount.toLocaleString("en-IN")}`;
}

function showToast(message) {
  els.toast.textContent = message;
  els.toast.hidden = false;
  clearTimeout(showToast._timer);
  showToast._timer = setTimeout(() => {
    els.toast.hidden = true;
  }, 2400);
}

function getFilteredProducts() {
  const query = state.search.trim().toLowerCase();
  let list = PRODUCTS.filter((item) => {
    const matchesCategory = state.category === "all" || item.category === state.category;
    const matchesQuery =
      !query ||
      item.name.toLowerCase().includes(query) ||
      item.category.toLowerCase().includes(query) ||
      item.weight.toLowerCase().includes(query);
    return matchesCategory && matchesQuery;
  });

  if (state.sort === "price-asc") {
    list = [...list].sort((a, b) => a.price - b.price);
  } else if (state.sort === "price-desc") {
    list = [...list].sort((a, b) => b.price - a.price);
  } else if (state.sort === "discount") {
    list = [...list].sort((a, b) => (b.mrp - b.price) - (a.mrp - a.price));
  }
  return list;
}

function renderCatalog() {
  const items = getFilteredProducts();
  els.catalogStatus.textContent = `Showing ${items.length} of ${PRODUCTS.length} essentials`;

  if (items.length === 0) {
    els.productGrid.innerHTML = "";
    els.emptyState.hidden = false;
    return;
  }

  els.emptyState.hidden = true;
  els.productGrid.innerHTML = items
    .map((item) => {
      const qty = state.cart[item.id] || 0;
      const savingsPct = Math.round(((item.mrp - item.price) / item.mrp) * 100);
      const actionHtml =
        qty > 0
          ? `<div class="qty-stepper" data-id="${item.id}">
               <button type="button" data-action="dec" aria-label="Decrease ${item.name}">−</button>
               <span>${qty}</span>
               <button type="button" data-action="inc" aria-label="Increase ${item.name}">+</button>
             </div>`
          : `<button type="button" class="add-btn" data-id="${item.id}" data-action="add">+ Add</button>`;

      return `
        <article class="product-card">
          <div>
            <div class="product-top">
              <div class="product-emoji" aria-hidden="true">${item.emoji}</div>
              ${savingsPct > 0 ? `<span class="discount-badge">${savingsPct}% OFF</span>` : ""}
            </div>
            <h3 class="product-title">${item.name}</h3>
            <div class="product-weight">${item.weight}</div>
          </div>
          <div class="product-bottom">
            <div class="price-block">
              <span class="price-now">${formatINR(item.price)}</span>
              ${item.mrp > item.price ? `<span class="price-mrp">${formatINR(item.mrp)}</span>` : ""}
            </div>
            ${actionHtml}
          </div>
        </article>
      `;
    })
    .join("");
}

function getCartSummary() {
  let count = 0;
  let subtotal = 0;
  let mrpTotal = 0;
  const entries = [];

  for (const [id, qty] of Object.entries(state.cart)) {
    if (qty <= 0) continue;
    const product = PRODUCTS.find((p) => p.id === id);
    if (!product) continue;
    count += qty;
    subtotal += product.price * qty;
    mrpTotal += product.mrp * qty;
    entries.push({ product, qty });
  }

  const delivery = subtotal === 0 || subtotal >= FREE_DELIVERY_THRESHOLD ? 0 : DELIVERY_FEE;
  const savings = mrpTotal - subtotal;
  const total = subtotal + delivery;

  return { count, subtotal, delivery, savings, total, entries };
}

function renderCart() {
  const { count, subtotal, delivery, savings, total, entries } = getCartSummary();
  els.cartCountBadge.textContent = count;

  const progressPct = Math.min(100, Math.round((subtotal / FREE_DELIVERY_THRESHOLD) * 100));
  els.deliveryProgressFill.style.width = `${progressPct}%`;
  if (subtotal >= FREE_DELIVERY_THRESHOLD) {
    els.deliveryProgressText.textContent = "Yay! You unlocked FREE home delivery";
  } else {
    const remaining = FREE_DELIVERY_THRESHOLD - subtotal;
    els.deliveryProgressText.textContent = `Add items worth ${formatINR(remaining)} more for FREE delivery`;
  }

  if (entries.length === 0) {
    els.cartItemsContainer.innerHTML = `
      <div class="cart-empty">
        <p>Your basket is empty.</p>
        <p>Add atta, dal, milk, or spices to get started.</p>
      </div>
    `;
    els.cartFooter.hidden = true;
    return;
  }

  els.cartFooter.hidden = false;
  els.cartItemsContainer.innerHTML = entries
    .map(
      ({ product, qty }) => `
        <div class="cart-item">
          <div class="cart-item-info">
            <strong>${product.emoji} ${product.name}</strong>
            <span>${product.weight} · ${formatINR(product.price)} each</span>
          </div>
          <div class="qty-stepper" data-id="${product.id}">
            <button type="button" data-action="dec" aria-label="Decrease ${product.name}">−</button>
            <span>${qty}</span>
            <button type="button" data-action="inc" aria-label="Increase ${product.name}">+</button>
          </div>
          <div class="cart-item-price">${formatINR(product.price * qty)}</div>
        </div>
      `
    )
    .join("");

  els.billSubtotal.textContent = formatINR(subtotal);
  els.billDelivery.textContent = delivery === 0 ? "FREE" : formatINR(delivery);
  els.billSavings.textContent = `-${formatINR(savings)}`;
  els.billTotal.textContent = formatINR(total);
}

function updateQuantity(productId, delta) {
  const next = (state.cart[productId] || 0) + delta;
  if (next <= 0) {
    delete state.cart[productId];
  } else {
    state.cart[productId] = next;
  }
  saveCart();
  renderCatalog();
  renderCart();
}

function openCart() {
  els.cartBackdrop.hidden = false;
  els.cartDrawer.classList.add("open");
  els.cartDrawer.setAttribute("aria-hidden", "false");
}

function closeCart() {
  els.cartDrawer.classList.remove("open");
  els.cartDrawer.setAttribute("aria-hidden", "true");
  els.cartBackdrop.hidden = true;
}

function bindEvents() {
  els.categoryPills.addEventListener("click", (e) => {
    const btn = e.target.closest("button[data-category]");
    if (!btn) return;
    state.category = btn.dataset.category;
    els.categoryPills.querySelectorAll(".pill").forEach((pill) => {
      const isSelected = pill === btn;
      pill.classList.toggle("active", isSelected);
      pill.setAttribute("aria-selected", String(isSelected));
    });
    renderCatalog();
  });

  els.searchInput.addEventListener("input", () => {
    state.search = els.searchInput.value;
    els.clearSearchBtn.hidden = state.search.length === 0;
    renderCatalog();
  });

  els.clearSearchBtn.addEventListener("click", () => {
    state.search = "";
    els.searchInput.value = "";
    els.clearSearchBtn.hidden = true;
    renderCatalog();
  });

  els.sortSelect.addEventListener("change", () => {
    state.sort = els.sortSelect.value;
    renderCatalog();
  });

  els.resetFiltersBtn.addEventListener("click", () => {
    state.category = "all";
    state.search = "";
    state.sort = "featured";
    els.searchInput.value = "";
    els.clearSearchBtn.hidden = true;
    els.sortSelect.value = "featured";
    els.categoryPills.querySelectorAll(".pill").forEach((pill) => {
      const isAll = pill.dataset.category === "all";
      pill.classList.toggle("active", isAll);
      pill.setAttribute("aria-selected", String(isAll));
    });
    renderCatalog();
  });

  els.productGrid.addEventListener("click", (e) => {
    const btn = e.target.closest("button[data-action]");
    if (!btn) return;
    const holder = btn.closest("[data-id]");
    const id = holder ? holder.dataset.id : btn.dataset.id;
    const action = btn.dataset.action;
    if (action === "add" || action === "inc") {
      updateQuantity(id, 1);
      if (action === "add") {
        const item = PRODUCTS.find((p) => p.id === id);
        if (item) showToast(`Added ${item.name} to basket`);
      }
    } else if (action === "dec") {
      updateQuantity(id, -1);
    }
  });

  els.cartItemsContainer.addEventListener("click", (e) => {
    const btn = e.target.closest("button[data-action]");
    if (!btn) return;
    const holder = btn.closest("[data-id]");
    if (!holder) return;
    updateQuantity(holder.dataset.id, btn.dataset.action === "inc" ? 1 : -1);
  });

  els.addComboBtn.addEventListener("click", () => {
    const comboIds = ["atta-5kg", "rice-basmati", "toor-dal", "sunflower-oil", "tata-salt"];
    comboIds.forEach((id) => {
      state.cart[id] = (state.cart[id] || 0) + 1;
    });
    saveCart();
    renderCatalog();
    renderCart();
    openCart();
    showToast("Monthly Staples Combo added to basket!");
  });

  els.openCartBtn.addEventListener("click", openCart);
  els.closeCartBtn.addEventListener("click", closeCart);
  els.cartBackdrop.addEventListener("click", closeCart);

  els.checkoutForm.addEventListener("submit", (e) => {
    e.preventDefault();
    const name = document.getElementById("custName").value.trim();
    const phone = document.getElementById("custPhone").value.trim();
    const payment = document.getElementById("custPayment").value;
    const { total, count } = getCartSummary();

    if (count === 0) return;

    const orderId = `AK-${Math.floor(10000 + Math.random() * 90000)}`;
    els.orderModalDesc.textContent = `Thank you, ${name}! Order ${orderId} (${count} items, ${formatINR(total)} via ${payment}) is received. We will call ${phone} and deliver within 30 minutes.`;

    state.cart = {};
    saveCart();
    renderCatalog();
    renderCart();
    els.checkoutForm.reset();
    closeCart();
    els.orderModal.hidden = false;
  });

  els.whatsappOrderBtn.addEventListener("click", () => {
    const { entries, total } = getCartSummary();
    if (entries.length === 0) return;
    const name = document.getElementById("custName").value.trim() || "Customer";
    const address = document.getElementById("custAddress").value.trim() || "Local Delivery";
    const lines = entries.map(({ product, qty }) => `• ${product.name} (${product.weight}) x ${qty} = ${formatINR(product.price * qty)}`);
    const message = `Hello Apna Kirana!%0AOrder from: ${encodeURIComponent(name)}%0AAddress: ${encodeURIComponent(address)}%0A%0A${encodeURIComponent(lines.join("\n"))}%0A%0ATotal: ${encodeURIComponent(formatINR(total))}`;
    window.open(`https://wa.me/919876543210?text=${message}`, "_blank", "noopener");
  });

  els.rationForm.addEventListener("submit", (e) => {
    e.preventDefault();
    const name = document.getElementById("rationName").value.trim();
    const slot = document.getElementById("rationSlot").value;
    els.rationFeedback.textContent = `Thanks, ${name}! Your kirana list for the ${slot} slot has been received. We'll confirm the bill shortly.`;
    els.rationForm.reset();
  });

  els.closeModalBtn.addEventListener("click", () => {
    els.orderModal.hidden = true;
  });
}

function init() {
  els.yearSpan.textContent = new Date().getFullYear();
  bindEvents();
  renderCatalog();
  renderCart();
}

init();
