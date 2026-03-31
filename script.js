/**
 * LUMIÈRE — Luxury Fashion E-Commerce
 * script.js — Full interactive functionality
 * HCI Principles: feedback, error prevention, user control
 * © 2026 Sadam Hussain
 */

'use strict';

/* ====================================================
   1. PRODUCT DATA
   ==================================================== */
const PRODUCTS = [
  {
    id: 1,
    name: "Midnight Satin Gown",
    category: "evening",
    price: 349,
    originalPrice: 420,
    badge: "Sale",
    description: "Sculpted satin with a plunging back. Perfect for galas and black-tie events.",
    image: "https://rjspret.com/cdn/shop/products/Saaz.jpg?v=1682966405",
    alt: "Elegant midnight satin evening gown"
  },
  {
    id: 2,
    name: "Ivory Lace Midi",
    category: "formal",
    price: 289,
    badge: "New",
    description: "Delicate French lace midi dress with fluted hem and subtle shimmer.",
    image: "https://images.unsplash.com/photo-1595777457583-95e059d581b8?w=600&auto=format&fit=crop&q=80",
    alt: "Ivory lace formal midi dress"
  },
  {
    id: 3,
    name: "Blush Wrap Dress",
    category: "casual",
    price: 185,
    description: "Effortlessly flattering wrap silhouette in blush viscose. Day-to-night versatility.",
    image: "https://www.nameerabyfarooq.com/cdn/shop/products/BlackTraditionalPakistaniDressforGirls2022_620x.jpg?v=1640803272",
    alt: "Blush pink wrap dress"
  },
  {
    id: 4,
    name: "Aegean Blue Sundress",
    category: "summer",
    price: 145,
    badge: "Bestseller",
    description: "Lightweight cotton-linen blend with hand-embroidered neckline. Sun-kissed perfection.",
    image: "https://assets.myntassets.com/dpr_1.5,q_30,w_400,c_limit,fl_progressive/assets/images/2024/OCTOBER/21/6yluxQL3_d01b23632c1c409ba30c65d6ecb9ca15.jpg",
    alt: "Aegean blue summer sundress"
  },
  {
    id: 5,
    name: "Noir Crepe Sheath",
    category: "formal",
    price: 265,
    description: "Architectural crepe sheath with structured shoulders. Power dressing at its finest.",
    image: "https://ellena.pk/cdn/shop/files/5G1-80-349Y.webp?v=1737983127",
    alt: "Black crepe formal sheath dress"
  },
  {
    id: 6,
    name: "Rose Garden Maxi",
    category: "summer",
    price: 215,
    originalPrice: 260,
    badge: "Sale",
    description: "Fluid chiffon maxi with an all-over floral print. Romantic and resort-ready.",
    image: "https://img.drz.lazcdn.com/static/pk/p/2c216ba021f6e5d89a3b47f132764480.jpg_720x720q80.jpg",
    alt: "Rose garden floral maxi dress"
  },
  {
    id: 7,
    name: "Champagne Slip Dress",
    category: "evening",
    price: 299,
    badge: "New",
    description: "Liquid satin slip with spaghetti straps and a bias-cut silhouette. Simply luminous.",
    image: "https://assets.myntassets.com/dpr_1.5,q_30,w_400,c_limit,fl_progressive/assets/images/2024/OCTOBER/21/6yluxQL3_d01b23632c1c409ba30c65d6ecb9ca15.jpg",
    alt: "Champagne satin slip dress"
  },
  {
    id: 8,
    name: "Terracotta Linen Shift",
    category: "casual",
    price: 155,
    description: "Relaxed linen shift in earthy terracotta. Effortlessly minimal, beautifully crafted.",
    image: "https://m.media-amazon.com/images/I/61jQGZBXUmL._AC_UY1100_.jpg",
    alt: "Terracotta linen casual shift dress"
  }
];

/* ====================================================
   2. STATE
   ==================================================== */
let cart      = JSON.parse(localStorage.getItem('lumiere_cart') || '[]');
let activeFilter = 'all';
let searchTerm   = '';

