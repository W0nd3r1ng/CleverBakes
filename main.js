// Clever Bakes public site dynamic loader
// Data persists in localStorage and falls back to optional JSON templates.

const STORAGE_KEYS = {
  products: "products",
  reviews: "reviews",
  orders: "orders",
};

const TEMPLATE_PATHS = {
  products: "products.json",
  reviews: "reviews.json",
  orders: "orders.json",
};

const dom = {
  productGrid: document.getElementById("product-grid"),
  productCount: document.getElementById("product-count"),
  productSelect: document.getElementById("order-product"),
  reviewGrid: document.getElementById("review-grid"),
  reviewSort: document.getElementById("review-sort"),
  orderList: document.getElementById("order-list"),
  orderForm: document.getElementById("order-form"),
  reviewForm: document.getElementById("review-form"),
};

const state = {
  products: [],
  reviews: [],
  orders: [],
};

init();

async function init() {
  state.products = await loadOrSeed("products");
  state.reviews = await loadOrSeed("reviews");
  state.orders = await loadOrSeed("orders");

  renderProducts();
  renderReviews();
  renderOrders();
  bindEvents();
}

function bindEvents() {
  if (dom.reviewSort) {
    dom.reviewSort.addEventListener("change", () => renderReviews());
  }

  if (dom.orderForm) {
    dom.orderForm.addEventListener("submit", handleOrderSubmit);
  }

  if (dom.reviewForm) {
    dom.reviewForm.addEventListener("submit", handleReviewSubmit);
  }
}

async function loadOrSeed(key) {
  const cached = localStorage.getItem(STORAGE_KEYS[key]);
  if (cached) {
    try {
      return JSON.parse(cached);
    } catch (e) {
      console.warn(`Failed parsing ${key} cache`, e);
    }
  }

  try {
    const res = await fetch(TEMPLATE_PATHS[key], { cache: "no-cache" });
    if (res.ok) {
      const data = await res.json();
      localStorage.setItem(STORAGE_KEYS[key], JSON.stringify(data));
      return data;
    }
  } catch (e) {
    console.warn(`No template for ${key}`, e);
  }

  localStorage.setItem(STORAGE_KEYS[key], JSON.stringify([]));
  return [];
}

function persist(key, value) {
  localStorage.setItem(STORAGE_KEYS[key], JSON.stringify(value));
}

function renderProducts() {
  if (!dom.productGrid) return;
  dom.productGrid.innerHTML = "";
  if (dom.productSelect) {
    dom.productSelect.innerHTML = '<option value="">Select a product</option>';
  }

  state.products.forEach((product) => {
    const card = document.createElement("article");
    card.className = "product-card";
    const imgSrc =
      product.image ||
      "data:image/svg+xml;base64," +
        btoa(`<svg xmlns='http://www.w3.org/2000/svg' width='200' height='200'><rect width='200' height='200' fill='%23ffe4f1'/><text x='50%' y='50%' dominant-baseline='middle' text-anchor='middle' fill='%23ff6f91' font-family='Poppins' font-size='16'>Sweet</text></svg>`);

    card.innerHTML = `
      <img src="${imgSrc}" alt="${escapeHtml(product.name)}" loading="lazy" />
      <div class="product-meta">
        <h3>${escapeHtml(product.name)}</h3>
        <p>${escapeHtml(product.description || "")}</p>
        <div class="price">$${Number(product.price || 0).toFixed(2)}</div>
      </div>
    `;
    dom.productGrid.appendChild(card);

    const option = document.createElement("option");
    option.value = product.name;
    option.textContent = product.name;
    dom.productSelect?.appendChild(option);
  });

  if (dom.productCount) {
    dom.productCount.textContent = `${state.products.length} treats`;
  }
}

