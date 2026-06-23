// Parisian Luxury Fashion Web Application - Core JavaScript

// 1. Product Database
const PRODUCTS = [
  {
    id: "leather-bag",
    name: "Alma PM Leather Handbag",
    category: "bags",
    price: 2450.00,
    image: "assets/product-bag.png",
    tag: "Signature",
    description: "An elegant handbag crafted from rich grained cowhide leather, featuring hand-stitched details, golden hardware, and an iconic structured silhouette that embodies Parisian elegance.",
    details: [
      "Material: 100% Grained Cowhide Leather",
      "Trim: Smooth cowhide leather",
      "Lining: Premium microfibre",
      "Hardware: Gold-color polished brass",
      "Dimensions: 32 x 25 x 16 cm"
    ],
    sizes: ["One Size"]
  },
  {
    id: "trench-coat",
    name: "Classic Tobacco Trench",
    category: "apparel",
    price: 3100.00,
    image: "assets/product-trench.png",
    tag: "Seasonal",
    description: "A double-breasted trench coat tailored in structured tobacco-brown virgin wool blend. Features a cinched tie belt, sharp lapels, and custom engraved horn buttons.",
    details: [
      "Material: 80% Virgin Wool, 20% Polyamide",
      "Lining: 100% Cupro silk",
      "Double-breasted closure with horn buttons",
      "Water-repellent structured fabric",
      "Made in France"
    ],
    sizes: ["FR 36", "FR 38", "FR 40", "FR 42", "FR 44"]
  },
  {
    id: "leather-loafers",
    name: "Vendôme Buckle Loafers",
    category: "shoes",
    price: 980.00,
    image: "assets/product-loafers.png",
    tag: "Classic",
    description: "Meticulously crafted from glazed calfskin, these loafers feature a signature gold buckle across the vamp. Perfect for seamless day-to-night luxury styling.",
    details: [
      "Material: Glazed calf leather",
      "Outsole: Blake-stitched leather",
      "Buckle: Polished brass with monogram engraving",
      "Padded leather insole",
      "Made in Italy"
    ],
    sizes: ["EU 37", "EU 38", "EU 39", "EU 40", "EU 41"]
  },
  {
    id: "silk-scarf",
    name: "Monogram Silk Carré",
    category: "accessories",
    price: 495.00,
    image: "assets/product-scarf.png",
    tag: "Essential",
    description: "An exquisite silk twill scarf printed with hand-painted geometric patterns in deep tobacco, cream, and shimmering gold. Featuring hand-rolled hems.",
    details: [
      "Material: 100% Silk Twill",
      "Weave: Heavyweight 14 momme",
      "Hems: Hand-rolled edges",
      "Dimensions: 90 x 90 cm",
      "Dry clean only"
    ],
    sizes: ["One Size"]
  }
];

// 2. State Management (Shopping Bag)
let bag = [];

function loadBag() {
  const savedBag = localStorage.getItem("parisian_fashion_bag");
  if (savedBag) {
    try {
      bag = JSON.parse(savedBag);
    } catch (e) {
      bag = [];
    }
  }
  updateBagUI();
}

function saveBag() {
  localStorage.setItem("parisian_fashion_bag", JSON.stringify(bag));
  updateBagUI();
}

// 3. Shopping Bag Actions
function addToBag(productId, size) {
  const product = PRODUCTS.find(p => p.id === productId);
  if (!product) return;

  const existingItemIndex = bag.findIndex(item => item.id === productId && item.size === size);

  if (existingItemIndex > -1) {
    bag[existingItemIndex].quantity += 1;
  } else {
    bag.push({
      id: productId,
      name: product.name,
      price: product.price,
      image: product.image,
      size: size,
      quantity: 1
    });
  }

  saveBag();
  openBagDrawer();
}

function removeFromBag(productId, size) {
  bag = bag.filter(item => !(item.id === productId && item.size === size));
  saveBag();
}