/* ====================================================
   3. UTILITY HELPERS
   ==================================================== */
/** Format price to $xxx.xx */
const fmt = n => `$${Number(n).toFixed(2)}`;

/** Debounce function for search */
function debounce(fn, ms) {
  let t;
  return (...args) => { clearTimeout(t); t = setTimeout(() => fn(...args), ms); };
}

/** Generate a short random order reference */
function orderRef() {
  return 'LM-' + Math.random().toString(36).substring(2,8).toUpperCase();
}

/* ====================================================
   4. TOAST NOTIFICATION
   ==================================================== */
let toastTimer;
function showToast(message, type = 'info') {
  const toast = document.getElementById('toast');
  toast.textContent = message;
  toast.className = `toast show ${type}`;
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => {
    toast.classList.remove('show');
  }, 3200);
}

/* ====================================================
   5. NAVBAR
   ==================================================== */
(function initNavbar() {
  const navbar    = document.getElementById('navbar');
  const navToggle = document.getElementById('navToggle');
  const navMenu   = document.getElementById('navMenu');
  const navLinks  = document.querySelectorAll('.nav-link');

  // Sticky scroll effect
  window.addEventListener('scroll', () => {
    navbar.classList.toggle('scrolled', window.scrollY > 20);
    // Also close mobile menu on scroll (better UX)
    if (navMenu.classList.contains('open')) closeMenu();
  }, { passive: true });

  function openMenu() {
    navMenu.classList.add('open');
    navToggle.classList.add('open');
    navToggle.setAttribute('aria-expanded', 'true');
    navMenu.setAttribute('aria-hidden', 'false');
    document.body.style.overflow = 'hidden'; // prevent body scroll when menu open
  }

  function closeMenu() {
    navMenu.classList.remove('open');
    navToggle.classList.remove('open');
    navToggle.setAttribute('aria-expanded', 'false');
    navMenu.setAttribute('aria-hidden', 'true');
    document.body.style.overflow = '';
  }

  // Hamburger toggle
  navToggle.addEventListener('click', (e) => {
    e.stopPropagation();
    navMenu.classList.contains('open') ? closeMenu() : openMenu();
  });

  // Close when a nav link is clicked
  navLinks.forEach(link => {
    link.addEventListener('click', closeMenu);
  });

  // Close when clicking outside the navbar
  document.addEventListener('click', (e) => {
    if (navMenu.classList.contains('open') &&
        !navbar.contains(e.target)) {
      closeMenu();
    }
  });

  // Close on ESC key
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && navMenu.classList.contains('open')) {
      closeMenu();
      navToggle.focus(); // return focus to hamburger
    }
  });

  // Active link on scroll
  const sections = ['home','products','about','contact'];
  const observer = new IntersectionObserver(entries => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        navLinks.forEach(l => {
          l.classList.toggle('active', l.getAttribute('href') === '#' + entry.target.id);
          l.setAttribute('aria-current', l.getAttribute('href') === '#' + entry.target.id ? 'page' : 'false');
        });
      }
    });
  }, { threshold: 0.35 });

  sections.forEach(id => {
    const el = document.getElementById(id);
    if (el) observer.observe(el);
  });
})();

/* ====================================================
   6. SEARCH
   ==================================================== */
(function initSearch() {
  const toggle   = document.getElementById('searchToggle');
  const bar      = document.getElementById('searchBar');
  const input    = document.getElementById('searchInput');
  const closeBtn = document.getElementById('searchClose');

  toggle.addEventListener('click', () => {
    const isHidden = bar.hidden;
    bar.hidden = !isHidden;
    toggle.setAttribute('aria-expanded', isHidden);
    if (isHidden) { input.focus(); }
  });

  closeBtn.addEventListener('click', () => {
    bar.hidden = true;
    toggle.setAttribute('aria-expanded', 'false');
    input.value = '';
    searchTerm = '';
    renderProducts();
  });

  input.addEventListener('input', debounce(() => {
    searchTerm = input.value.trim().toLowerCase();
    renderProducts();
    const grid = document.getElementById('productsGrid');
    if (searchTerm) grid.scrollIntoView({ behavior: 'smooth', block: 'start' });
  }, 280));

  // ESC to close
  document.addEventListener('keydown', e => {
    if (e.key === 'Escape' && !bar.hidden) {
      bar.hidden = true; input.value = ''; searchTerm = ''; renderProducts();
    }
  });
})();

