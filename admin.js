// Admin dashboard logic for Clever Bakes
const LOGIN_FLAG = "adminLoggedIn";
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

const el = {
  sections: {
    products: document.getElementById("products-section"),
    reviews: document.getElementById("reviews-section"),
    orders: document.getElementById("orders-section"),
  },
  navButtons: document.querySelectorAll("aside .nav button[data-section]"),
  logout: document.getElementById("logout-btn"),
  productRows: document.getElementById("product-rows"),
  reviewRows: document.getElementById("review-rows"),
  orderRows: document.getElementById("order-rows"),
  addProductBtn: document.getElementById("add-product-btn"),
  productModal: document.getElementById("product-modal"),
  productForm: document.getElementById("product-form"),
  productPreview: document.getElementById("product-preview"),
  variations: document.getElementById("product-variations"),
  sizes: document.getElementById("product-sizes"),
  reviewModal: document.getElementById("review-modal"),
  reviewDetail: document.getElementById("review-detail"),
};

const state = {
  products: [],
  reviews: [],
  orders: [],
};

guardLogin();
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

function guardLogin() {
  if (localStorage.getItem(LOGIN_FLAG) !== "true") {
    window.location.href = "admin-login.html";
  }
}

function bindEvents() {
  el.navButtons.forEach((btn) =>
    btn.addEventListener("click", () => switchSection(btn.dataset.section))
  );

  el.logout?.addEventListener("click", () => {
    localStorage.removeItem(LOGIN_FLAG);
    window.location.href = "admin-login.html";
  });

  el.addProductBtn?.addEventListener("click", () => openProductModal());

  el.productForm?.addEventListener("submit", async (e) => {
    e.preventDefault();
    const id = document.getElementById("product-id").value || Date.now().toString();
    const name = document.getElementById("product-name").value.trim();
    const price = parseFloat(document.getElementById("product-price").value) || 0;
    const description = document.getElementById("product-description").value.trim();
    const variations = splitComma(el.variations?.value);
    const sizes = splitComma(el.sizes?.value);
    let imageData = el.productPreview.dataset.img || "";

    const file = document.getElementById("product-image").files[0];
    if (file) {
      imageData = await fileToBase64(file);
    }

    const existingIdx = state.products.findIndex((p) => p.id === id);
    const product = { id, name, price, description, image: imageData, variations, sizes };
    if (existingIdx >= 0) {
      state.products[existingIdx] = product;
      toast("Product updated", "success");
    } else {
      state.products.push(product);
      toast("Product added", "success");
    }
    persist("products", state.products);
    renderProducts();
    closeModals();
  });

  document.querySelectorAll("[data-close-modal]").forEach((btn) =>
    btn.addEventListener("click", closeModals)
  );

  document.getElementById("product-image")?.addEventListener("change", (e) => {
    const file = e.target.files[0];
    if (!file) return;
    fileToBase64(file).then((data) => {
      el.productPreview.src = data;
      el.productPreview.dataset.img = data;
    });
  });
}

function switchSection(section) {
  Object.entries(el.sections).forEach(([key, node]) => {
    node.style.display = key === section ? "block" : "none";
  });
  el.navButtons.forEach((btn) => {
    btn.classList.toggle("active", btn.dataset.section === section);
  });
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
  if (!el.productRows) return;
  el.productRows.innerHTML = "";
  state.products.forEach((product) => {
    const tr = document.createElement("tr");
    tr.innerHTML = `
      <td>${escapeHtml(product.name)}</td>
      <td>$${Number(product.price || 0).toFixed(2)}</td>
      <td class="muted">${escapeHtml(product.description || "")}</td>
      <td class="muted">${escapeHtml((product.variations || []).join(", "))}</td>
      <td class="muted">${escapeHtml((product.sizes || []).join(", "))}</td>
      <td><img src="${product.image || ""}" alt="" width="60" height="60" style="border-radius:10px;object-fit:cover"/></td>
      <td>
        <button class="btn ghost" data-action="edit" data-id="${product.id}">Edit</button>
        <button class="btn ghost" data-action="delete" data-id="${product.id}">Delete</button>
      </td>
    `;
    el.productRows.appendChild(tr);
  });

  el.productRows.querySelectorAll("[data-action]").forEach((btn) =>
    btn.addEventListener("click", (e) => {
      const id = e.currentTarget.dataset.id;
      const action = e.currentTarget.dataset.action;
      if (action === "edit") openProductModal(id);
      if (action === "delete") deleteProduct(id);
    })
  );
}

function openProductModal(id) {
  const isEdit = Boolean(id);
  const product = state.products.find((p) => p.id === id) || {};
  document.getElementById("product-id").value = product.id || "";
  document.getElementById("product-name").value = product.name || "";
  document.getElementById("product-price").value = product.price || "";
  document.getElementById("product-description").value = product.description || "";
  if (el.variations) el.variations.value = (product.variations || []).join(", ");
  if (el.sizes) el.sizes.value = (product.sizes || []).join(", ");
  el.productPreview.src = product.image || "";
  el.productPreview.dataset.img = product.image || "";
  document.getElementById("product-modal-title").textContent = isEdit
    ? "Edit Product"
    : "Add Product";
  el.productModal.classList.add("active");
}

function deleteProduct(id) {
  if (!confirm("Delete this product?")) return;
  state.products = state.products.filter((p) => p.id !== id);
  persist("products", state.products);
  renderProducts();
  toast("Product deleted", "success");
}