function updateQuantity(productId, size, delta) {
  const itemIndex = bag.findIndex(item => item.id === productId && item.size === size);
  if (itemIndex > -1) {
    bag[itemIndex].quantity += delta;
    if (bag[itemIndex].quantity <= 0) {
      bag.splice(itemIndex, 1);
    }
    saveBag();
  }
}

function getBagTotal() {
  return bag.reduce((total, item) => total + (item.price * item.quantity), 0);
}

function getBagCount() {
  return bag.reduce((count, item) => count + item.quantity, 0);
}

// 4. UI Rendering & Interactions
function updateBagUI() {
  // Update Header Badges
  const countBadges = document.querySelectorAll(".bag-count");
  const count = getBagCount();
  countBadges.forEach(badge => {
    badge.textContent = count;
    badge.style.display = count > 0 ? "flex" : "none";
  });

  // Render Side Drawer List
  const drawerList = document.querySelector(".bag-items-list");
  if (drawerList) {
    drawerList.innerHTML = "";
    if (bag.length === 0) {
      drawerList.innerHTML = `<div class="bag-empty-msg">Your Shopping Bag is empty.</div>`;
    } else {
      bag.forEach(item => {
        const itemHTML = `
          <div class="bag-item">
            <div class="bag-item-img-wrapper">
              <img src="${item.image}" alt="${item.name}" class="bag-item-img">
            </div>
            <div class="bag-item-details">
              <div>
                <h4 class="bag-item-title">${item.name}</h4>
                <div class="bag-item-meta">Size: ${item.size}</div>
              </div>
              <div class="bag-item-qty">
                <button class="qty-btn" onclick="updateQuantity('${item.id}', '${item.size}', -1)">−</button>
                <span class="qty-val">${item.quantity}</span>
                <button class="qty-btn" onclick="updateQuantity('${item.id}', '${item.size}', 1)">+</button>
              </div>
            </div>
            <div class="bag-item-right">
              <div class="bag-item-price">$${(item.price * item.quantity).toLocaleString('en-US', {minimumFractionDigits: 2, maximumFractionDigits: 2})}</div>
              <button class="bag-item-remove" onclick="removeFromBag('${item.id}', '${item.size}')">Remove</button>
            </div>
          </div>
        `;
        drawerList.insertAdjacentHTML("beforeend", itemHTML);
      });
    }
  }

  // Update Drawer Summary Price
  const drawerTotal = document.querySelector(".bag-summary-price");
  if (drawerTotal) {
    drawerTotal.textContent = `$${getBagTotal().toLocaleString('en-US', {minimumFractionDigits: 2, maximumFractionDigits: 2})}`;
  }

  // Render Full Bag Page (if on bag.html)
  const bagPageList = document.querySelector(".bag-page-list");
  if (bagPageList) {
    bagPageList.innerHTML = "";
    if (bag.length === 0) {
      bagPageList.innerHTML = `
        <div class="card" style="text-align: center; padding: var(--spacing-xl);">
          <h2 class="font-h2" style="margin-bottom: var(--spacing-md);">Your Bag is Empty</h2>
          <p class="font-body" style="margin-bottom: var(--spacing-lg);">Explore our collections to add premium pieces to your wardrobe.</p>
          <a href="shop.html" class="btn-primary" style="margin: 0 auto;">Shop New Arrivals</a>
        </div>
      `;
      // Hide checkout column or disable it
      const summaryBox = document.querySelector(".bag-page-summary");
      if (summaryBox) {
        summaryBox.style.opacity = "0.5";
        summaryBox.style.pointerEvents = "none";
      }
    } else {
      const summaryBox = document.querySelector(".bag-page-summary");
      if (summaryBox) {
        summaryBox.style.opacity = "1";
        summaryBox.style.pointerEvents = "auto";
      }

      bag.forEach(item => {
        const itemHTML = `
          <div class="card" style="margin-bottom: var(--spacing-md); flex-direction: row; gap: var(--spacing-lg); align-items: center; padding: 16px;">
            <div class="bag-item-img-wrapper" style="width: 100px; height: 133px;">
              <img src="${item.image}" alt="${item.name}" class="bag-item-img">
            </div>
            <div class="bag-item-details" style="height: 100px;">
              <div>
                <h3 class="font-h2" style="font-size: 1.4rem;">${item.name}</h3>
                <div class="font-caption" style="margin-top: 4px;">Size: ${item.size}</div>
              </div>
              <div class="bag-item-qty">
                <button class="qty-btn" onclick="updateQuantity('${item.id}', '${item.size}', -1)">−</button>
                <span class="qty-val">${item.quantity}</span>
                <button class="qty-btn" onclick="updateQuantity('${item.id}', '${item.size}', 1)">+</button>
              </div>
            </div>
            <div class="bag-item-right" style="height: 100px;">
              <div class="font-h2" style="font-size: 1.4rem;">$${(item.price * item.quantity).toLocaleString('en-US', {minimumFractionDigits: 2, maximumFractionDigits: 2})}</div>
              <button class="bag-item-remove" onclick="removeFromBag('${item.id}', '${item.size}')">Remove Item</button>
            </div>
          </div>
        `;
        bagPageList.insertAdjacentHTML("beforeend", itemHTML);
      });
    }
  }

  // Update Full Bag Page Summary (if on bag.html)
  const subtotalVal = document.getElementById("subtotal-val");
  const totalVal = document.getElementById("total-val");
  if (subtotalVal && totalVal) {
    const total = getBagTotal();
    subtotalVal.textContent = `$${total.toLocaleString('en-US', {minimumFractionDigits: 2, maximumFractionDigits: 2})}`;
    totalVal.textContent = `$${total.toLocaleString('en-US', {minimumFractionDigits: 2, maximumFractionDigits: 2})}`;
  }
}

