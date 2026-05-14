const BLUE_RIDGE_PRODUCTS = [
  {
    id: "brc-tee-rodeo-division",
    slug: "rodeo-division-tee",
    name: "Rodeo Division Tee",
    category: "tees",
    collection: "Rodeo Division",
    price: 34,
    color: "Bone / Faded Black",
    badge: "Best Seller",
    artClass: "art-rodeo",
    sizes: ["S", "M", "L", "XL", "XXL"],
    featured: true,
    description:
      "Heavy cotton graphic tee with western rodeo lettering, cracked ink treatment, and a relaxed streetwear fit.",
    details: ["240 GSM cotton feel", "Oversized box fit", "Washed cream base", "Front and back rodeo graphics"]
  },
  {
    id: "brc-hoodie-desert-line",
    slug: "desert-line-hoodie",
    name: "Desert Line Hoodie",
    category: "hoodies",
    collection: "Dust Run",
    price: 68,
    color: "Charcoal / Burnt Orange",
    badge: "New Drop",
    artClass: "art-desert",
    sizes: ["S", "M", "L", "XL"],
    featured: true,
    description:
      "Weighted fleece hoodie inspired by desert highways, late-night garage work, and weathered race shop signage.",
    details: ["Brushed fleece interior", "Kangaroo pocket", "Oversized hood", "Sun-faded print effect"]
  },
  {
    id: "brc-tee-pit-stop",
    slug: "pit-stop-racing-tee",
    name: "Pit Stop Racing Tee",
    category: "tees",
    collection: "Race Crew",
    price: 36,
    color: "Washed Navy",
    badge: "Track Tested",
    artClass: "art-race",
    sizes: ["S", "M", "L", "XL", "XXL"],
    featured: true,
    description:
      "Vintage racing graphic tee with sponsor-style hits, dusty red type, and a worn-in blue collar energy.",
    details: ["Soft washed jersey", "Vintage race graphic", "Drop shoulder", "Pre-shrunk feel"]
  },
  {
    id: "brc-cap-workwear",
    slug: "blue-ridge-workwear-cap",
    name: "Blue Ridge Workwear Cap",
    category: "caps",
    collection: "Shop Uniform",
    price: 28,
    color: "Weathered Denim",
    badge: "Core",
    artClass: "art-cap",
    sizes: ["OS"],
    featured: true,
    description:
      "Unstructured workwear cap with a faded denim body, rope detail, and Blue Ridge mountain patch.",
    details: ["Adjustable strap", "Low profile crown", "Embroidered patch", "Curved brim"]
  },
  {
    id: "brc-cargo-dust-trail",
    slug: "dust-trail-cargo-pant",
    name: "Dust Trail Cargo Pant",
    category: "cargos",
    collection: "Trail Utility",
    price: 82,
    color: "Sand Canvas",
    badge: "Utility Fit",
    artClass: "art-cargo",
    sizes: ["30", "32", "34", "36"],
    featured: true,
    description:
      "Relaxed cargo pant cut from rugged canvas with utility pockets and a dusty desert finish.",
    details: ["Relaxed straight leg", "Canvas handfeel", "Cargo pocket system", "Drawcord hem"]
  },
  {
    id: "brc-tee-dead-or-alive",
    slug: "dead-or-alive-tee",
    name: "Dead Or Alive Tee",
    category: "tees",
    collection: "Wanted Series",
    price: 38,
    color: "Smoke Gray",
    badge: "Limited",
    artClass: "art-wanted",
    sizes: ["S", "M", "L", "XL"],
    featured: false,
    description:
      "Statement tee with outlaw poster typography and a faded western print across the back.",
    details: ["Boxy oversized cut", "Heavy rib collar", "Cracked back print", "Washed smoke color"]
  },
  {
    id: "brc-hoodie-garage",
    slug: "garage-crew-hoodie",
    name: "Garage Crew Hoodie",
    category: "hoodies",
    collection: "Race Crew",
    price: 72,
    color: "Oil Black",
    badge: "Heavyweight",
    artClass: "art-garage",
    sizes: ["S", "M", "L", "XL", "XXL"],
    featured: false,
    description:
      "Race shop hoodie with layered sponsor graphics, workwear ribbing, and a heavyweight street fit.",
    details: ["Heavy fleece", "Front chest mark", "Back race graphic", "Ribbed cuffs and hem"]
  },
  {
    id: "brc-cap-rodeo-rope",
    slug: "rodeo-rope-cap",
    name: "Rodeo Rope Cap",
    category: "caps",
    collection: "Rodeo Division",
    price: 30,
    color: "Dusty Red",
    badge: "Low Stock",
    artClass: "art-rope",
    sizes: ["OS"],
    featured: false,
    description:
      "Dusty red rope cap with western embroidery and a sun-bleached brim built for long days outside.",
    details: ["Rope trim", "Snapback closure", "Raised embroidery", "Worn-in finish"]
  },
  {
    id: "brc-cargo-asphalt",
    slug: "asphalt-canvas-cargo",
    name: "Asphalt Canvas Cargo",
    category: "cargos",
    collection: "Shop Uniform",
    price: 86,
    color: "Faded Black",
    badge: "Workshop",
    artClass: "art-asphalt",
    sizes: ["30", "32", "34", "36", "38"],
    featured: false,
    description:
      "Black canvas cargo with racing utility details and a shape that sits between workwear and streetwear.",
    details: ["Rugged cotton canvas", "Double knee panel", "Side cargo pockets", "Relaxed utility fit"]
  }
];

const BLUE_RIDGE_CATEGORIES = [
  { id: "all", label: "All Gear" },
  { id: "tees", label: "Graphic Tees" },
  { id: "hoodies", label: "Hoodies" },
  { id: "caps", label: "Caps" },
  { id: "cargos", label: "Cargos" }
];

window.BlueRidgeProducts = {
  all: BLUE_RIDGE_PRODUCTS,
  categories: BLUE_RIDGE_CATEGORIES,
  formatMoney(value) {
    return "$" + Number(value).toFixed(0);
  },
  getById(id) {
    return BLUE_RIDGE_PRODUCTS.find((product) => product.id === id);
  },
  getBySlug(slug) {
    return BLUE_RIDGE_PRODUCTS.find((product) => product.slug === slug) || BLUE_RIDGE_PRODUCTS[0];
  },
  getFeatured(limit = 4) {
    return BLUE_RIDGE_PRODUCTS.filter((product) => product.featured).slice(0, limit);
  },
  getByCategory(category) {
    if (!category || category === "all") return BLUE_RIDGE_PRODUCTS;
    return BLUE_RIDGE_PRODUCTS.filter((product) => product.category === category);
  },
  getRelated(product, limit = 3) {
    const related = BLUE_RIDGE_PRODUCTS.filter(
      (item) => item.id !== product.id && item.category === product.category
    );
    const fallback = BLUE_RIDGE_PRODUCTS.filter((item) => item.id !== product.id && !related.includes(item));
    return [...related, ...fallback].slice(0, limit);
  }
};
