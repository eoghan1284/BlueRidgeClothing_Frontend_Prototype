# Blue Ridge Clothing Frontend Prototype

Static GitHub Pages-ready prototype for a young men's clothing brand with western, racing, rodeo, and workwear influences.

## Tech

- HTML
- CSS
- Vanilla JavaScript
- No build step
- No backend

## Structure

- `index.html`, `shop.html`, `product.html`, `lookbook.html`, `about.html`, `cart.html`, `contact.html` are the static pages.
- `assets/js/products.js` is the active centralized product source for the demo.
- `assets/js/cart.js` manages the localStorage demo cart.
- `assets/js/ui.js` renders shared navigation, footer, product cards, add-to-cart actions, and demo form feedback.
- `assets/js/main.js` handles page-specific rendering.
- `data/products.json` mirrors the product catalog shape for a future API, Shopify, or static data migration.
- `Misc_Image_Storage/` remains the raw reference folder. Finalized demo assets have been copied into `assets/images/`.

## Viewing Locally

Open `index.html` directly in a browser, or run a simple static server from the project root:

```bash
python -m http.server 8000
```

Then visit `http://localhost:8000`.

## Demo Notes

- Cart state is stored in localStorage.
- Checkout, payment, shipping, authentication, and backend workflows are intentionally not implemented.
- Contact and newsletter forms show frontend-only confirmation feedback.

## Future Ecommerce Paths

- Replace `assets/js/products.js` with Shopify, Snipcart, Stripe product data, or a generated JSON feed.
- Swap localStorage cart methods for the chosen ecommerce provider.
- Migrate product cards and layout sections into React or Next.js components if needed.
- Replace placeholder campaign slots with finalized photography and product imagery.