/* ====================================================
   7. PRODUCT FILTER
   ==================================================== */
(function initFilter() {
  const btns = document.querySelectorAll('.filter-btn');
  btns.forEach(btn => {
    btn.addEventListener('click', () => {
      btns.forEach(b => { b.classList.remove('active'); b.setAttribute('aria-pressed','false'); });
      btn.classList.add('active');
      btn.setAttribute('aria-pressed','true');
      activeFilter = btn.dataset.filter;
      renderProducts();
    });
  });
})();

/* ====================================================
   8. RENDER PRODUCTS
   ==================================================== */
function renderProducts() {
  const container  = document.getElementById('productContainer');
  const noResults  = document.getElementById('noResults');

  const filtered = PRODUCTS.filter(p => {
    const matchFilter = activeFilter === 'all' || p.category === activeFilter;
    const matchSearch = !searchTerm ||
      p.name.toLowerCase().includes(searchTerm) ||
      p.description.toLowerCase().includes(searchTerm) ||
      p.category.toLowerCase().includes(searchTerm);
    return matchFilter && matchSearch;
  });

  if (filtered.length === 0) {
    container.innerHTML = '';
    noResults.hidden = false;
    return;
  }
  noResults.hidden = true;

  container.innerHTML = filtered.map((p, i) => `
    <article class="product-card" role="listitem"
             style="animation-delay:${i * 0.07}s"
             aria-label="${p.name}, ${fmt(p.price)}">
      <div class="card-img-wrap">
        <img
          class="card-img"
          src="${p.image}"
          alt="${p.alt}"
          loading="lazy"
          width="600" height="800"
        />
        <div class="card-overlay" aria-hidden="true">
          <button
            class="overlay-btn"
            data-action="quick-add"
            data-id="${p.id}"
            aria-label="Quick add ${p.name} to cart"
            tabindex="-1">
            <i class="fas fa-shopping-bag" aria-hidden="true"></i>
          </button>
        </div>
        ${p.badge ? `<span class="card-badge" aria-label="${p.badge}">${p.badge}</span>` : ''}
      </div>
      <div class="card-body">
        <span class="card-category">${p.category}</span>
        <h3 class="card-name">${p.name}</h3>
        <p class="card-desc">${p.description}</p>
        <div class="card-footer">
          <div class="card-price">
            ${p.originalPrice ? `<span class="original">${fmt(p.originalPrice)}</span>` : ''}
            ${fmt(p.price)}
          </div>
          <button
            class="add-to-cart-btn"
            data-id="${p.id}"
            aria-label="Add ${p.name} to cart">
            Add to Bag
          </button>
        </div>
      </div>
    </article>
  `).join('');

  // Bind events
  container.querySelectorAll('.add-to-cart-btn, [data-action="quick-add"]').forEach(btn => {
    btn.addEventListener('click', () => addToCart(Number(btn.dataset.id), btn));
  });
}

/* ====================================================
   9. CART SYSTEM
   ==================================================== */
function saveCart() { localStorage.setItem('lumiere_cart', JSON.stringify(cart)); }

function addToCart(productId, btnEl) {
  const product = PRODUCTS.find(p => p.id === productId);
  if (!product) return;

  const existing = cart.find(item => item.id === productId);
  if (existing) {
    existing.qty++;
  } else {
    cart.push({ ...product, qty: 1 });
  }
  saveCart();
  updateCartUI();
  showToast(`"${product.name}" added to your bag ✦`, 'success');

  // Animate button
  if (btnEl && btnEl.classList.contains('add-to-cart-btn')) {
    const orig = btnEl.textContent;
    btnEl.classList.add('added');
    btnEl.textContent = '✓ Added';
    btnEl.disabled = true;
    setTimeout(() => {
      btnEl.classList.remove('added');
      btnEl.textContent = orig;
      btnEl.disabled = false;
    }, 1400);
  }
}