// 5. Drawer Visibility
function openBagDrawer() {
  const overlay = document.getElementById("bagOverlay");
  if (overlay) {
    overlay.classList.add("active");
    document.body.style.overflow = "hidden"; // Prevent background scroll
  }
}

function closeBagDrawer() {
  const overlay = document.getElementById("bagOverlay");
  if (overlay) {
    overlay.classList.remove("active");
    document.body.style.overflow = "auto";
  }
}

// 6. Page-Specific Initializations
document.addEventListener("DOMContentLoaded", () => {
  loadBag();

  // Common Header Drawer Events
  const bagTriggers = document.querySelectorAll(".nav-bag");
  bagTriggers.forEach(trigger => {
    trigger.addEventListener("click", (e) => {
      e.preventDefault();
      openBagDrawer();
    });
  });

  const bagClose = document.querySelector(".bag-close");
  if (bagClose) {
    bagClose.addEventListener("click", closeBagDrawer);
  }

  const overlay = document.getElementById("bagOverlay");
  if (overlay) {
    overlay.addEventListener("click", (e) => {
      if (e.target === overlay) {
        closeBagDrawer();
      }
    });
  }

  // Page 1: Homepage (index.html)
  if (document.getElementById("homepage-marker")) {
    initHomepage();
  }

  // Page 2: Catalog (shop.html)
  if (document.getElementById("shop-marker")) {
    initCatalog();
  }

  // Page 3: Product Detail (product.html)
  if (document.getElementById("product-detail-marker")) {
    initProductDetail();
  }

  // Page 4: Checkout Demo (bag.html)
  if (document.getElementById("checkout-marker")) {
    initCheckoutPage();
  }
});

// 7. Homepage Rendering
function initHomepage() {
  const homeGrid = document.querySelector(".featured-grid");
  if (!homeGrid) return;

  // Showcase 3 products
  const featured = PRODUCTS.slice(0, 3);
  homeGrid.innerHTML = "";
  featured.forEach(product => {
    const cardHTML = `
      <div class="product-card">
        <a href="product.html?id=${product.id}">
          <div class="product-image-container">
            <span class="product-tag">${product.tag}</span>
            <img src="${product.image}" alt="${product.name}" class="product-img">
          </div>
        </a>
        <div class="product-details">
          <div class="font-caption">${product.category.toUpperCase()}</div>
          <a href="product.html?id=${product.id}"><h3 class="product-title">${product.name}</h3></a>
          <div class="product-price">$${product.price.toLocaleString('en-US', {minimumFractionDigits: 2, maximumFractionDigits: 2})}</div>
        </div>
      </div>
    `;
    homeGrid.insertAdjacentHTML("beforeend", cardHTML);
  });
}

