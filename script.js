/* ============================================================
   AL MASHOOQ — Main JavaScript
   Cart, Products, EmailJS, WhatsApp, Animations
   ============================================================ */

/* ----------------------------------------------------------
   EMAILJS CONFIG
   Setup: https://www.emailjs.com/
   1. Sign up free → Add Gmail service
   2. Create 2 templates: contact + order
   3. Copy your IDs below
   ---------------------------------------------------------- */
window.EMAILJS_PUBLIC_KEY       = 'demo_public_key';          // Replace with real key from emailjs.com
window.EMAILJS_SERVICE_ID       = 'demo_service_id';          // Replace with your Gmail Service ID
window.EMAILJS_CONTACT_TEMPLATE = 'demo_contact_template';    // Replace with Contact Template ID
window.EMAILJS_ORDER_TEMPLATE_ID= 'demo_order_template';      // Replace with Order Template ID

/* ----------------------------------------------------------
   PRODUCT DATABASE
   ---------------------------------------------------------- */
const PRODUCTS = [
  // ===== PREMIUM ATTARS =====
  {
    id: 1, name: 'Oudh Al Mashooq', price: 499,
    category: 'premium', categoryLabel: 'Premium Attar',
    scent: 'Oudh', emoji: '🌸',
    image: 'images/attar1.jpeg',
    description: 'A deep, soul-stirring fragrance with rich woody oudh undertones. Handcrafted for those who seek the finest traditional scents. Long-lasting and powerful — one drop lasts all day.',
    sizes: [{ label: '3ml', price: 499, costPrice: 190 }, { label: '6ml', price: 849, costPrice: 330 }, { label: '12ml', price: 1499, costPrice: 580 }],
    rating: 4.9, reviews: 128, inStock: true, featured: true, isNew: false
  },
  {
    id: 2, name: 'Rose Al Mashooq', price: 449,
    category: 'premium', categoryLabel: 'Premium Attar',
    scent: 'Rose', emoji: '🌹',
    image: 'images/attar2.jpeg',
    description: 'A soft, velvety rose blend crafted for elegance and grace. Inspired by the finest Taif roses, this attar is pure, natural, and deeply romantic.',
    sizes: [{ label: '3ml', price: 449, costPrice: 170 }, { label: '6ml', price: 749, costPrice: 290 }, { label: '12ml', price: 1349, costPrice: 520 }],
    rating: 4.8, reviews: 94, inStock: true, featured: true, isNew: false
  },
  {
    id: 3, name: 'Velvet Musk', price: 599,
    category: 'premium', categoryLabel: 'Premium Attar',
    scent: 'Musk', emoji: '✨',
    image: 'images/attar3.jpeg',
    description: 'Smooth and velvety with rich amber undertones. A sophisticated musk fragrance that leaves a luxurious trail wherever you go.',
    sizes: [{ label: '3ml', price: 599, costPrice: 220 }, { label: '6ml', price: 999, costPrice: 380 }, { label: '12ml', price: 1799, costPrice: 680 }],
    rating: 4.7, reviews: 76, inStock: true, featured: false, isNew: true
  },

  // ===== LUXURY ATTARS =====
  {
    id: 4, name: 'Amber Wood', price: 699,
    category: 'luxury', categoryLabel: 'Luxury Attar',
    scent: 'Amber', emoji: '💎',
    image: 'images/attar4.jpeg',
    description: 'An elegant and deeply sophisticated amber and wood fragrance for true luxury lovers. Rich, warm, and opulent — a statement of royalty.',
    sizes: [{ label: '3ml', price: 699, costPrice: 260 }, { label: '6ml', price: 1199, costPrice: 450 }, { label: '12ml', price: 2199, costPrice: 820 }],
    rating: 4.9, reviews: 112, inStock: true, featured: true, isNew: false
  },
  {
    id: 5, name: 'Sandal Essence', price: 549,
    category: 'luxury', categoryLabel: 'Luxury Attar',
    scent: 'Sandalwood', emoji: '🪵',
    image: 'images/attar5.jpeg',
    description: 'Classic Mysore-inspired sandalwood richness with a modern depth. Calming, earthy, and meditative — a timeless scent that never fades.',
    sizes: [{ label: '3ml', price: 549, costPrice: 200 }, { label: '6ml', price: 899, costPrice: 340 }, { label: '12ml', price: 1699, costPrice: 640 }],
    rating: 4.8, reviews: 88, inStock: true, featured: false, isNew: false
  },
  {
    id: 6, name: 'Royal Oud', price: 749,
    category: 'luxury', categoryLabel: 'Luxury Attar',
    scent: 'Oud', emoji: '👑',
    image: 'images/attar6.jpeg',
    description: 'A blend of authentic Royal Oud with oriental spice notes. Bold, commanding, and unforgettable — fit for kings.',
    sizes: [{ label: '3ml', price: 749, costPrice: 280 }, { label: '6ml', price: 1299, costPrice: 490 }, { label: '12ml', price: 2399, costPrice: 900 }],
    rating: 5.0, reviews: 65, inStock: true, featured: true, isNew: false
  },
  {
    id: 7, name: 'Black Musk', price: 599,
    category: 'luxury', categoryLabel: 'Luxury Attar',
    scent: 'Musk', emoji: '🖤',
    image: 'images/attar7.jpeg',
    description: 'A strong, mysterious dark musk with hints of leather and spice. For bold personalities who leave an unforgettable impression.',
    sizes: [{ label: '3ml', price: 599, costPrice: 220 }, { label: '6ml', price: 999, costPrice: 380 }, { label: '12ml', price: 1799, costPrice: 680 }],
    rating: 4.6, reviews: 54, inStock: true, featured: false, isNew: true
  },
  {
    id: 8, name: 'Zahra Bloom', price: 649,
    category: 'luxury', categoryLabel: 'Luxury Attar',
    scent: 'Floral', emoji: '🌺',
    image: 'images/attar8.jpeg',
    description: 'A royal bouquet of Arabian roses and white jasmine. Light, feminine, and breathtakingly elegant — perfect for special occasions.',
    sizes: [{ label: '3ml', price: 649, costPrice: 240 }, { label: '6ml', price: 1099, costPrice: 420 }, { label: '12ml', price: 1999, costPrice: 760 }],
    rating: 4.8, reviews: 72, inStock: true, featured: false, isNew: false
  },

  // ===== BUDGET-FRIENDLY =====
  {
    id: 9, name: 'Jasmine Soul', price: 399,
    category: 'budget', categoryLabel: 'Budget-Friendly',
    scent: 'Jasmine', emoji: '🌼',
    image: 'images/attar9.jpeg',
    description: 'Light, refreshing pure jasmine — perfect for daily wear. Affordable luxury that brightens your mood all day long.',
    sizes: [{ label: '3ml', price: 399, costPrice: 150 }, { label: '6ml', price: 649, costPrice: 250 }, { label: '12ml', price: 1149, costPrice: 440 }],
    rating: 4.6, reviews: 143, inStock: true, featured: false, isNew: false
  },
  {
    id: 10, name: 'Heaven Dew', price: 449,
    category: 'budget', categoryLabel: 'Budget-Friendly',
    scent: 'Aqua', emoji: '💧',
    image: 'images/attar10.jpeg',
    description: 'Cool, fresh aquatic fragrance for all occasions. Energising and clean — like a morning breeze from the mountains of Kashmir.',
    sizes: [{ label: '3ml', price: 449, costPrice: 170 }, { label: '6ml', price: 749, costPrice: 290 }, { label: '12ml', price: 1299, costPrice: 500 }],
    rating: 4.5, reviews: 98, inStock: true, featured: false, isNew: false
  },
  {
    id: 13, name: 'Citrus Glow', price: 379,
    category: 'budget', categoryLabel: 'Budget-Friendly',
    scent: 'Citrus', emoji: '🍋',
    image: 'images/attar13.jpeg',
    description: 'A zesty, fresh citrus blend with uplifting tangy notes. Perfect everyday attar that keeps you feeling fresh and confident.',
    sizes: [{ label: '3ml', price: 379, costPrice: 140 }, { label: '6ml', price: 629, costPrice: 240 }, { label: '12ml', price: 1099, costPrice: 420 }],
    rating: 4.5, reviews: 87, inStock: true, featured: false, isNew: false
  },
  {
    id: 14, name: 'Musk Breeze', price: 429,
    category: 'budget', categoryLabel: 'Budget-Friendly',
    scent: 'Musk', emoji: '🌬️',
    image: 'images/attar14.jpeg',
    description: 'A mild, clean musk with a crisp finish. Subtle yet noticeable — the ideal companion for your everyday routine.',
    sizes: [{ label: '3ml', price: 429, costPrice: 160 }, { label: '6ml', price: 699, costPrice: 270 }, { label: '12ml', price: 1249, costPrice: 480 }],
    rating: 4.4, reviews: 61, inStock: true, featured: false, isNew: false
  },

  // ===== KEFFIYEH COLLECTION =====
  {
    id: 11, name: 'Royal Bakhoor', price: 749,
    category: 'keffiyeh', categoryLabel: 'Keffiyeh Collection',
    scent: 'Bakhoor', emoji: '🕌',
    image: 'images/attar11.jpeg',
    description: 'A traditional Arabian Bakhoor fragrance — rich in culture, heritage, and depth. A scent that takes you straight to the heart of Arabia.',
    sizes: [{ label: '3ml', price: 749, costPrice: 280 }, { label: '6ml', price: 1299, costPrice: 490 }, { label: '12ml', price: 2399, costPrice: 900 }],
    rating: 4.9, reviews: 58, inStock: true, featured: true, isNew: false
  },
  {
    id: 12, name: 'Zafran Musk', price: 679,
    category: 'keffiyeh', categoryLabel: 'Keffiyeh Collection',
    scent: 'Saffron', emoji: '🌾',
    image: 'images/attar12.jpeg',
    description: 'A luxurious blend of rare saffron and warm musk. Opulent, precious, and deeply aromatic — the fragrance of royalty and tradition.',
    sizes: [{ label: '3ml', price: 679, costPrice: 250 }, { label: '6ml', price: 1149, costPrice: 440 }, { label: '12ml', price: 2099, costPrice: 800 }],
    rating: 4.8, reviews: 44, inStock: true, featured: false, isNew: false
  },
  {
    id: 15, name: 'White Oud', price: 799,
    category: 'keffiyeh', categoryLabel: 'Keffiyeh Collection',
    scent: 'Oud', emoji: '🤍',
    image: 'images/attar15.jpeg',
    description: 'Premium white oud with a spiritual and meditative depth. Clean, pure, and profound — a fragrance for the soul.',
    sizes: [{ label: '3ml', price: 799, costPrice: 300 }, { label: '6ml', price: 1399, costPrice: 530 }, { label: '12ml', price: 2599, costPrice: 980 }],
    rating: 5.0, reviews: 37, inStock: true, featured: false, isNew: true
  },
  {
    id: 16, name: 'Arabian Soul', price: 699,
    category: 'keffiyeh', categoryLabel: 'Keffiyeh Collection',
    scent: 'Woody', emoji: '🌙',
    image: 'images/attar16.jpeg',
    description: 'A heritage fragrance deeply inspired by Arabian roots and Kashmiri tradition. Warm, woody, and timeless.',
    sizes: [{ label: '3ml', price: 699, costPrice: 260 }, { label: '6ml', price: 1199, costPrice: 450 }, { label: '12ml', price: 2199, costPrice: 820 }],
    rating: 4.7, reviews: 51, inStock: true, featured: false, isNew: false
  }
];

