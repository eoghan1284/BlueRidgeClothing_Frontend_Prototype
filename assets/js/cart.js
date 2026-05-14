const BLUE_RIDGE_CART_KEY = "blue-ridge-demo-cart";

window.BlueRidgeCart = {
  getItems() {
    try {
      return JSON.parse(localStorage.getItem(BLUE_RIDGE_CART_KEY)) || [];
    } catch (error) {
      return [];
    }
  },
  saveItems(items) {
    localStorage.setItem(BLUE_RIDGE_CART_KEY, JSON.stringify(items));
    window.dispatchEvent(new CustomEvent("blue-ridge:cart-change", { detail: { items } }));
  },
  addItem(productId, options = {}) {
    const size = options.size || "M";
    const quantity = Number(options.quantity || 1);
    const items = this.getItems();
    const existing = items.find((item) => item.productId === productId && item.size === size);

    if (existing) {
      existing.quantity += quantity;
    } else {
      items.push({ productId, size, quantity });
    }

    this.saveItems(items);
    return items;
  },
  removeItem(productId, size) {
    this.saveItems(this.getItems().filter((item) => !(item.productId === productId && item.size === size)));
  },
  updateQuantity(productId, size, quantity) {
    const nextQuantity = Math.max(1, Number(quantity || 1));
    const items = this.getItems().map((item) => {
      if (item.productId === productId && item.size === size) {
        return { ...item, quantity: nextQuantity };
      }
      return item;
    });
    this.saveItems(items);
  },
  clear() {
    this.saveItems([]);
  },
  getDetailedItems() {
    return this.getItems()
      .map((item) => {
        const product = window.BlueRidgeProducts.getById(item.productId);
        return product ? { ...item, product } : null;
      })
      .filter(Boolean);
  },
  getCount() {
    return this.getItems().reduce((total, item) => total + Number(item.quantity || 0), 0);
  },
  getSubtotal() {
    return this.getDetailedItems().reduce(
      (total, item) => total + item.product.price * Number(item.quantity || 0),
      0
    );
  }
};
