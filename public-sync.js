// Expose admin-managed data to the public site (read-only view)
// Loads before the main React/Vite bundle so components can consume it.
(function () {
  const STORAGE_KEYS = {
    products: "products",
    reviews: "reviews",
    orders: "orders",
  };

  const safeParse = (key) => {
    try {
      const val = localStorage.getItem(key);
      return val ? JSON.parse(val) : [];
    } catch (e) {
      console.warn(`Failed to parse ${key}`, e);
      return [];
    }
  };

  const products = safeParse(STORAGE_KEYS.products);
  const reviews = safeParse(STORAGE_KEYS.reviews).filter((r) => r.approved);
  const orders = safeParse(STORAGE_KEYS.orders);

  // Expose a read-only snapshot for the public app.
  window.__CLEVER_DATA__ = {
    products,
    reviews,
    orders,
    getLatest() {
      return {
        products: safeParse(STORAGE_KEYS.products),
        reviews: safeParse(STORAGE_KEYS.reviews).filter((r) => r.approved),
        orders: safeParse(STORAGE_KEYS.orders),
      };
    },
  };
})();