function removeFromCart(productId) {
  cart = cart.filter(item => item.id !== productId);
  saveCart();
  updateCartUI();
}

function changeQty(productId, delta) {
  const item = cart.find(i => i.id === productId);
  if (!item) return;
  item.qty = Math.max(1, item.qty + delta);
  if (item.qty === 0) { removeFromCart(productId); return; }
  saveCart();
  updateCartUI();
}

function getCartTotal() {
  return cart.reduce((sum, item) => sum + item.price * item.qty, 0);
}

function getCartCount() {
  return cart.reduce((sum, item) => sum + item.qty, 0);
}

function updateCartUI() {
  const badge    = document.getElementById('cartBadge');
  const count    = document.getElementById('cartCount');
  const items    = document.getElementById('cartItems');
  const empty    = document.getElementById('cartEmpty');
  const footer   = document.getElementById('cartFooter');
  const total    = document.getElementById('cartTotal');
  const totalCnt = getCartCount();

  // Badge
  badge.textContent = totalCnt;
  badge.setAttribute('aria-label', `${totalCnt} items in cart`);
  badge.classList.add('bump');
  setTimeout(() => badge.classList.remove('bump'), 400);

  // Count text
  count.textContent = `(${totalCnt})`;

  // Empty / filled state
  const isEmpty = cart.length === 0;
  empty.style.display = isEmpty ? 'flex' : 'none';
  footer.hidden = isEmpty;

  if (!isEmpty) {
    items.innerHTML = cart.map(item => `
      <div class="cart-item" role="listitem" aria-label="${item.name}, quantity ${item.qty}">
        <img class="cart-item-img" src="${item.image}" alt="${item.alt}" loading="lazy" width="80" height="100" />
        <div class="cart-item-info">
          <p class="cart-item-name">${item.name}</p>
          <p class="cart-item-price">${fmt(item.price)}</p>
          <div class="cart-qty" role="group" aria-label="Quantity for ${item.name}">
            <button class="qty-btn" data-id="${item.id}" data-delta="-1"
                    aria-label="Decrease quantity of ${item.name}">−</button>
            <span class="qty-display" aria-live="polite">${item.qty}</span>
            <button class="qty-btn" data-id="${item.id}" data-delta="1"
                    aria-label="Increase quantity of ${item.name}">+</button>
          </div>
        </div>
        <button class="cart-remove" data-id="${item.id}"
                aria-label="Remove ${item.name} from cart">
          <i class="fas fa-times" aria-hidden="true"></i>
        </button>
      </div>
    `).join('');

    // Bind qty / remove
    items.querySelectorAll('.qty-btn').forEach(btn => {
      btn.addEventListener('click', () => changeQty(Number(btn.dataset.id), Number(btn.dataset.delta)));
    });
    items.querySelectorAll('.cart-remove').forEach(btn => {
      btn.addEventListener('click', () => removeFromCart(Number(btn.dataset.id)));
    });
  }

  total.textContent = fmt(getCartTotal());
}

// Cart sidebar toggle
(function initCart() {
  const cartBtn   = document.getElementById('cartBtn');
  const sidebar   = document.getElementById('cartSidebar');
  const overlay   = document.getElementById('cartOverlay');
  const closeBtn  = document.getElementById('cartClose');
  const shopBtn   = document.getElementById('cartShopBtn');

  function openCart() {
    sidebar.classList.add('open');
    overlay.classList.add('active');
    sidebar.setAttribute('aria-hidden', 'false');
    overlay.setAttribute('aria-hidden', 'false');
    closeBtn.focus();
    document.body.style.overflow = 'hidden';
  }
  function closeCart() {
    sidebar.classList.remove('open');
    overlay.classList.remove('active');
    sidebar.setAttribute('aria-hidden', 'true');
    overlay.setAttribute('aria-hidden', 'true');
    document.body.style.overflow = '';
    cartBtn.focus();
  }

  cartBtn.addEventListener('click', openCart);
  closeBtn.addEventListener('click', closeCart);
  overlay.addEventListener('click', closeCart);
  if (shopBtn) shopBtn.addEventListener('click', closeCart);

  // Keyboard trap in cart
  sidebar.addEventListener('keydown', e => {
    if (e.key === 'Escape') closeCart();
  });

  updateCartUI();
})();