// 8. Shop Catalog Rendering, Filtering & Sorting
function initCatalog() {
  const catalogGrid = document.querySelector(".catalog-grid");
  const filterButtons = document.querySelectorAll(".filter-btn");
  const sortSelect = document.getElementById("sort-select");

  if (!catalogGrid) return;

  let currentCategory = "all";
  let currentSort = "default";

  function renderCatalog() {
    // 1. Filter
    let items = PRODUCTS;
    if (currentCategory !== "all") {
      items = PRODUCTS.filter(p => p.category === currentCategory);
    }

    // 2. Sort
    if (currentSort === "price-low") {
      items = [...items].sort((a, b) => a.price - b.price);
    } else if (currentSort === "price-high") {
      items = [...items].sort((a, b) => b.price - a.price);
    }

    // 3. Render
    catalogGrid.innerHTML = "";
    if (items.length === 0) {
      catalogGrid.innerHTML = `<div style="grid-column: 1/-1; text-align: center; padding: 40px; color: var(--color-secondary);">No items match this selection.</div>`;
      return;
    }

    items.forEach(product => {
      const cardHTML = `
        <div class="product-card">
          <a href="product.html?id=${product.id}">
            <div class="product-image-container">
              <span class="product-tag">${product.tag}</span>
              <img src="${product.image}" alt="${product.name}" class="product-img">
            </div>
          </a>
          <div class="product-details">
            <div class="font-caption">${product.category.toUpperCase()}</div>
            <a href="product.html?id=${product.id}"><h3 class="product-title">${product.name}</h3></a>
            <div class="product-price">$${product.price.toLocaleString('en-US', {minimumFractionDigits: 2, maximumFractionDigits: 2})}</div>
          </div>
        </div>
      `;
      catalogGrid.insertAdjacentHTML("beforeend", cardHTML);
    });
  }

  // Filter Click Listeners
  filterButtons.forEach(btn => {
    btn.addEventListener("click", () => {
      filterButtons.forEach(b => b.classList.remove("active"));
      btn.classList.add("active");
      currentCategory = btn.dataset.category;
      renderCatalog();
    });
  });

  // Sort Selector Listener
  if (sortSelect) {
    sortSelect.addEventListener("change", (e) => {
      currentSort = e.target.value;
      renderCatalog();
    });
  }

  // Initial render
  renderCatalog();
}