function renderReviews() {
  if (!dom.reviewGrid) return;
  dom.reviewGrid.innerHTML = "";

  const approved = state.reviews.filter((r) => r.approved);
  const sort = dom.reviewSort?.value || "newest";
  approved.sort((a, b) => {
    if (sort === "rating") return (b.rating || 0) - (a.rating || 0);
    return new Date(b.createdAt || b.id) - new Date(a.createdAt || a.id);
  });

  approved.forEach((review) => {
    const card = document.createElement("article");
    card.className = "review-card";
    card.style.position = "relative";
    const avatar = document.createElement("div");
    avatar.className = "avatar";
    avatar.style.background = review.avatarColor || pastelColor();
    avatar.textContent = review.initials || initials(review.name || "Guest");

    const content = document.createElement("div");
    content.className = "content";
    content.innerHTML = `
      <strong>${escapeHtml(review.name)}</strong>
      <div class="stars">${"★".repeat(review.rating || 0)}${"☆".repeat(
      5 - (review.rating || 0)
    )}</div>
      <p style="margin:0;color:#6b7280;">${escapeHtml(
        review.message || ""
      )}</p>
    `;

    if ((review.rating || 0) >= 4) {
      const deco = document.createElement("div");
      deco.className = "floating";
      deco.style.right = "12px";
      deco.style.top = "12px";
      deco.innerHTML = "✨❤️";
      card.appendChild(deco);
    }

    card.appendChild(avatar);
    card.appendChild(content);
    dom.reviewGrid.appendChild(card);
  });
}

function renderOrders() {
  if (!dom.orderList) return;
  dom.orderList.innerHTML = "";
  const sorted = [...state.orders].sort(
    (a, b) => new Date(b.createdAt || b.id) - new Date(a.createdAt || a.id)
  );
  sorted.forEach((order) => {
    const item = document.createElement("div");
    item.className = "order-item";
    item.innerHTML = `
      <div class="meta">
        <strong>${escapeHtml(order.productName || "Treat")}</strong>
        <span style="color:#6b7280;">for ${escapeHtml(
          order.customerName || "Customer"
        )}</span>
        <small style="color:#9ca3af;">${new Date(
          order.createdAt || order.id
        ).toLocaleString()}</small>
      </div>
      <span class="tag">${escapeHtml(order.status || "Pending")}</span>
    `;
    dom.orderList.appendChild(item);
  });
}

function handleOrderSubmit(event) {
  event.preventDefault();
  const form = event.target;
  const name = form.name.value.trim();
  const productName = form.product.value;
  if (!name || !productName) return;

  const order = {
    id: Date.now().toString(),
    productName,
    customerName: name,
    status: "Pending",
    createdAt: new Date().toISOString(),
  };
  state.orders.push(order);
  persist("orders", state.orders);
  renderOrders();
  form.reset();
  toast("Order received! We'll start baking.");
}

function handleReviewSubmit(event) {
  event.preventDefault();
  const form = event.target;
  const name = form.name.value.trim();
  const rating = Number(form.rating.value);
  const message = form.message.value.trim();
  if (!name || !message) return;

  const review = {
    id: Date.now().toString(),
    name,
    rating,
    message,
    approved: false,
    avatarColor: pastelColor(),
    initials: initials(name),
    createdAt: new Date().toISOString(),
  };
  state.reviews.push(review);
  persist("reviews", state.reviews);
  form.reset();
  toast("Thanks! Your review will appear after approval.");
}

function pastelColor() {
  return `hsl(${Math.floor(Math.random() * 360)}, 70%, 80%)`;
}

function initials(name) {
  return name
    .split(" ")
    .map((n) => n[0])
    .join("")
    .substring(0, 2)
    .toUpperCase();
}

function escapeHtml(str) {
  return String(str || "")
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#039;");
}

function toast(message) {
  const t = document.createElement("div");
  t.textContent = message;
  t.style.position = "fixed";
  t.style.bottom = "20px";
  t.style.right = "20px";
  t.style.background = "linear-gradient(135deg,#ff8fb1,#ff6f91)";
  t.style.color = "#fff";
  t.style.padding = "12px 16px";
  t.style.borderRadius = "12px";
  t.style.boxShadow = "0 10px 30px rgba(255,143,177,0.35)";
  t.style.fontWeight = "700";
  t.style.zIndex = "9999";
  document.body.appendChild(t);
  setTimeout(() => {
    t.style.transition = "opacity 0.3s ease, transform 0.3s ease";
    t.style.opacity = "0";
    t.style.transform = "translateY(10px)";
  }, 1800);
  setTimeout(() => t.remove(), 2200);
}