/* ====================================================
   10. AUTHENTICATION SYSTEM (LocalStorage)
   ==================================================== */
(function initAuth() {
  const authBtn   = document.getElementById('authBtn');
  const overlay   = document.getElementById('authOverlay');
  const modal     = document.getElementById('authModal');
  const closeBtn  = document.getElementById('authModalClose');

  const loginTab  = document.getElementById('loginTab');
  const signupTab = document.getElementById('signupTab');
  const loginPanel  = document.getElementById('loginPanel');
  const signupPanel = document.getElementById('signupPanel');

  const loginForm  = document.getElementById('loginForm');
  const signupForm = document.getElementById('signupForm');

  // ---- Helpers ----
  function getUsers() { return JSON.parse(localStorage.getItem('lumiere_users') || '[]'); }
  function saveUsers(u) { localStorage.setItem('lumiere_users', JSON.stringify(u)); }
  function getCurrentUser() { return JSON.parse(localStorage.getItem('lumiere_current') || 'null'); }
  function setCurrentUser(u) { localStorage.setItem('lumiere_current', JSON.stringify(u)); }

  function updateAuthBtn() {
    const user = getCurrentUser();
    authBtn.innerHTML = user
      ? `<i class="fas fa-user-check" aria-hidden="true"></i>`
      : `<i class="fas fa-user" aria-hidden="true"></i>`;
    authBtn.setAttribute('aria-label', user ? `Signed in as ${user.name}` : 'Sign in or create account');
    authBtn.title = user ? `Signed in as ${user.name} (click to sign out)` : 'Sign In / Create Account';
  }

  // ---- Open / Close ----
  function openModal() {
    modal.classList.add('active');
    overlay.classList.add('active');
    modal.setAttribute('aria-hidden','false');
    overlay.setAttribute('aria-hidden','false');
    document.body.style.overflow = 'hidden';
    // If already logged in clicking icon = sign out
    const user = getCurrentUser();
    if (user) {
      if (confirm(`Sign out of ${user.name}?`)) {
        setCurrentUser(null);
        updateAuthBtn();
        showToast('You have been signed out.', 'info');
      }
      return;
    }
    document.getElementById('loginEmail').focus();
  }
  function closeModal() {
    modal.classList.remove('active');
    overlay.classList.remove('active');
    modal.setAttribute('aria-hidden','true');
    overlay.setAttribute('aria-hidden','true');
    document.body.style.overflow = '';
    loginForm.reset(); signupForm.reset();
    clearErrors('loginEmail','loginPassword','loginError');
    clearErrors('signupName','signupEmail','signupPassword','signupError');
  }

  authBtn.addEventListener('click', openModal);
  closeBtn.addEventListener('click', closeModal);
  overlay.addEventListener('click', closeModal);
  modal.addEventListener('keydown', e => { if (e.key === 'Escape') closeModal(); });

  // ---- Tabs ----
  loginTab.addEventListener('click', () => switchTab('login'));
  signupTab.addEventListener('click', () => switchTab('signup'));

  function switchTab(tab) {
    const isLogin = tab === 'login';
    loginTab.classList.toggle('active', isLogin);
    signupTab.classList.toggle('active', !isLogin);
    loginTab.setAttribute('aria-selected', isLogin);
    signupTab.setAttribute('aria-selected', !isLogin);
    loginPanel.hidden = !isLogin;
    signupPanel.hidden = isLogin;
    if (isLogin) document.getElementById('loginEmail').focus();
    else document.getElementById('signupName').focus();
  }

  // ---- Validation helpers ----
  function setError(fieldId, errId, msg) {
    const field = document.getElementById(fieldId);
    const err   = document.getElementById(errId);
    if (field) field.classList.toggle('invalid', !!msg);
    if (err) err.textContent = msg || '';
  }
  function clearErrors(...ids) {
    ids.forEach(id => {
      const el = document.getElementById(id);
      if (!el) return;
      if (el.tagName === 'INPUT') el.classList.remove('invalid');
      if (el.style !== undefined && el.hidden !== undefined) el.hidden = true;
      el.textContent = '';
    });
  }
  function validateEmail(e) { return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(e); }

  // ---- Login ----
  loginForm.addEventListener('submit', e => {
    e.preventDefault();
    clearErrors('loginEmail','loginEmailError','loginPassword','loginPasswordError','loginError');

    const email = document.getElementById('loginEmail').value.trim();
    const pw    = document.getElementById('loginPassword').value;
    let valid   = true;

    if (!email) { setError('loginEmail','loginEmailError','Email is required.'); valid = false; }
    else if (!validateEmail(email)) { setError('loginEmail','loginEmailError','Please enter a valid email.'); valid = false; }
    if (!pw) { setError('loginPassword','loginPasswordError','Password is required.'); valid = false; }

    if (!valid) return;

    const users = getUsers();
    const user  = users.find(u => u.email.toLowerCase() === email.toLowerCase());

    if (!user) {
      const errEl = document.getElementById('loginError');
      errEl.textContent = 'No account found with that email. Please sign up first.';
      errEl.hidden = false;
      setError('loginEmail','loginEmailError',' ');
      return;
    }
    if (user.password !== pw) {
      const errEl = document.getElementById('loginError');
      errEl.textContent = 'Incorrect password. Please try again.';
      errEl.hidden = false;
      setError('loginPassword','loginPasswordError',' ');
      return;
    }

    setCurrentUser({ name: user.name, email: user.email });
    updateAuthBtn();
    closeModal();
    showToast(`Welcome back, ${user.name}! ✦`, 'success');
  });

  // ---- Signup ----
  signupForm.addEventListener('submit', e => {
    e.preventDefault();
    clearErrors('signupName','signupNameError','signupEmail','signupEmailError','signupPassword','signupPasswordError','signupError');

    const name  = document.getElementById('signupName').value.trim();
    const email = document.getElementById('signupEmail').value.trim();
    const pw    = document.getElementById('signupPassword').value;
    let valid   = true;

    if (!name) { setError('signupName','signupNameError','Name is required.'); valid = false; }
    if (!email) { setError('signupEmail','signupEmailError','Email is required.'); valid = false; }
    else if (!validateEmail(email)) { setError('signupEmail','signupEmailError','Please enter a valid email.'); valid = false; }
    if (!pw) { setError('signupPassword','signupPasswordError','Password is required.'); valid = false; }
    else if (pw.length < 6) { setError('signupPassword','signupPasswordError','Password must be at least 6 characters.'); valid = false; }

    if (!valid) return;

    const users = getUsers();
    if (users.find(u => u.email.toLowerCase() === email.toLowerCase())) {
      const errEl = document.getElementById('signupError');
      errEl.textContent = 'An account with this email already exists. Please sign in.';
      errEl.hidden = false;
      setError('signupEmail','signupEmailError',' ');
      return;
    }

    users.push({ name, email, password: pw });
    saveUsers(users);
    setCurrentUser({ name, email });
    updateAuthBtn();
    closeModal();
    showToast(`Welcome to LUMIÈRE, ${name}! ✦`, 'success');
  });

  // ---- Password toggle ----
  document.querySelectorAll('.toggle-pw').forEach(btn => {
    btn.addEventListener('click', () => {
      const input = document.getElementById(btn.dataset.target);
      const icon  = btn.querySelector('i');
      if (input.type === 'password') {
        input.type = 'text';
        icon.className = 'fas fa-eye-slash';
        btn.setAttribute('aria-label', 'Hide password');
      } else {
        input.type = 'password';
        icon.className = 'fas fa-eye';
        btn.setAttribute('aria-label', 'Show password');
      }
    });
  });

  updateAuthBtn();
})();

