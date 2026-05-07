/* =========================================================
   TrulyBest — Main Interactions
   ========================================================= */
(function () {
  'use strict';

  const $ = (s, p) => (p || document).querySelector(s);
  const $$ = (s, p) => Array.from((p || document).querySelectorAll(s));

  const fmt = (n) => 'Rs. ' + n.toLocaleString('en-PK');

  // ---------- Cart store ----------
  const STORAGE_KEY = 'tb_cart_v1';
  const cart = {
    items: [],
    load() {
      try { this.items = JSON.parse(localStorage.getItem(STORAGE_KEY)) || []; }
      catch { this.items = []; }
    },
    save() { localStorage.setItem(STORAGE_KEY, JSON.stringify(this.items)); },
    add(prod, qty = 1, opts = {}) {
      const key = prod.id + ':' + (opts.size || '');
      const found = this.items.find(i => i.key === key);
      if (found) found.qty += qty;
      else this.items.push({
        key, id: prod.id, title: prod.title, price: prod.price, img: prod.img,
        size: opts.size || null, qty
      });
      this.save();
    },
    remove(key) { this.items = this.items.filter(i => i.key !== key); this.save(); },
    setQty(key, qty) {
      const it = this.items.find(i => i.key === key);
      if (!it) return;
      it.qty = Math.max(1, qty);
      this.save();
    },
    count() { return this.items.reduce((a, i) => a + i.qty, 0); },
    total() { return this.items.reduce((a, i) => a + i.qty * i.price, 0); }
  };

  // ---------- Toast ----------
  const toast = $('#toast');
  let toastTimer;
  function showToast(text) {
    if (!toast) return;
    $('#toastText').textContent = text;
    toast.classList.add('show');
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => toast.classList.remove('show'), 2400);
  }

  // ---------- Render product card ----------
  function productCardHTML(p) {
    const stars = Math.round(p.rating);
    const starsHTML = Array.from({ length: 5 }, (_, i) => i < stars
      ? '<svg class="icon"><use href="#i-star"/></svg>'
      : '<svg class="icon" style="opacity:.3"><use href="#i-star"/></svg>'
    ).join('');

    const badgeHTML = p.badge
      ? `<span class="badge-tag badge-${p.badge}">${p.badgeText}</span>`
      : '';

    const oldPriceHTML = p.oldPrice
      ? `<span class="price-old">${fmt(p.oldPrice)}</span>`
      : '';

    const sameDayHTML = p.sameDay
      ? `<span class="delivery-pill"><svg class="icon"><use href="#i-truck"/></svg> Same Day</span>`
      : '';

    return `
      <article class="product-card reveal" data-id="${p.id}">
        <div class="product-media">
          <img src="${p.img}" alt="${p.title}" loading="lazy" />
          <div class="product-badges">${badgeHTML}</div>
          <div class="product-actions">
            <button class="product-action act-wishlist" aria-label="Add to wishlist"><svg class="icon"><use href="#i-heart"/></svg></button>
            <button class="product-action act-quickview" aria-label="Quick view"><svg class="icon"><use href="#i-eye"/></svg></button>
          </div>
          ${sameDayHTML}
          <div class="add-to-cart-overlay">
            <button class="btn act-cart"><svg class="icon"><use href="#i-cart"/></svg> Add to Bag</button>
          </div>
        </div>
        <div class="product-info">
          <div class="product-cat">${p.cat}</div>
          <a class="product-title" href="product.html?id=${p.id}">${p.title}</a>
          <div class="product-rating"><span class="stars">${starsHTML}</span> ${p.rating} <span style="opacity:.6">(${p.reviews})</span></div>
          <div class="product-price">
            <span class="price-now">${fmt(p.price)}</span>
            ${oldPriceHTML}
          </div>
        </div>
      </article>
    `;
  }

  // ---------- Render product grid by tab ----------
  function renderGrid(tab) {
    const grid = $('#productGrid');
    if (!grid || !window.TB_PRODUCTS) return;
    const list = window.TB_PRODUCTS.filter(p => p.tab === tab);
    grid.innerHTML = list.map(productCardHTML).join('');
    bindCardEvents();
    observeReveals();
  }

  function bindCardEvents() {
    $$('.product-card').forEach(card => {
      const id = card.dataset.id;
      const prod = window.TB_PRODUCTS.find(p => p.id === id);
      if (!prod) return;

      const wishBtn = $('.act-wishlist', card);
      if (wishBtn) wishBtn.addEventListener('click', e => {
        e.preventDefault();
        wishBtn.classList.toggle('active');
        showToast(wishBtn.classList.contains('active') ? 'Added to wishlist' : 'Removed from wishlist');
      });

      const cartBtn = $('.act-cart', card);
      if (cartBtn) cartBtn.addEventListener('click', e => {
        e.preventDefault();
        cart.add(prod, 1);
        renderCart();
        showToast(`${prod.title} added to bag`);
      });

      const qvBtn = $('.act-quickview', card);
      if (qvBtn) qvBtn.addEventListener('click', e => {
        e.preventDefault();
        openQuickView(prod);
      });
    });
  }

  // ---------- Quick view modal ----------
  const qvModal = $('#quickViewModal');
  function openQuickView(prod) {
    if (!qvModal) return;
    $('#qvImg').src = prod.img;
    $('#qvImg').alt = prod.title;
    const stars = Math.round(prod.rating);
    const starsHTML = Array.from({ length: 5 }, (_, i) => i < stars
      ? '<svg class="icon"><use href="#i-star"/></svg>'
      : '<svg class="icon" style="opacity:.3"><use href="#i-star"/></svg>'
    ).join('');
    $('#qvBody').innerHTML = `
      <div class="product-cat" style="font-size:11px;letter-spacing:.2em;text-transform:uppercase;color:var(--gold-dark);font-weight:700;margin-bottom:10px">${prod.cat}</div>
      <h2 style="margin-bottom:10px">${prod.title}</h2>
      <div style="display:flex;align-items:center;gap:8px;margin-bottom:14px;font-size:13px;color:var(--muted)">
        <span style="color:var(--gold);display:inline-flex;gap:2px">${starsHTML}</span>
        ${prod.rating} (${prod.reviews} reviews)
      </div>
      <div style="display:flex;gap:10px;align-items:baseline;margin:18px 0;padding:14px 0;border-top:1px solid var(--line);border-bottom:1px solid var(--line)">
        <span class="price-now" style="font-size:28px">${fmt(prod.price)}</span>
        ${prod.oldPrice ? `<span class="price-old">${fmt(prod.oldPrice)}</span>` : ''}
      </div>
      <p style="color:var(--muted);line-height:1.7;margin-bottom:22px">${prod.desc}</p>
      <div style="display:flex;gap:10px;flex-wrap:wrap">
        <button class="btn btn-primary" id="qvAdd"><svg class="icon"><use href="#i-cart"/></svg> Add to Bag</button>
        <a href="product.html?id=${prod.id}" class="btn btn-outline">View Details <svg class="icon"><use href="#i-arrow-right"/></svg></a>
      </div>
    `;
    $('#qvAdd').addEventListener('click', () => {
      cart.add(prod, 1);
      renderCart();
      showToast(`${prod.title} added to bag`);
      closeQuickView();
    });
    qvModal.classList.add('open');
    qvModal.setAttribute('aria-hidden', 'false');
    document.body.style.overflow = 'hidden';
  }
  function closeQuickView() {
    if (!qvModal) return;
    qvModal.classList.remove('open');
    qvModal.setAttribute('aria-hidden', 'true');
    document.body.style.overflow = '';
  }
  if (qvModal) {
    $('#modalClose').addEventListener('click', closeQuickView);
    qvModal.addEventListener('click', e => { if (e.target === qvModal) closeQuickView(); });
  }

  // ---------- Cart drawer ----------
  const cartDrawer = $('#cartDrawer');
  const overlay = $('#overlay');

  function renderCart() {
    const body = $('#cartBody');
    const totalEl = $('#cartTotal');
    const countEl = $('#cartCount');
    const countText = $('#cartCountText');
    if (!body) return;

    if (cart.items.length === 0) {
      body.innerHTML = `
        <div class="cart-empty">
          <svg class="icon"><use href="#i-cart"/></svg>
          <p>Your bag is feeling light.</p>
          <a class="btn btn-outline" href="#products">Start Shopping</a>
        </div>
      `;
    } else {
      body.innerHTML = cart.items.map(i => `
        <div class="cart-item" data-key="${i.key}">
          <img src="${i.img}" alt="${i.title}" />
          <div>
            <h6>${i.title}</h6>
            ${i.size ? `<small style="color:var(--muted);font-size:12px">${i.size}</small>` : ''}
            <div class="ci-price">${fmt(i.price)}</div>
            <div class="cart-qty">
              <button class="ci-dec" aria-label="Decrease"><svg class="icon"><use href="#i-minus"/></svg></button>
              <span>${i.qty}</span>
              <button class="ci-inc" aria-label="Increase"><svg class="icon"><use href="#i-plus"/></svg></button>
            </div>
          </div>
          <button class="ci-remove" aria-label="Remove">
            <svg class="icon"><use href="#i-x"/></svg>
          </button>
        </div>
      `).join('');

      $$('.cart-item', body).forEach(row => {
        const key = row.dataset.key;
        $('.ci-inc', row).addEventListener('click', () => {
          const it = cart.items.find(i => i.key === key);
          if (it) cart.setQty(key, it.qty + 1);
          renderCart();
        });
        $('.ci-dec', row).addEventListener('click', () => {
          const it = cart.items.find(i => i.key === key);
          if (it) cart.setQty(key, it.qty - 1);
          renderCart();
        });
        $('.ci-remove', row).addEventListener('click', () => {
          cart.remove(key);
          renderCart();
        });
      });
    }

    if (totalEl) totalEl.textContent = fmt(cart.total());
    if (countEl) countEl.textContent = cart.count();
    if (countText) countText.textContent = `(${cart.count()})`;
  }

  function openCart() {
    if (!cartDrawer) return;
    cartDrawer.classList.add('open');
    overlay.classList.add('open');
    document.body.style.overflow = 'hidden';
  }
  function closeCart() {
    if (!cartDrawer) return;
    cartDrawer.classList.remove('open');
    overlay.classList.remove('open');
    closeMobileNav(); // safe — also closes if open
    document.body.style.overflow = '';
  }

  $('#cartBtn') && $('#cartBtn').addEventListener('click', openCart);
  $('#cartClose') && $('#cartClose').addEventListener('click', closeCart);

  // ---------- Mobile nav ----------
  const mobileNav = $('#mobileNav');
  function openMobileNav() {
    if (!mobileNav) return;
    mobileNav.classList.add('open');
    overlay.classList.add('open');
    document.body.style.overflow = 'hidden';
  }
  function closeMobileNav() {
    if (!mobileNav) return;
    mobileNav.classList.remove('open');
    if (!cartDrawer || !cartDrawer.classList.contains('open')) {
      overlay.classList.remove('open');
      document.body.style.overflow = '';
    }
  }
  $('#navToggle') && $('#navToggle').addEventListener('click', openMobileNav);
  $('#navClose') && $('#navClose').addEventListener('click', closeMobileNav);
  $$('.mn-list a').forEach(a => a.addEventListener('click', closeMobileNav));

  // Overlay click closes both
  overlay && overlay.addEventListener('click', () => {
    closeCart();
    closeMobileNav();
  });

  // ESC closes
  document.addEventListener('keydown', e => {
    if (e.key === 'Escape') {
      closeCart();
      closeMobileNav();
      closeQuickView();
    }
  });

  // ---------- Wishlist count demo ----------
  const wishBtn = $('#wishlistBtn');
  if (wishBtn) {
    wishBtn.addEventListener('click', () => showToast('Opening your wishlist…'));
  }

  // ---------- Tabs ----------
  $$('.tab').forEach(tab => {
    tab.addEventListener('click', () => {
      $$('.tab').forEach(t => t.classList.remove('active'));
      tab.classList.add('active');
      renderGrid(tab.dataset.tab);
    });
  });

  // ---------- Hero slider ----------
  const slides = $$('.hero-slide');
  const dots = $$('.hero-dots button');
  let slideIdx = 0;
  let slideTimer;
  function goToSlide(i) {
    slideIdx = (i + slides.length) % slides.length;
    slides.forEach((s, idx) => s.classList.toggle('active', idx === slideIdx));
    dots.forEach((d, idx) => d.classList.toggle('active', idx === slideIdx));
  }
  function startSlider() {
    if (!slides.length) return;
    clearInterval(slideTimer);
    slideTimer = setInterval(() => goToSlide(slideIdx + 1), 6000);
  }
  dots.forEach((d, i) => d.addEventListener('click', () => { goToSlide(i); startSlider(); }));
  startSlider();

  // ---------- Sticky nav scroll style ----------
  const navWrap = $('#navWrap');
  if (navWrap) {
    const onScroll = () => navWrap.classList.toggle('scrolled', window.scrollY > 12);
    window.addEventListener('scroll', onScroll, { passive: true });
    onScroll();
  }

  // ---------- Reveal on scroll ----------
  let revealObserver;
  function observeReveals() {
    if (!('IntersectionObserver' in window)) {
      $$('.reveal').forEach(el => el.classList.add('in'));
      return;
    }
    if (!revealObserver) {
      revealObserver = new IntersectionObserver(entries => {
        entries.forEach(en => {
          if (en.isIntersecting) {
            en.target.classList.add('in');
            revealObserver.unobserve(en.target);
          }
        });
      }, { threshold: 0.12, rootMargin: '0px 0px -60px 0px' });
    }
    $$('.reveal:not(.in)').forEach(el => revealObserver.observe(el));
  }

  // ---------- Countdown ----------
  // Targets: 2 days, 14 hours, 38 minutes, 12 seconds from page load — counts down live.
  function startCountdown() {
    const cdDays = $('#cdDays'), cdHours = $('#cdHours'), cdMins = $('#cdMins'), cdSecs = $('#cdSecs');
    if (!cdDays) return;
    // Persist a target in localStorage so the countdown is consistent across reloads (per browser).
    const KEY = 'tb_countdown_target';
    let target = parseInt(localStorage.getItem(KEY), 10);
    const now = Date.now();
    if (!target || target < now) {
      target = now + (2 * 24 * 60 * 60 + 14 * 3600 + 38 * 60 + 12) * 1000;
      localStorage.setItem(KEY, String(target));
    }
    const pad = n => String(n).padStart(2, '0');
    function tick() {
      let diff = Math.max(0, Math.floor((target - Date.now()) / 1000));
      const d = Math.floor(diff / 86400); diff -= d * 86400;
      const h = Math.floor(diff / 3600); diff -= h * 3600;
      const m = Math.floor(diff / 60);
      const s = diff - m * 60;
      cdDays.textContent = pad(d);
      cdHours.textContent = pad(h);
      cdMins.textContent = pad(m);
      cdSecs.textContent = pad(s);
      if (target - Date.now() <= 0) {
        // Reset to a fresh 3-day countdown when expired
        const fresh = Date.now() + 3 * 86400 * 1000;
        localStorage.setItem(KEY, String(fresh));
        target = fresh;
      }
    }
    tick();
    setInterval(tick, 1000);
  }
  startCountdown();

  // ---------- Newsletter (demo) ----------
  window.tb = window.tb || {};
  window.tb.subscribeNewsletter = (form) => {
    showToast('Welcome to TrulyBest. Check your inbox.');
    form.reset();
  };

  // Expose cart API so other pages (product detail) can call it
  window.tb.addToCart = (prod, qty = 1, opts = {}) => {
    cart.add(prod, qty, opts);
    renderCart();
    showToast(`${prod.title} added to bag`);
    openCart();
  };
  window.tb.openCart = openCart;
  window.tb.showToast = showToast;

  // ---------- Smooth-scroll for in-page anchors ----------
  $$('a[href^="#"]').forEach(a => {
    a.addEventListener('click', e => {
      const href = a.getAttribute('href');
      if (href.length > 1 && document.querySelector(href)) {
        e.preventDefault();
        document.querySelector(href).scrollIntoView({ behavior: 'smooth', block: 'start' });
        closeMobileNav();
      }
    });
  });

  // ---------- Init ----------
  cart.load();
  renderCart();
  if ($('#productGrid')) renderGrid('best');
  observeReveals();
})();