/* ----------------------------------------------------------
   CART MANAGER
   ---------------------------------------------------------- */
const Cart = {
  _key: 'alm_cart',

  getItems() {
    return JSON.parse(localStorage.getItem(this._key) || '[]');
  },

  save(items) {
    localStorage.setItem(this._key, JSON.stringify(items));
    this.updateBadge();
  },

  add(productId, sizeLabel, sizePrice, qty = 1) {
    const items = this.getItems();
    const product = PRODUCTS.find(p => p.id === productId);
    if (!product) return;

    const existingIdx = items.findIndex(
      i => i.productId === productId && i.size === sizeLabel
    );

    if (existingIdx > -1) {
      items[existingIdx].qty += qty;
    } else {
      items.push({
        productId,
        name:     product.name,
        size:     sizeLabel,
        price:    sizePrice,
        emoji:    product.emoji,
        image:    product.image,
        category: product.categoryLabel,
        qty
      });
    }

    this.save(items);
    showToast(`${product.name} added to cart! 🛒`, 'success');
  },

  remove(index) {
    const items = this.getItems();
    items.splice(index, 1);
    this.save(items);
  },

  updateQty(index, qty) {
    const items = this.getItems();
    if (qty < 1) { this.remove(index); return; }
    items[index].qty = qty;
    this.save(items);
  },

  clear() {
    localStorage.removeItem(this._key);
    this.updateBadge();
  },

  getCount() {
    return this.getItems().reduce((sum, i) => sum + i.qty, 0);
  },

  getSubtotal() {
    return this.getItems().reduce((sum, i) => sum + (i.price * i.qty), 0);
  },

  updateBadge() {
    const count = this.getCount();
    document.querySelectorAll('.cart-badge').forEach(el => {
      el.textContent = count;
      el.style.display = count > 0 ? 'flex' : 'none';
    });
  }
};