/* ====================================================
   11. CHECKOUT SYSTEM
   ==================================================== */
(function initCheckout() {
  const checkoutBtn   = document.getElementById('checkoutBtn');
  const overlay       = document.getElementById('checkoutOverlay');
  const modal         = document.getElementById('checkoutModal');
  const closeBtn      = document.getElementById('checkoutModalClose');
  const form          = document.getElementById('checkoutForm');
  const formWrap      = document.getElementById('checkoutFormWrap');
  const confirmScreen = document.getElementById('orderConfirm');
  const confirmClose  = document.getElementById('confirmClose');
  const summary       = document.getElementById('checkoutSummary');

  function setError(fieldId, errId, msg) {
    const field = document.getElementById(fieldId);
    const err   = document.getElementById(errId);
    if (field) field.classList.toggle('invalid', !!msg);
    if (err) err.textContent = msg || '';
  }

  function openCheckout() {
    // Pre-fill if logged in
    const user = JSON.parse(localStorage.getItem('lumiere_current') || 'null');
    if (user) {
      const nameEl  = document.getElementById('chkName');
      const emailEl = document.getElementById('chkEmail');
      if (nameEl && !nameEl.value) nameEl.value = user.name;
      if (emailEl && !emailEl.value) emailEl.value = user.email;
    }

    // Render summary
    summary.innerHTML = `
      <p class="checkout-summary-title">Order Summary</p>
      ${cart.map(item => `
        <div class="summary-item">
          <span>${item.name} × ${item.qty}</span>
          <span>${fmt(item.price * item.qty)}</span>
        </div>`).join('')}
      <div class="summary-total">
        <span>Total</span>
        <span>${fmt(getCartTotal())}</span>
      </div>`;

    modal.classList.add('active');
    overlay.classList.add('active');
    modal.setAttribute('aria-hidden','false');
    overlay.setAttribute('aria-hidden','false');
    document.body.style.overflow = 'hidden';
    document.getElementById('chkName').focus();
  }

  function closeCheckout() {
    modal.classList.remove('active');
    overlay.classList.remove('active');
    modal.setAttribute('aria-hidden','true');
    overlay.setAttribute('aria-hidden','true');
    document.body.style.overflow = '';
    // Reset to form view
    formWrap.hidden = false;
    confirmScreen.hidden = true;
    form.reset();
    ['chkName','chkEmail','chkPhone','chkCity','chkAddress'].forEach(id => {
      document.getElementById(id)?.classList.remove('invalid');
      document.getElementById(id+'Error').textContent = '';
    });
  }

  checkoutBtn.addEventListener('click', openCheckout);
  closeBtn.addEventListener('click', closeCheckout);
  overlay.addEventListener('click', closeCheckout);
  confirmClose.addEventListener('click', () => { closeCheckout(); closeSidebar(); });

  modal.addEventListener('keydown', e => { if (e.key === 'Escape') closeCheckout(); });

  function closeSidebar() {
    document.getElementById('cartSidebar').classList.remove('open');
    document.getElementById('cartOverlay').classList.remove('active');
    document.getElementById('cartSidebar').setAttribute('aria-hidden','true');
  }

  function validateEmail(e) { return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(e); }
  function validatePhone(p) { return /^[+\d\s\-()]{7,15}$/.test(p); }

  form.addEventListener('submit', e => {
    e.preventDefault();

    const fields = [
      { id: 'chkName',    err: 'chkNameError',    label: 'Name',    validate: v => v.length >= 2 ? '' : 'Please enter your full name.' },
      { id: 'chkEmail',   err: 'chkEmailError',   label: 'Email',   validate: v => validateEmail(v) ? '' : 'Please enter a valid email.' },
      { id: 'chkPhone',   err: 'chkPhoneError',   label: 'Phone',   validate: v => validatePhone(v) ? '' : 'Please enter a valid phone number.' },
      { id: 'chkCity',    err: 'chkCityError',    label: 'City',    validate: v => v.length >= 2 ? '' : 'City is required.' },
      { id: 'chkAddress', err: 'chkAddressError', label: 'Address', validate: v => v.length >= 5 ? '' : 'Please enter a full address.' },
    ];

    let valid = true;
    fields.forEach(f => {
      const val = document.getElementById(f.id).value.trim();
      const msg = !val ? `${f.label} is required.` : f.validate(val);
      setError(f.id, f.err, msg);
      if (msg) valid = false;
    });

    if (!valid) return;

    // Clear cart, show confirmation
    const ref = orderRef();
    cart = [];
    saveCart();
    updateCartUI();

    formWrap.hidden = true;
    confirmScreen.hidden = false;
    document.getElementById('confirmRef').textContent = `Order Reference: ${ref}`;
    document.getElementById('confirmClose').focus();
    showToast('Order placed successfully! ✦', 'success');
  });
})();