function renderReviews() {
  if (!el.reviewRows) return;
  el.reviewRows.innerHTML = "";
  state.reviews
    .sort((a, b) => new Date(b.createdAt || b.id) - new Date(a.createdAt || a.id))
    .forEach((review) => {
      const tr = document.createElement("tr");
      tr.innerHTML = `
        <td>${escapeHtml(review.name)}</td>
        <td>${"★".repeat(review.rating || 0)}</td>
        <td class="muted">${escapeHtml(review.message || "")}</td>
        <td>
          <span class="badge">${review.approved ? "Approved" : "Pending"}</span>
        </td>
        <td>
          <button class="btn ghost" data-review-id="${review.id}" data-action="toggle">
            ${review.approved ? "Unapprove" : "Approve"}
          </button>
          <button class="btn ghost" data-review-id="${review.id}" data-action="view">View</button>
          <button class="btn ghost" data-review-id="${review.id}" data-action="delete">Delete</button>
        </td>
      `;
      el.reviewRows.appendChild(tr);
    });

  el.reviewRows.querySelectorAll("[data-action]").forEach((btn) =>
    btn.addEventListener("click", (e) => {
      const id = e.currentTarget.dataset.reviewId;
      const action = e.currentTarget.dataset.action;
      if (action === "toggle") toggleReview(id);
      if (action === "delete") deleteReview(id);
      if (action === "view") showReview(id);
    })
  );
}

function toggleReview(id) {
  const idx = state.reviews.findIndex((r) => r.id === id);
  if (idx < 0) return;
  state.reviews[idx].approved = !state.reviews[idx].approved;
  persist("reviews", state.reviews);
  renderReviews();
  toast("Review status updated", "success");
}

function deleteReview(id) {
  if (!confirm("Delete this review?")) return;
  state.reviews = state.reviews.filter((r) => r.id !== id);
  persist("reviews", state.reviews);
  renderReviews();
  toast("Review deleted", "success");
}

function showReview(id) {
  const review = state.reviews.find((r) => r.id === id);
  if (!review) return;
  el.reviewDetail.innerHTML = `
    <p><strong>${escapeHtml(review.name)}</strong> • ${review.rating}★</p>
    <p class="muted">${escapeHtml(review.message || "")}</p>
    <p class="muted">Status: ${review.approved ? "Approved" : "Pending"}</p>
  `;
  el.reviewModal.classList.add("active");
}

function renderOrders() {
  if (!el.orderRows) return;
  el.orderRows.innerHTML = "";
  state.orders
    .sort((a, b) => new Date(b.createdAt || b.id) - new Date(a.createdAt || a.id))
    .forEach((order) => {
      const tr = document.createElement("tr");
      tr.innerHTML = `
        <td>${escapeHtml(order.id)}</td>
        <td>${escapeHtml(order.productName || "Product")}</td>
        <td>${escapeHtml(order.customerName || "Customer")}</td>
        <td>${escapeHtml(order.flavor || "—")}</td>
        <td>${escapeHtml(order.size || "—")}</td>
        <td>${escapeHtml(order.quantity || "1")}</td>
        <td>
          <select data-order-id="${order.id}" class="status-select">
            ${["Pending", "Shipped", "Delivered"]
              .map(
                (status) =>
                  `<option value="${status}" ${
                    order.status === status ? "selected" : ""
                  }>${status}</option>`
              )
              .join("")}
          </select>
        </td>
        <td>${new Date(order.createdAt || order.id).toLocaleString()}</td>
        <td>
          <button class="btn ghost" data-order-id="${order.id}" data-action="delete">Delete</button>
        </td>
      `;
      el.orderRows.appendChild(tr);
    });

  el.orderRows.querySelectorAll(".status-select").forEach((select) =>
    select.addEventListener("change", (e) => updateOrderStatus(e.target.dataset.orderId, e.target.value))
  );
  el.orderRows.querySelectorAll("[data-action='delete']").forEach((btn) =>
    btn.addEventListener("click", (e) => deleteOrder(e.currentTarget.dataset.orderId))
  );
}

function updateOrderStatus(id, status) {
  const idx = state.orders.findIndex((o) => o.id === id);
  if (idx < 0) return;
  state.orders[idx].status = status;
  persist("orders", state.orders);
  toast("Order updated", "success");
}

function deleteOrder(id) {
  if (!confirm("Delete this order?")) return;
  state.orders = state.orders.filter((o) => o.id !== id);
  persist("orders", state.orders);
  renderOrders();
  toast("Order deleted", "success");
}

function closeModals() {
  document.querySelectorAll(".modal").forEach((m) => m.classList.remove("active"));
  el.productForm?.reset();
  el.productPreview.src = "";
  el.productPreview.dataset.img = "";
}

function toast(message, type = "success") {
  const t = document.createElement("div");
  t.className = `toast ${type}`;
  t.textContent = message;
  document.body.appendChild(t);
  setTimeout(() => {
    t.style.transition = "opacity 0.3s ease, transform 0.3s ease";
    t.style.opacity = "0";
    t.style.transform = "translateY(10px)";
  }, 1500);
  setTimeout(() => t.remove(), 2000);
}

function escapeHtml(str) {
  return String(str || "")
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#039;");
}

function splitComma(value = "") {
  return value
    .split(",")
    .map((v) => v.trim())
    .filter(Boolean);
}

function fileToBase64(file) {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onload = () => resolve(reader.result);
    reader.onerror = () => reject(reader.error);
    reader.readAsDataURL(file);
  });
}