// 9. Product Details Viewer
function initProductDetail() {
  const urlParams = new URLSearchParams(window.location.search);
  const productId = urlParams.get("id") || "leather-bag"; // Default to bag
  const product = PRODUCTS.find(p => p.id === productId);

  if (!product) {
    // If invalid product, redirect to shop
    window.location.href = "shop.html";
    return;
  }

  // Populate dynamic textual information
  const titleEl = document.getElementById("product-detail-title");
  const priceEl = document.getElementById("product-detail-price");
  const descEl = document.getElementById("product-detail-description");
  const categoryEl = document.getElementById("product-detail-category");
  const breadcrumbEl = document.getElementById("product-detail-breadcrumb");
  const listEl = document.getElementById("product-detail-specs");
  
  if (titleEl) titleEl.textContent = product.name;
  if (priceEl) priceEl.textContent = `$${product.price.toLocaleString('en-US', {minimumFractionDigits: 2, maximumFractionDigits: 2})}`;
  if (descEl) descEl.textContent = product.description;
  if (categoryEl) categoryEl.textContent = product.category.toUpperCase();
  if (breadcrumbEl) breadcrumbEl.textContent = product.name;

  if (listEl) {
    listEl.innerHTML = "";
    product.details.forEach(detail => {
      listEl.insertAdjacentHTML("beforeend", `<li>${detail}</li>`);
    });
  }

  // Render Product Images & Thumbnails
  const mainImg = document.getElementById("product-detail-main-img");
  const thumbnailRow = document.getElementById("product-detail-thumbnails");

  if (mainImg) {
    mainImg.src = product.image;
    mainImg.alt = product.name;
  }

  if (thumbnailRow) {
    thumbnailRow.innerHTML = "";
    // Let's create 4 thumbnail variants (for illustration, we can use the same main image, or standard angles)
    const angles = ["Front View", "Side View", "Detail Cut", "Atmosphere"];
    angles.forEach((angle, idx) => {
      const activeClass = idx === 0 ? "active" : "";
      const thumbHTML = `
        <div class="thumbnail-item ${activeClass}" data-index="${idx}">
          <img src="${product.image}" alt="${product.name} - ${angle}">
        </div>
      `;
      thumbnailRow.insertAdjacentHTML("beforeend", thumbHTML);
    });

    const thumbs = thumbnailRow.querySelectorAll(".thumbnail-item");
    thumbs.forEach(thumb => {
      thumb.addEventListener("click", () => {
        thumbs.forEach(t => t.classList.remove("active"));
        thumb.classList.add("active");
        // In a real application, you'd change the main image URL to product.images[idx]
        // Here, we maintain the single high-fidelity image generated.
      });
    });
  }

  // Render Sizes Selector
  const sizeGrid = document.getElementById("product-detail-sizes");
  let selectedSize = null;

  if (sizeGrid) {
    sizeGrid.innerHTML = "";
    product.sizes.forEach(size => {
      const sizeBtn = document.createElement("button");
      sizeBtn.className = "size-btn";
      sizeBtn.textContent = size;
      sizeBtn.addEventListener("click", () => {
        sizeGrid.querySelectorAll(".size-btn").forEach(b => b.classList.remove("active"));
        sizeBtn.classList.add("active");
        selectedSize = size;
      });
      sizeGrid.appendChild(sizeBtn);
    });

    // Auto-select if there's only one size (e.g. "One Size")
    if (product.sizes.length === 1) {
      const singleBtn = sizeGrid.querySelector(".size-btn");
      singleBtn.classList.add("active");
      selectedSize = product.sizes[0];
    }
  }

  // Primary Action Button (Gold single CTA rule)
  const addBagBtn = document.getElementById("btn-add-to-bag");
  if (addBagBtn) {
    addBagBtn.addEventListener("click", () => {
      if (!selectedSize) {
        alert("Please select a size to proceed.");
        return;
      }
      addToBag(product.id, selectedSize);
    });
  }

  // Accordion Toggles
  const accordionTriggers = document.querySelectorAll(".accordion-trigger");
  accordionTriggers.forEach(trigger => {
    trigger.addEventListener("click", () => {
      const item = trigger.closest(".accordion-item");
      const isActive = item.classList.contains("active");

      // Close all first
      document.querySelectorAll(".accordion-item").forEach(i => i.classList.remove("active"));

      // Toggle current
      if (!isActive) {
        item.classList.add("active");
      }
    });
  });
}

// 10. Dedicated Checkout Page Initialization
function initCheckoutPage() {
  const promoBtn = document.getElementById("promo-apply-btn");
  if (promoBtn) {
    promoBtn.addEventListener("click", () => {
      const promoInput = document.getElementById("promo-input");
      if (promoInput && promoInput.value.trim().toUpperCase() === "PARIS20") {
        alert("Promo code applied: 20% discount simulated!");
      } else {
        alert("Invalid promo code.");
      }
    });
  }

  // Purchase Order Action (The single interaction driver on bag.html)
  const checkoutBtn = document.getElementById("checkout-proceed-btn");
  if (checkoutBtn) {
    checkoutBtn.addEventListener("click", () => {
      if (bag.length === 0) return;
      alert("Order simulation complete!\n\nThank you for choosing Maison de Luxe. Your order details have been saved.");
      bag = [];
      saveBag();
      window.location.href = "index.html";
    });
  }
}
