window.BlueRidgeUI = {
  init() {
    this.renderHeader();
    this.renderFooter();
    this.bindNavigation();
    this.bindAddToCart();
    this.bindForms();
    this.updateCartCount();
    this.markActiveNav();

    window.addEventListener("blue-ridge:cart-change", () => this.updateCartCount());
  },
  renderHeader() {
    const mount = document.querySelector("[data-header]");
    if (!mount) return;

    mount.innerHTML = `
      <div class="top-strip">
        <span>Drop 01 loading</span>
        <span>Western grit / racing nerve / workwear weight</span>
      </div>
      <nav class="site-header" aria-label="Primary navigation">
        <a class="brand-lockup" href="index.html" aria-label="Blue Ridge Clothing home">
          <img src="assets/images/ui/logo-dark.jpeg" alt="Blue Ridge Clothing">
        </a>
        <button class="nav-toggle" type="button" aria-expanded="false" aria-controls="primary-nav">
          <span></span>
          <span></span>
          <span></span>
          <span class="sr-only">Menu</span>
        </button>
        <div class="primary-nav" id="primary-nav">
          <a href="shop.html" data-nav="shop">Shop</a>
          <a href="lookbook.html" data-nav="lookbook">Lookbook</a>
          <a href="about.html" data-nav="about">Story</a>
          <a href="contact.html" data-nav="contact">Contact</a>
        </div>
        <a class="cart-link" href="cart.html" data-nav="cart" aria-label="Open cart">
          <span>Cart</span>
          <strong data-cart-count>0</strong>
        </a>
      </nav>
    `;
  },
  renderFooter() {
    const mount = document.querySelector("[data-footer]");
    if (!mount) return;

    mount.innerHTML = `
      <section class="footer-cta">
        <p class="eyebrow">Blue Ridge Clothing</p>
        <h2>Built for the highway, the pit lane, and the dirt lot after dark.</h2>
        <a class="button button-light" href="shop.html">Shop the prototype</a>
      </section>
      <footer class="site-footer">
        <div>
          <img class="footer-logo" src="assets/images/ui/logo-dark.jpeg" alt="Blue Ridge Clothing">
          <p>Demo storefront prototype. Checkout and fulfillment are coming later.</p>
        </div>
        <div>
          <h3>Pages</h3>
          <a href="shop.html">Shop</a>
          <a href="lookbook.html">Lookbook</a>
          <a href="about.html">Story</a>
          <a href="contact.html">Contact</a>
        </div>
        <div>
          <h3>Follow</h3>
          <a href="contact.html">Instagram placeholder</a>
          <a href="contact.html">TikTok placeholder</a>
          <a href="contact.html">Newsletter</a>
        </div>
      </footer>
    `;
  },
  bindNavigation() {
    const toggle = document.querySelector(".nav-toggle");
    const nav = document.querySelector(".primary-nav");
    if (!toggle || !nav) return;

    toggle.addEventListener("click", () => {
      const isOpen = nav.classList.toggle("is-open");
      toggle.setAttribute("aria-expanded", String(isOpen));
      document.body.classList.toggle("nav-open", isOpen);
    });
  },
  markActiveNav() {
    const page = document.body.dataset.page === "product" ? "shop" : document.body.dataset.page;
    document.querySelectorAll("[data-nav]").forEach((link) => {
      link.classList.toggle("is-active", link.dataset.nav === page);
    });
  },
  productCard(product, options = {}) {
    const compact = options.compact ? " product-card-compact" : "";
    return `
      <article class="product-card${compact}">
        <a class="product-media ${product.artClass}" href="product.html?slug=${product.slug}" aria-label="${product.name}">
          <span class="product-badge">${product.badge}</span>
          <span class="product-art-name">${product.name}</span>
        </a>
        <div class="product-card-body">
          <div>
            <p class="product-kicker">${product.collection}</p>
            <h3><a href="product.html?slug=${product.slug}">${product.name}</a></h3>
            <p>${product.color}</p>
          </div>
          <div class="product-card-actions">
            <strong>${window.BlueRidgeProducts.formatMoney(product.price)}</strong>
            <button class="icon-button" type="button" data-add-to-cart="${product.id}" aria-label="Add ${product.name} to cart">+</button>
          </div>
        </div>
      </article>
    `;
  },
  bindAddToCart(root = document) {
    root.addEventListener("click", (event) => {
      const button = event.target.closest("[data-add-to-cart]");
      if (!button) return;

      const sizeInput = document.querySelector("[data-selected-size].is-active");
      const quantityInput = document.querySelector("[data-quantity-input]");
      const size = button.dataset.size || sizeInput?.dataset.selectedSize || "M";
      const quantity = Number(button.dataset.quantity || quantityInput?.value || 1);

      window.BlueRidgeCart.addItem(button.dataset.addToCart, { size, quantity });
      const product = window.BlueRidgeProducts.getById(button.dataset.addToCart);
      this.showToast(product ? `${product.name} added to cart` : "Added to cart");
    });
  },
  updateCartCount() {
    document.querySelectorAll("[data-cart-count]").forEach((node) => {
      node.textContent = window.BlueRidgeCart.getCount();
    });
  },
  bindForms() {
    document.addEventListener("submit", (event) => {
      const form = event.target.closest("[data-demo-form]");
      if (!form) return;
      event.preventDefault();
      form.reset();
      this.showToast(form.dataset.demoForm || "Saved for the demo");
    });
  },
  showToast(message) {
    let toast = document.querySelector(".site-toast");
    if (!toast) {
      toast = document.createElement("div");
      toast.className = "site-toast";
      document.body.appendChild(toast);
    }

    toast.textContent = message;
    toast.classList.add("is-visible");
    window.clearTimeout(this.toastTimer);
    this.toastTimer = window.setTimeout(() => toast.classList.remove("is-visible"), 2200);
  }
};

document.addEventListener("DOMContentLoaded", () => window.BlueRidgeUI.init());
