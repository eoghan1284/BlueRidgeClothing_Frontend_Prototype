document.addEventListener("DOMContentLoaded", () => {
  const page = document.body.dataset.page;

  if (page === "home") renderHome();
  if (page === "shop") renderShop();
  if (page === "product") renderProduct();
  if (page === "cart") renderCart();
});

function renderHome() {
  const featuredMount = document.querySelector("[data-featured-products]");
  if (featuredMount) {
    featuredMount.innerHTML = window.BlueRidgeProducts.getFeatured(4)
      .map((product) => window.BlueRidgeUI.productCard(product))
      .join("");
  }
}

function renderShop() {
  const filtersMount = document.querySelector("[data-category-filters]");
  const gridMount = document.querySelector("[data-product-grid]");
  const countMount = document.querySelector("[data-product-count]");
  let activeCategory = "all";

  const renderFilters = () => {
    filtersMount.innerHTML = window.BlueRidgeProducts.categories
      .map(
        (category) => `
          <button class="filter-button ${category.id === activeCategory ? "is-active" : ""}" type="button" data-category="${category.id}">
            ${category.label}
          </button>
        `
      )
      .join("");
  };

  const renderGrid = () => {
    const products = window.BlueRidgeProducts.getByCategory(activeCategory);
    gridMount.innerHTML = products.map((product) => window.BlueRidgeUI.productCard(product)).join("");
    countMount.textContent = `${products.length} pieces`;
  };

  if (!filtersMount || !gridMount) return;
  renderFilters();
  renderGrid();

  filtersMount.addEventListener("click", (event) => {
    const button = event.target.closest("[data-category]");
    if (!button) return;
    activeCategory = button.dataset.category;
    renderFilters();
    renderGrid();
  });
}

function renderProduct() {
  const mount = document.querySelector("[data-product-detail]");
  const relatedMount = document.querySelector("[data-related-products]");
  if (!mount) return;

  const params = new URLSearchParams(window.location.search);
  const product = window.BlueRidgeProducts.getBySlug(params.get("slug"));
  document.title = `${product.name} | Blue Ridge Clothing`;

  mount.innerHTML = `
    <section class="product-page-grid">
      <div class="product-gallery">
        <div class="gallery-main product-media ${product.artClass}" data-gallery-main>
          <span class="product-badge">${product.badge}</span>
          <span class="product-art-name">${product.name}</span>
        </div>
        <div class="gallery-thumbs" aria-label="Product views">
          <button class="thumb is-active ${product.artClass}" type="button" data-gallery-art="${product.artClass}">
            <span>Graphic</span>
          </button>
          <button class="thumb thumb-photo" type="button" data-gallery-image="assets/images/products/tee-mockups.jpeg">
            <span>Mockup</span>
          </button>
          <button class="thumb thumb-texture" type="button" data-gallery-art="art-texture">
            <span>Detail</span>
          </button>
        </div>
      </div>
      <article class="product-info-panel">
        <p class="eyebrow">${product.collection}</p>
        <h1>${product.name}</h1>
        <div class="product-price-row">
          <strong>${window.BlueRidgeProducts.formatMoney(product.price)}</strong>
          <span>${product.color}</span>
        </div>
        <p>${product.description}</p>
        <div class="size-picker" aria-label="Choose size">
          ${product.sizes
            .map(
              (size, index) =>
                `<button class="size-chip ${index === 0 ? "is-active" : ""}" type="button" data-selected-size="${size}">${size}</button>`
            )
            .join("")}
        </div>
        <div class="quantity-row">
          <button type="button" data-qty-step="-1">-</button>
          <input type="number" min="1" value="1" data-quantity-input aria-label="Quantity">
          <button type="button" data-qty-step="1">+</button>
        </div>
        <button class="button button-primary full-width" type="button" data-add-to-cart="${product.id}">Add to cart</button>
        <ul class="detail-list">
          ${product.details.map((detail) => `<li>${detail}</li>`).join("")}
        </ul>
      </article>
    </section>
  `;

  mount.querySelectorAll("[data-selected-size]").forEach((button) => {
    button.addEventListener("click", () => {
      mount.querySelectorAll("[data-selected-size]").forEach((item) => item.classList.remove("is-active"));
      button.classList.add("is-active");
    });
  });

  mount.querySelectorAll("[data-qty-step]").forEach((button) => {
    button.addEventListener("click", () => {
      const input = mount.querySelector("[data-quantity-input]");
      input.value = Math.max(1, Number(input.value || 1) + Number(button.dataset.qtyStep));
    });
  });

  mount.querySelectorAll("[data-gallery-art], [data-gallery-image]").forEach((button) => {
    button.addEventListener("click", () => {
      const main = mount.querySelector("[data-gallery-main]");
      mount.querySelectorAll(".thumb").forEach((item) => item.classList.remove("is-active"));
      button.classList.add("is-active");

      main.className = "gallery-main product-media";
      main.style.backgroundImage = "";

      if (button.dataset.galleryImage) {
        main.classList.add("photo-fill");
        main.style.backgroundImage = `url('${button.dataset.galleryImage}')`;
      } else {
        main.classList.add(button.dataset.galleryArt);
      }
    });
  });

  if (relatedMount) {
    relatedMount.innerHTML = window.BlueRidgeProducts.getRelated(product, 3)
      .map((item) => window.BlueRidgeUI.productCard(item, { compact: true }))
      .join("");
  }
}