/* ----------------------------------------------------------
   TOAST NOTIFICATION
   ---------------------------------------------------------- */
function showToast(message, type = 'default') {
  let container = document.querySelector('.toast-container');
  if (!container) {
    container = document.createElement('div');
    container.className = 'toast-container';
    document.body.appendChild(container);
  }

  const icons = { success: '✅', error: '❌', default: 'ℹ️' };
  const toast = document.createElement('div');
  toast.className = `toast ${type}`;
  toast.innerHTML = `<span>${icons[type] || icons.default}</span> ${message}`;
  container.appendChild(toast);

  setTimeout(() => {
    toast.style.opacity = '0';
    toast.style.transform = 'translateX(40px)';
    toast.style.transition = '0.3s ease';
    setTimeout(() => toast.remove(), 300);
  }, 3000);
}

/* ----------------------------------------------------------
   WHATSAPP ORDER
   ---------------------------------------------------------- */
function orderViaWhatsApp(product, size, qty, price) {
  const msg =
    `Assalamu Alaikum Al Mashooq! 🌸\n\n` +
    `I want to place an order:\n\n` +
    `*Product:* ${product.name}\n` +
    `*Size:* ${size}\n` +
    `*Quantity:* ${qty}\n` +
    `*Price:* ₹${price * qty}\n\n` +
    `Please confirm availability and delivery details.\n\n` +
    `Name: ___________\n` +
    `Address: ___________\n` +
    `Pincode: ___________`;

  const url = `https://wa.me/919149459286?text=${encodeURIComponent(msg)}`;
  window.open(url, '_blank');
}