/* ====================================================
   12. CONTACT FORM
   ==================================================== */
(function initContact() {
  const form = document.getElementById('contactForm');
  if (!form) return;

  function setError(fieldId, errId, msg) {
    document.getElementById(fieldId)?.classList.toggle('invalid', !!msg);
    const err = document.getElementById(errId);
    if (err) err.textContent = msg || '';
  }
  function validateEmail(e) { return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(e); }

  form.addEventListener('submit', e => {
    e.preventDefault();
    const name  = document.getElementById('contactName').value.trim();
    const email = document.getElementById('contactEmail').value.trim();
    const msg   = document.getElementById('contactMsg').value.trim();
    let valid = true;

    setError('contactName','contactNameError', name ? '' : 'Name is required.');
    if (!name) valid = false;

    if (!email) { setError('contactEmail','contactEmailError','Email is required.'); valid = false; }
    else if (!validateEmail(email)) { setError('contactEmail','contactEmailError','Please enter a valid email.'); valid = false; }
    else setError('contactEmail','contactEmailError','');

    setError('contactMsg','contactMsgError', msg.length >= 10 ? '' : 'Message must be at least 10 characters.');
    if (msg.length < 10) valid = false;

    if (!valid) return;

    form.reset();
    showToast('Message sent! We\'ll be in touch soon. ✦', 'success');
  });
})();