function renderCart() {
  const itemsMount = document.querySelector("[data-cart-items]");
  const subtotalMount = document.querySelector("[data-cart-subtotal]");
  const emptyMount = document.querySelector("[data-cart-empty]");
  if (!itemsMount || !subtotalMount) return;

  const render = () => {
    const items = window.BlueRidgeCart.getDetailedItems();
    emptyMount.hidden = items.length > 0;

    itemsMount.innerHTML = items
      .map(
        (item) => `
          <article class="cart-item">
            <div class="cart-item-art product-media ${item.product.artClass}"></div>
            <div>
              <p class="product-kicker">${item.product.collection}</p>
              <h3>${item.product.name}</h3>
              <p>Size ${item.size} / ${item.product.color}</p>
              <button class="text-button" type="button" data-remove-cart="${item.productId}" data-size="${item.size}">Remove</button>
            </div>
            <div class="cart-quantity">
              <button type="button" data-cart-step="-1" data-product-id="${item.productId}" data-size="${item.size}">-</button>
              <span>${item.quantity}</span>
              <button type="button" data-cart-step="1" data-product-id="${item.productId}" data-size="${item.size}">+</button>
            </div>
            <strong>${window.BlueRidgeProducts.formatMoney(item.product.price * item.quantity)}</strong>
          </article>
        `
      )
      .join("");

    subtotalMount.textContent = window.BlueRidgeProducts.formatMoney(window.BlueRidgeCart.getSubtotal());
  };

  itemsMount.addEventListener("click", (event) => {
    const removeButton = event.target.closest("[data-remove-cart]");
    const stepButton = event.target.closest("[data-cart-step]");

    if (removeButton) {
      window.BlueRidgeCart.removeItem(removeButton.dataset.removeCart, removeButton.dataset.size);
      render();
    }

    if (stepButton) {
      const item = window.BlueRidgeCart
        .getItems()
        .find((cartItem) => cartItem.productId === stepButton.dataset.productId && cartItem.size === stepButton.dataset.size);
      if (!item) return;
      window.BlueRidgeCart.updateQuantity(
        item.productId,
        item.size,
        Math.max(1, item.quantity + Number(stepButton.dataset.cartStep))
      );
      render();
    }
  });

  document.querySelector("[data-demo-checkout]")?.addEventListener("click", () => {
    window.BlueRidgeUI.showToast("Checkout coming soon");
  });

  window.addEventListener("blue-ridge:cart-change", render);
  render();
}