function whatsAppCartOrder() {
  const items = Cart.getItems();
  if (!items.length) return;

  const itemLines = items.map(i =>
    `• ${i.name} (${i.size}) x${i.qty} = ₹${i.price * i.qty}`
  ).join('\n');

  const msg =
    `Assalamu Alaikum Al Mashooq! 🌸\n\n` +
    `I want to place a cart order:\n\n` +
    `${itemLines}\n\n` +
    `*Total: ₹${Cart.getSubtotal()}*\n\n` +
    `Name: ___________\n` +
    `Address: ___________\n` +
    `Pincode: ___________`;

  window.open(`https://wa.me/919149459286?text=${encodeURIComponent(msg)}`, '_blank');
}

/* ----------------------------------------------------------
   EMAILJS — CONTACT FORM
   ---------------------------------------------------------- */
function initEmailJS() {
  if (typeof emailjs !== 'undefined' && window.EMAILJS_PUBLIC_KEY !== 'YOUR_PUBLIC_KEY') {
    emailjs.init(window.EMAILJS_PUBLIC_KEY);
  }
}

function handleContactForm(formEl) {
  if (!formEl) return;

  formEl.addEventListener('submit', async function (e) {
    e.preventDefault();
    const btn = formEl.querySelector('button[type="submit"]');
    const origText = btn.innerHTML;
    btn.innerHTML = '<i class="fas fa-spinner fa-spin"></i> Sending...';
    btn.disabled = true;

    const params = {
      from_name:    formEl.querySelector('#contact-name')?.value || '',
      from_email:   formEl.querySelector('#contact-email')?.value || '',
      from_phone:   formEl.querySelector('#contact-phone')?.value || '',
      message:      formEl.querySelector('#contact-message')?.value || '',
      to_email:     'razia27sajad2003@gmail.com',
      reply_to:     formEl.querySelector('#contact-email')?.value || ''
    };

    try {
      if (typeof emailjs !== 'undefined' && window.EMAILJS_SERVICE_ID !== 'YOUR_SERVICE_ID') {
        await emailjs.send(
          window.EMAILJS_SERVICE_ID,
          window.EMAILJS_CONTACT_TEMPLATE,
          params
        );
      } else {
        // Fallback: open mailto
        const subject = `New enquiry from ${params.from_name}`;
        const body = `Name: ${params.from_name}\nEmail: ${params.from_email}\nPhone: ${params.from_phone}\n\nMessage:\n${params.message}`;
        window.location.href = `mailto:razia27sajad2003@gmail.com?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
      }

      showToast('Message sent! We\'ll reply within 24 hours. 😊', 'success');
      formEl.reset();
    } catch (err) {
      console.error('Email error:', err);
      showToast('Could not send. Please WhatsApp us directly.', 'error');
    } finally {
      btn.innerHTML = origText;
      btn.disabled = false;
    }
  });
}

/* ----------------------------------------------------------
   PRODUCT CARD RENDERER
   ---------------------------------------------------------- */
function renderProductCard(product) {
  const badgeHtml = product.isNew
    ? `<span class="product-badge">New</span>`
    : product.featured
    ? `<span class="product-badge">Featured</span>`
    : '';

  const stars = '★'.repeat(Math.floor(product.rating)) + (product.rating % 1 >= 0.5 ? '½' : '');

  return `
    <div class="product-card fade-in" data-id="${product.id}">
      <a href="product.html?id=${product.id}">
        <div class="product-card-img">
          <img src="${product.image}" alt="${product.name}"
            onerror="this.style.display='none';this.nextElementSibling.style.display='flex'">
          <div class="product-img-placeholder" style="display:none">
            <span>${product.emoji}</span>
          </div>
          ${badgeHtml}
        </div>
      </a>
      <div class="product-card-body">
        <p class="product-category">${product.categoryLabel}</p>
        <a href="product.html?id=${product.id}">
          <h3 class="product-name">${product.name}</h3>
        </a>
        <p class="product-scent">${product.scent} Attar</p>
        <div class="product-price-row">
          <span class="product-price">₹${product.sizes[0].price}</span>
          <span class="product-rating">
            <i class="fas fa-star"></i> ${product.rating} (${product.reviews})
          </span>
        </div>
        <button class="add-to-cart-quick" onclick="quickAddToCart(${product.id}, event)">
          <i class="fas fa-shopping-bag"></i> Add to Cart
        </button>
      </div>
    </div>
  `;
}

function quickAddToCart(productId, e) {
  e.preventDefault();
  e.stopPropagation();
  const product = PRODUCTS.find(p => p.id === productId);
  if (!product) return;
  Cart.add(productId, product.sizes[0].label, product.sizes[0].price, 1);
}

/* ----------------------------------------------------------
   SCROLL ANIMATIONS
   ---------------------------------------------------------- */
function initScrollAnimations() {
  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('visible');
      }
    });
  }, { threshold: 0.1, rootMargin: '0px 0px -50px 0px' });

  document.querySelectorAll('.fade-in').forEach(el => observer.observe(el));
}

/* ----------------------------------------------------------
   NAVBAR
   ---------------------------------------------------------- */
function initNavbar() {
  // Scroll effect
  window.addEventListener('scroll', () => {
    const navbar = document.querySelector('.navbar');
    if (navbar) {
      navbar.classList.toggle('scrolled', window.scrollY > 60);
    }
  });

  // Hamburger menu
  const hamburger = document.getElementById('hamburger');
  const mobileNav = document.getElementById('mobileNav');
  if (hamburger && mobileNav) {
    hamburger.addEventListener('click', () => {
      hamburger.classList.toggle('open');
      mobileNav.classList.toggle('open');
    });
    // Close on link click
    mobileNav.querySelectorAll('a').forEach(link => {
      link.addEventListener('click', () => {
        hamburger.classList.remove('open');
        mobileNav.classList.remove('open');
      });
    });
  }

  // Active link highlight
  const currentPage = window.location.pathname.split('/').pop() || 'index.html';
  document.querySelectorAll('.nav-links a, .mobile-nav a').forEach(link => {
    const href = link.getAttribute('href');
    if (href && href.includes(currentPage.replace('.html', ''))) {
      link.classList.add('active');
    }
  });

  // Cart badge
  Cart.updateBadge();
}

/* ----------------------------------------------------------
   PAGE: HOMEPAGE
   ---------------------------------------------------------- */
function initHomePage() {
  // Featured products
  const grid = document.getElementById('featuredGrid');
  if (grid) {
    const featured = PRODUCTS.filter(p => p.featured).slice(0, 6);
    grid.innerHTML = featured.map(renderProductCard).join('');
    initScrollAnimations();
  }

  // Contact form
  handleContactForm(document.getElementById('contactForm'));
}

/* ----------------------------------------------------------
   PAGE: SHOP
   ---------------------------------------------------------- */
function initShopPage() {
  let filtered = [...PRODUCTS];
  let sortBy   = 'default';

  const grid       = document.getElementById('shopGrid');
  const countEl    = document.getElementById('resultsCount');
  const sortSelect = document.getElementById('sortSelect');
  const filterToggle = document.getElementById('filterToggleBtn');
  const filterSidebar = document.getElementById('filterSidebar');
  const priceMax   = document.getElementById('priceMax');
  const priceDisplay = document.getElementById('priceDisplay');

  function renderGrid() {
    if (!grid) return;
    if (!filtered.length) {
      grid.innerHTML = `<div style="grid-column:1/-1;text-align:center;color:var(--muted);padding:60px 0;">
        <i class="fas fa-search" style="font-size:48px;color:var(--border);display:block;margin-bottom:16px;"></i>
        No products match your filters.
      </div>`;
    } else {
      grid.innerHTML = filtered.map(renderProductCard).join('');
      initScrollAnimations();
    }
    if (countEl) countEl.textContent = filtered.length;
  }

  function applyFilters() {
    const checkedCats = [...document.querySelectorAll('.cat-filter:checked')].map(c => c.value);
    const maxPrice    = parseInt(priceMax?.value || 9999);

    filtered = PRODUCTS.filter(p => {
      const catOk   = !checkedCats.length || checkedCats.includes(p.category);
      const priceOk = p.sizes[0].price <= maxPrice;
      return catOk && priceOk;
    });

    // Sort
    if (sortBy === 'price-asc')  filtered.sort((a, b) => a.price - b.price);
    if (sortBy === 'price-desc') filtered.sort((a, b) => b.price - a.price);
    if (sortBy === 'rating')     filtered.sort((a, b) => b.rating - a.rating);
    if (sortBy === 'newest')     filtered.sort((a, b) => b.isNew - a.isNew);

    renderGrid();
  }

  // Events
  document.querySelectorAll('.cat-filter').forEach(cb => cb.addEventListener('change', applyFilters));

  if (priceMax && priceDisplay) {
    priceMax.addEventListener('input', () => {
      priceDisplay.textContent = '₹' + priceMax.value;
      applyFilters();
    });
  }

  if (sortSelect) {
    sortSelect.addEventListener('change', () => { sortBy = sortSelect.value; applyFilters(); });
  }

  if (filterToggle && filterSidebar) {
    filterToggle.addEventListener('click', () => {
      filterSidebar.classList.toggle('mobile-open');
    });
  }

  applyFilters();
}

/* ----------------------------------------------------------
   PAGE: PRODUCT DETAIL
   ---------------------------------------------------------- */
function initProductPage() {
  const params    = new URLSearchParams(window.location.search);
  const productId = parseInt(params.get('id'));
  const product   = PRODUCTS.find(p => p.id === productId);

  if (!product) {
    document.getElementById('productDetailContent').innerHTML =
      `<div style="text-align:center;padding:60px;color:var(--muted)">
        <h2>Product not found</h2>
        <a href="shop.html" class="btn btn-primary" style="margin-top:24px">← Back to Shop</a>
      </div>`;
    return;
  }

  // Update page title
  document.title = `${product.name} — Al Mashooq`;

  let selectedSize   = product.sizes[0];
  let selectedQty    = 1;

  function updatePriceDisplay() {
    const el = document.getElementById('displayPrice');
    if (el) el.textContent = '₹' + (selectedSize.price * selectedQty);
  }

  // Render
  const content = document.getElementById('productDetailContent');
  if (content) {
    content.innerHTML = `
      <div class="product-detail-grid">
        <div class="product-gallery">
          <div class="product-main-img">
            <img id="mainProductImg" src="${product.image}" alt="${product.name}"
              onerror="this.style.display='none';document.getElementById('imgPlaceholder').style.display='flex'">
            <div class="img-placeholder" id="imgPlaceholder" style="display:none;font-size:120px;height:100%;align-items:center;justify-content:center;">
              ${product.emoji}
            </div>
          </div>
        </div>

        <div class="product-info-panel">
          <p class="product-category">${product.categoryLabel}</p>
          <h1>${product.name}</h1>

          <div class="product-meta-row">
            <div class="product-stars">
              ${'<i class="fas fa-star"></i>'.repeat(Math.floor(product.rating))}
            </div>
            <span class="product-reviews-count">${product.rating} · ${product.reviews} reviews</span>
            <span class="product-scent-tag">${product.scent}</span>
          </div>

          <p class="product-desc">${product.description}</p>

          <div class="product-price-display" id="displayPrice">₹${product.sizes[0].price}</div>

          <div class="size-selector">
            <label>Select Size</label>
            <div class="size-options" id="sizeOptions">
              ${product.sizes.map((s, i) => `
                <button class="size-btn ${i === 0 ? 'selected' : ''}"
                  data-price="${s.price}" data-label="${s.label}"
                  onclick="selectSize(this, '${s.label}', ${s.price})">
                  ${s.label} — ₹${s.price}
                </button>
              `).join('')}
            </div>
          </div>

          <div class="quantity-selector">
            <span class="qty-label">Qty</span>
            <button class="qty-btn" onclick="changeQty(-1)">−</button>
            <input class="qty-input" id="qtyInput" type="number" value="1" min="1" max="20"
              onchange="selectedQty=parseInt(this.value)||1;updatePriceDisplay()">
            <button class="qty-btn" onclick="changeQty(1)">+</button>
          </div>

          <div class="product-cta-row">
            <button class="btn btn-primary" onclick="addToCartDetail()">
              <i class="fas fa-shopping-bag"></i> Add to Cart
            </button>
            <button class="btn btn-outline" onclick="buyNowDetail()">
              <i class="fas fa-bolt"></i> Buy Now
            </button>
            <button class="btn btn-whatsapp" onclick="whatsAppDetail()">
              <i class="fab fa-whatsapp"></i> WhatsApp
            </button>
          </div>

          <div class="product-features">
            <div class="feature-item"><i class="fas fa-check-circle"></i> 100% Pure & Natural Attar</div>
            <div class="feature-item"><i class="fas fa-check-circle"></i> Alcohol-Free Formula</div>
            <div class="feature-item"><i class="fas fa-check-circle"></i> Long-Lasting (8–12 hours)</div>
            <div class="feature-item"><i class="fas fa-truck"></i> Free Delivery on orders above ₹599</div>
            <div class="feature-item"><i class="fas fa-shield-alt"></i> Genuine Quality Guarantee</div>
          </div>
        </div>
      </div>
    `;

    // Expose helpers to window scope for inline handlers
    window.selectSize = function(btn, label, price) {
      document.querySelectorAll('.size-btn').forEach(b => b.classList.remove('selected'));
      btn.classList.add('selected');
      selectedSize = { label, price };
      updatePriceDisplay();
    };

    window.changeQty = function(delta) {
      const input = document.getElementById('qtyInput');
      const newQty = Math.max(1, Math.min(20, (parseInt(input.value) || 1) + delta));
      input.value = newQty;
      selectedQty = newQty;
      updatePriceDisplay();
    };

    window.addToCartDetail = function() {
      Cart.add(product.id, selectedSize.label, selectedSize.price, selectedQty);
    };

    window.buyNowDetail = function() {
      // Check if this exact product+size is already in cart
      const items = Cart.getItems();
      const alreadyInCart = items.find(
        i => i.productId === product.id && i.size === selectedSize.label
      );
      // Only add if not already present — avoids duplicate when user clicks
      // "Add to Cart" first and then "Buy Now"
      if (!alreadyInCart) {
        Cart.add(product.id, selectedSize.label, selectedSize.price, selectedQty);
      }
      window.location.href = 'cart.html';
    };

    window.whatsAppDetail = function() {
      orderViaWhatsApp(product, selectedSize.label, selectedQty, selectedSize.price);
    };

    window.updatePriceDisplay = updatePriceDisplay;
  }

  // Related products
  const relatedContainer = document.getElementById('relatedGrid');
  if (relatedContainer) {
    const related = PRODUCTS
      .filter(p => p.category === product.category && p.id !== product.id)
      .slice(0, 4);
    relatedContainer.innerHTML = related.map(renderProductCard).join('');
  }

  initScrollAnimations();
}

/* ----------------------------------------------------------
   PAGE: CART
   ---------------------------------------------------------- */
function initCartPage() {
  renderCart();
}

function renderCart() {
  const items     = Cart.getItems();
  const listEl    = document.getElementById('cartItemsList');
  const summaryEl = document.getElementById('orderSummary');
  const emptyEl   = document.getElementById('cartEmpty');
  const checkoutEl= document.getElementById('checkoutSection');

  if (!items.length) {
    if (listEl)     listEl.innerHTML = '';
    if (emptyEl)    emptyEl.classList.remove('hidden');
    if (checkoutEl) checkoutEl.classList.add('hidden');
    if (summaryEl)  summaryEl.classList.add('hidden');
    return;
  }

  if (emptyEl)    emptyEl.classList.add('hidden');
  if (checkoutEl) checkoutEl.classList.remove('hidden');
  if (summaryEl)  summaryEl.classList.remove('hidden');

  if (listEl) {
    listEl.innerHTML = items.map((item, idx) => `
      <div class="cart-item" id="cartItem${idx}">
        <div class="cart-item-img">
          <img src="${item.image}" alt="${item.name}"
            onerror="this.style.display='none';this.nextElementSibling.style.display='flex'">
          <div class="img-placeholder" style="display:none">${item.emoji}</div>
        </div>
        <div class="cart-item-info">
          <div class="cart-item-name">${item.name}</div>
          <div class="cart-item-meta">${item.category} · ${item.size}</div>
          <div class="cart-item-qty-row">
            <button class="cart-qty-btn" onclick="cartUpdateQty(${idx}, ${item.qty - 1})">−</button>
            <span class="cart-qty-value">${item.qty}</span>
            <button class="cart-qty-btn" onclick="cartUpdateQty(${idx}, ${item.qty + 1})">+</button>
          </div>
        </div>
        <div class="cart-item-price">
          <span class="price">₹${item.price * item.qty}</span>
          <button class="cart-remove-btn" onclick="cartRemove(${idx})" title="Remove">
            <i class="fas fa-trash-alt"></i>
          </button>
        </div>
      </div>
    `).join('');
  }

  // Summary
  const subtotal  = Cart.getSubtotal();
  const shipping  = subtotal >= 599 ? 0 : 49;
  const total     = subtotal + shipping;

  if (summaryEl) {
    document.getElementById('summarySubtotal').textContent = '₹' + subtotal;
    document.getElementById('summaryShipping').textContent = shipping === 0 ? 'FREE' : '₹' + shipping;
    document.getElementById('summaryTotal').textContent   = '₹' + total;
  }

  // Store total for Razorpay
  window._cartTotal = total;
}

window.cartUpdateQty = function(idx, qty) {
  Cart.updateQty(idx, qty);
  renderCart();
};

window.cartRemove = function(idx) {
  Cart.remove(idx);
  renderCart();
  showToast('Item removed from cart.', 'default');
};

window.clearCart = function() {
  if (confirm('Clear all items from cart?')) {
    Cart.clear();
    renderCart();
  }
};

window.proceedToPayment = function() {
  const name    = document.getElementById('cust-name')?.value.trim();
  const phone   = document.getElementById('cust-phone')?.value.trim();
  const address = document.getElementById('cust-address')?.value.trim();
  const pincode = document.getElementById('cust-pincode')?.value.trim();
  const email   = document.getElementById('cust-email')?.value.trim();

  if (!name || !phone || !address || !pincode) {
    showToast('Please fill in all delivery details.', 'error');
    document.getElementById('checkoutSection')?.scrollIntoView({ behavior: 'smooth' });
    return;
  }

  if (!/^[6-9]\d{9}$/.test(phone)) {
    showToast('Please enter a valid 10-digit mobile number.', 'error');
    return;
  }

  const orderData = {
    name, phone, address, pincode, email,
    amount: window._cartTotal || Cart.getSubtotal(),
    items:  Cart.getItems()
  };

  const btn = document.getElementById('payBtn');
  if (btn) { btn.innerHTML = '<i class="fas fa-spinner fa-spin"></i> Opening Payment...'; btn.disabled = true; }

  initRazorpay(
    orderData,
    (order) => {
      window.location.href = 'order-success.html';
    },
    () => {
      if (btn) { btn.innerHTML = '<i class="fas fa-lock"></i> Pay Securely with Razorpay'; btn.disabled = false; }
    }
  );
};

window.orderWhatsAppCart = function() {
  whatsAppCartOrder();
};

/* ----------------------------------------------------------
   PAGE: ORDER SUCCESS
   ---------------------------------------------------------- */
function initSuccessPage() {
  const order = JSON.parse(localStorage.getItem('alm_last_order') || 'null');
  const idEl  = document.getElementById('displayOrderId');
  const amtEl = document.getElementById('displayOrderAmount');
  const dateEl= document.getElementById('displayOrderDate');

  if (order) {
    if (idEl)   idEl.textContent  = order.orderId || order.paymentId || 'Processing...';
    if (amtEl)  amtEl.textContent = '₹' + order.amount;
    if (dateEl) dateEl.textContent = new Date(order.timestamp).toLocaleString('en-IN');
  }
}

/* ----------------------------------------------------------
   BOOT
   ---------------------------------------------------------- */
document.addEventListener('DOMContentLoaded', () => {
  initEmailJS();
  initNavbar();
  initScrollAnimations();
  Cart.updateBadge();

  const page = document.body.dataset.page;
  if (page === 'home')    initHomePage();
  if (page === 'shop')    initShopPage();
  if (page === 'product') initProductPage();
  if (page === 'cart')    initCartPage();
  if (page === 'success') initSuccessPage();
});