/* ====================================================
   13. NEWSLETTER FORM
   ==================================================== */
(function initNewsletter() {
  const form = document.getElementById('newsletterForm');
  if (!form) return;
  form.addEventListener('submit', e => {
    e.preventDefault();
    const email = document.getElementById('newsletterEmail').value.trim();
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      showToast('Please enter a valid email address.', 'error');
      return;
    }
    form.reset();
    showToast('You\'re on the list! Welcome to LUMIÈRE. ✦', 'success');
  });
})();

/* ====================================================
   14. SCROLL REVEAL (IntersectionObserver)
   ==================================================== */
(function initScrollReveal() {
  const targets = document.querySelectorAll('.about-section, .contact-section, .footer');
  targets.forEach(el => el.classList.add('reveal'));

  const observer = new IntersectionObserver(entries => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('visible');
        observer.unobserve(entry.target);
      }
    });
  }, { threshold: 0.1 });

  document.querySelectorAll('.reveal').forEach(el => observer.observe(el));
})();

/* ====================================================
   15. SMOOTH SCROLLING (fallback for older browsers)
   ==================================================== */
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
  anchor.addEventListener('click', function(e) {
    const target = document.querySelector(this.getAttribute('href'));
    if (target) {
      e.preventDefault();
      const offset = 80;
      const top = target.getBoundingClientRect().top + window.scrollY - offset;
      window.scrollTo({ top, behavior: 'smooth' });
    }
  });
});

/* ====================================================
   16. INIT
   ==================================================== */
document.addEventListener('DOMContentLoaded', () => {
  renderProducts();
  updateCartUI();
});
