/* ───────────────────────────────────────────────────────────────────────────
   Surya Cafe — Interactive Scrollytelling Engine & Order Bag
   ─────────────────────────────────────────────────────────────────────────── */

const MENU_ITEMS = [
  {
    id: 'masala-chai',
    name: 'Kulhad Masala Chai',
    category: 'chai',
    price: 90,
    tag: 'Signature',
    desc: 'Assam CTC simmered with crushed cardamom, ginger, cinnamon & whole milk.'
  },
  {
    id: 'filter-coffee',
    name: 'Madras Filter Coffee',
    category: 'coffee',
    price: 80,
    tag: 'House Icon',
    desc: '80:20 Chikmagalur Arabica & chicory pulled frothy in brass davara.'
  },
  {
    id: 'saffron-kahwa',
    name: 'Kashmiri Saffron Kahwa',
    category: 'chai',
    price: 140,
    tag: 'Special',
    desc: 'Darjeeling green tea with Pampore saffron, rose petals & toasted almonds.'
  },
  {
    id: 'sulaimani',
    name: 'Malabar Sulaimani Tea',
    category: 'chai',
    price: 75,
    desc: 'Amber spiced black tea brightened with fresh lime and wildflower honey.'
  },
  {
    id: 'rose-elaichi',
    name: 'Rose Elaichi Chai',
    category: 'chai',
    price: 100,
    desc: 'Silky milk tea steeped with Kannauj rose petals and green cardamom.'
  },
  {
    id: 'cold-filter',
    name: 'Iced Degree Cold Coffee',
    category: 'coffee',
    price: 130,
    tag: 'Cold',
    desc: 'Slow-dripped decoction shaken with cold farm milk and jaggery syrup.'
  },
  {
    id: 'jaggery-latte',
    name: 'Nattu Sakkarai Latte',
    category: 'coffee',
    price: 120,
    desc: 'Rich South Indian espresso sweetened naturally with organic cane jaggery.'
  },
  {
    id: 'bun-maska',
    name: 'Irani Bun Maska',
    category: 'bites',
    price: 70,
    tag: 'Classic',
    desc: 'Soft toasted sweet bun generously layered with whipped cultured butter.'
  },
  {
    id: 'osmania',
    name: 'Osmania Biscuits (4 pcs)',
    category: 'bites',
    price: 65,
    desc: 'Crisp-yet-crumbly sweet-salt bakery biscuits made to dunk in hot chai.'
  },
  {
    id: 'samosa-puff',
    name: 'Flaky Masala Puff',
    category: 'bites',
    price: 85,
    desc: 'Golden puff pastry filled with spiced potato, green peas & toasted cumin.'
  },
  {
    id: 'coffee-tiramisu',
    name: 'Filter Kaapi Tiramisu',
    category: 'bites',
    price: 190,
    tag: 'Chef Pick',
    desc: 'Mascarpone layers soaked in dark Chikmagalur decoction & dusted cocoa.'
  }
];

const state = {
  cart: new Map(),
  category: 'all',
  orderMode: 'Dine-in',
  pointerX: 0,
  pointerY: 0,
  smoothPointerX: 0,
  smoothPointerY: 0,
  scrollTarget: 0,
  scrollSmooth: 0,
  activeAccent: '#C8431E'
};

// ── DOM References ──────────────────────────────────────────────────────────
const preloader = document.getElementById('preloader');
const preloaderLiquid = document.getElementById('preloader-liquid');
const preloaderPercent = document.getElementById('preloader-percent');
const scrollRailFill = document.getElementById('scroll-rail-fill');
const stageTint = document.getElementById('stage-tint');
const scrollCue = document.getElementById('scroll-cue');
const introTitle = document.getElementById('intro-title');

const visuals = {
  trio: document.getElementById('visual-trio'),
  chai: document.getElementById('visual-chai'),
  coffee: document.getElementById('visual-coffee'),
  kahwa: document.getElementById('visual-kahwa')
};

const sections = Array.from(document.querySelectorAll('.story-section'));
const revealBlocks = Array.from(document.querySelectorAll('[data-reveal-block]'));

const drawer = document.getElementById('menu-drawer');
const backdrop = document.getElementById('drawer-backdrop');
const menuList = document.getElementById('menu-list');
const navCartBadge = document.getElementById('nav-cart-badge');
const bagCountEl = document.getElementById('bag-count');
const bagSubtotalEl = document.getElementById('bag-subtotal');
const bagGstEl = document.getElementById('bag-gst');
const bagTotalEl = document.getElementById('bag-total');
const placeOrderBtn = document.getElementById('place-order-btn');
const orderSuccess = document.getElementById('order-success');
const orderTokenEl = document.getElementById('order-token');
const orderDetailEl = document.getElementById('order-detail');
const toastEl = document.getElementById('toast');
const visitModal = document.getElementById('visit-modal');

// ── Stagger Letter Delays ───────────────────────────────────────────────────
document.querySelectorAll('[data-letters]').forEach((el) => {
  el.querySelectorAll('[data-letter]').forEach((letter, i) => {
    letter.style.transitionDelay = `${i * 28}ms`;
  });
});

// ── Preloader (Wavy Kulhad Fill) ────────────────────────────────────────────
function runPreloader() {
  const imgs = Array.from(document.querySelectorAll('.stage-img'));
  let loaded = 0;
  const total = Math.max(imgs.length, 1);

  const imgPromises = imgs.map((img) => {
    if (img.complete) {
      loaded += 1;
      return Promise.resolve();
    }
    return new Promise((resolve) => {
      const done = () => {
        loaded += 1;
        resolve();
      };
      img.addEventListener('load', done, { once: true });
      img.addEventListener('error', done, { once: true });
    });
  });

  let progress = 0;
  const startTime = performance.now();
  const minDuration = 1150;

  function tick(now) {
    const elapsed = now - startTime;
    const timePct = Math.min(elapsed / minDuration, 1);
    const loadPct = loaded / total;
    const target = Math.min(timePct * 0.65 + loadPct * 0.35, 1) * 100;
    progress += (target - progress) * 0.16;

    const pctInt = Math.min(100, Math.round(progress));
    preloaderPercent.textContent = `${pctInt}%`;
    // Move wavy liquid up from y=108 (empty) to y=26 (full)
    const liquidY = 108 - (progress / 100) * 82;
    preloaderLiquid.style.transform = `translateY(${liquidY}px)`;

    if (progress < 99.2 || elapsed < minDuration) {
      requestAnimationFrame(tick);
    } else {
      preloaderPercent.textContent = '100%';
      preloaderLiquid.style.transform = 'translateY(26px)';
      setTimeout(() => {
        preloader.classList.add('is-done');
        introTitle.classList.add('hero-ready');
      }, 240);
    }
  }

  Promise.all(imgPromises).then(() => {
    // Tick loop handles finish smoothly
  });
  requestAnimationFrame(tick);
}

// ── Pointer Parallax Tracking ───────────────────────────────────────────────
function bindPointerParallax() {
  window.addEventListener('pointermove', (e) => {
    state.pointerX = (e.clientX / window.innerWidth - 0.5) * 2;
    state.pointerY = (e.clientY / window.innerHeight - 0.5) * 2;
  }, { passive: true });
}

// ── Ambient Steam & Botanical Spice Particles (HTML5 Canvas) ────────────────
function setupCanvasParticles() {
  const canvas = document.getElementById('spice-canvas');
  const ctx = canvas.getContext('2d');
  let width = 0;
  let height = 0;

  function resize() {
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    width = window.innerWidth;
    height = window.innerHeight;
    canvas.width = width * dpr;
    canvas.height = height * dpr;
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
  }
  resize();
  window.addEventListener('resize', resize);

  const motes = Array.from({ length: 34 }, (_, i) => ({
    x: Math.random() * 1400,
    y: Math.random() * 900,
    r: i < 12 ? 1.2 + Math.random() * 2.2 : 2 + Math.random() * 4.5,
    speedY: -0.18 - Math.random() * 0.42,
    drift: (Math.random() - 0.5) * 0.35,
    phase: Math.random() * Math.PI * 2,
    type: i < 18 ? 'mote' : i < 26 ? 'petal' : 'steam',
    alpha: i < 18 ? 0.12 + Math.random() * 0.22 : 0.05 + Math.random() * 0.09
  }));

  function renderParticles(time) {
    ctx.clearRect(0, 0, width, height);
    const t = time * 0.001;

    for (const m of motes) {
      m.y += m.speedY;
      m.x += Math.sin(t + m.phase) * 0.22 + m.drift;

      if (m.y < -40) {
        m.y = height + 30;
        m.x = Math.random() * width;
      }
      if (m.x < -30) m.x = width + 20;
      if (m.x > width + 30) m.x = -20;

      const px = m.x + state.smoothPointerX * (m.type === 'steam' ? 14 : 24);
      const py = m.y + state.smoothPointerY * 12;

      ctx.save();
      if (m.type === 'mote') {
        ctx.fillStyle = `rgba(182, 118, 66, ${m.alpha})`;
        ctx.beginPath();
        ctx.arc(px, py, m.r, 0, Math.PI * 2);
        ctx.fill();
      } else if (m.type === 'petal') {
        ctx.translate(px, py);
        ctx.rotate(t * 0.35 + m.phase);
        ctx.fillStyle = `${state.activeAccent}22`;
        ctx.beginPath();
        ctx.ellipse(0, 0, m.r * 1.4, m.r * 0.55, 0, 0, Math.PI * 2);
        ctx.fill();
      } else {
        const grad = ctx.createRadialGradient(px, py, 1, px, py, m.r * 9);
        grad.addColorStop(0, `rgba(255, 248, 242, ${m.alpha})`);
        grad.addColorStop(1, 'rgba(255, 248, 242, 0)');
        ctx.fillStyle = grad;
        ctx.beginPath();
        ctx.arc(px, py, m.r * 9, 0, Math.PI * 2);
        ctx.fill();
      }
      ctx.restore();
    }
  }

  return renderParticles;
}

// ── Scroll-Choreographed Visual Stage ───────────────────────────────────────
function lerp(a, b, t) {
  return a + (b - a) * t;
}

function clamp01(v) {
  return Math.max(0, Math.min(1, v));
}

function applyStageTransform(el, { opacity, tx, ty, scale, rot }) {
  if (!el) return;
  el.style.opacity = opacity.toFixed(3);
  el.style.transform = `translate3d(${tx.toFixed(2)}vw, ${ty.toFixed(2)}vh, 0) scale(${scale.toFixed(4)}) rotate(${rot.toFixed(2)}deg)`;
}

function updateStage(isDesktop) {
  const maxScroll = Math.max(1, document.documentElement.scrollHeight - window.innerHeight);
  const progress = clamp01(state.scrollSmooth / maxScroll);
  scrollRailFill.style.height = `${(progress * 100).toFixed(2)}%`;

  if (scrollCue) {
    scrollCue.style.opacity = state.scrollSmooth > 80 ? '0' : '1';
  }

  // Compute each section's normalized presence
  const vw = window.innerHeight;
  const sectionStates = sections.map((sec) => {
    const top = sec.offsetTop;
    const h = sec.offsetHeight;
    const start = top - vw * 0.5;
    const end = top + h - vw * 0.5;
    const p = (state.scrollSmooth - start) / Math.max(1, end - start);
    const active = clamp01(1 - Math.abs(p - 0.5) * 2.1);
    return { name: sec.dataset.stage, p, active, tint: sec.dataset.tint };
  });

  // Switch subtle background tint & cursor accent based on dominant section
  const dominant = sectionStates.reduce((best, cur) => (cur.active > best.active ? cur : best), sectionStates[0]);
  if (dominant && dominant.tint) {
    stageTint.style.backgroundColor = dominant.tint;
  }
  const accentMap = {
    hero: '#C8431E',
    chai: '#C8431E',
    spices: '#C8431E',
    coffee: '#8C4A1C',
    kahwa: '#B81D52',
    finale: '#C8431E'
  };
  state.activeAccent = accentMap[dominant?.name] || '#C8431E';

  const px = state.smoothPointerX;
  const py = state.smoothPointerY;

  const heroS = sectionStates.find((s) => s.name === 'hero');
  const chaiS = sectionStates.find((s) => s.name === 'chai');
  const spicesS = sectionStates.find((s) => s.name === 'spices');
  const coffeeS = sectionStates.find((s) => s.name === 'coffee');
  const kahwaS = sectionStates.find((s) => s.name === 'kahwa');
  const finaleS = sectionStates.find((s) => s.name === 'finale');

  // Fade out hero title cleanly during passing quote
  if (introTitle) {
    const heroFade = clamp01(1 - Math.max(0, heroS.p - 0.34) * 3.8);
    introTitle.style.opacity = heroFade.toFixed(3);
    introTitle.style.transform = `translate3d(0, ${(-Math.max(0, heroS.p - 0.34) * 40).toFixed(1)}px, 0)`;
  }

  // Hero & Finale share the trio centerpiece smoothly
  const heroVis = clamp01(1 - Math.max(0, heroS.p - 0.56) * 3.2);
  const finaleVis = clamp01((finaleS.p - 0.08) * 2.5);
  const trioOpacity = Math.max(heroVis, finaleVis);
  const trioTx = isDesktop
    ? lerp(19, 0, finaleVis) + px * 1.4
    : px * 0.8;
  const trioTy = isDesktop
    ? lerp(2, -10, finaleVis) + py * 1.2
    : lerp(-18, -21, finaleVis) + py * 0.7;
  const trioScale = lerp(0.96, 1.04, clamp01(heroS.p * 0.6)) - finaleVis * 0.05;
  applyStageTransform(visuals.trio, {
    opacity: trioOpacity,
    tx: trioTx,
    ty: trioTy,
    scale: trioScale,
    rot: px * 0.9
  });

  // Masala Chai (spans chai + spices sections, drifting left in spices!)
  const chaiEnter = clamp01((chaiS.p - 0.04) * 3.2);
  const chaiExit = clamp01(1 - Math.max(0, spicesS.p - 0.62) * 3.1);
  const chaiOpacity = Math.min(chaiEnter, chaiExit);
  const shiftLeft = clamp01((spicesS.p - 0.06) * 1.8);
  const chaiTx = isDesktop
    ? lerp(19, -18, shiftLeft) + px * 1.6
    : px * 0.9;
  const chaiTy = isDesktop
    ? lerp(4, -2, shiftLeft) + py * 1.4
    : -19 + py * 0.8;
  const chaiScale = lerp(0.92, 1.12, shiftLeft) + clamp01(chaiS.p) * 0.04;
  applyStageTransform(visuals.chai, {
    opacity: chaiOpacity,
    tx: chaiTx,
    ty: chaiTy,
    scale: chaiScale,
    rot: lerp(-2, 3, shiftLeft) + px * 1.2
  });

  // Madras Filter Coffee
  const coffeeOpacity = clamp01(Math.min((coffeeS.p - 0.04) * 3.2, (1 - coffeeS.p) * 3.2));
  applyStageTransform(visuals.coffee, {
    opacity: coffeeOpacity,
    tx: (isDesktop ? 19 : 0) + px * 1.6,
    ty: (isDesktop ? lerp(5, -4, clamp01(coffeeS.p)) : -19) + py * 1.4,
    scale: lerp(0.92, 1.08, clamp01(coffeeS.p)),
    rot: lerp(2.5, -2, clamp01(coffeeS.p)) + px * 1.1
  });

  // Kashmiri Saffron Kahwa
  const kahwaOpacity = clamp01(Math.min((kahwaS.p - 0.04) * 3.2, (1 - kahwaS.p) * 3.2));
  applyStageTransform(visuals.kahwa, {
    opacity: kahwaOpacity,
    tx: (isDesktop ? 19 : 0) + px * 1.6,
    ty: (isDesktop ? lerp(5, -4, clamp01(kahwaS.p)) : -19) + py * 1.4,
    scale: lerp(0.93, 1.09, clamp01(kahwaS.p)),
    rot: lerp(-2, 2.5, clamp01(kahwaS.p)) + px * 1.1
  });
}

// ── Scroll Reveal Observer ──────────────────────────────────────────────────
const revealObserver = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add('is-visible');
      }
    });
  },
  { threshold: 0.22 }
);
revealBlocks.forEach((block) => revealObserver.observe(block));

// ── Menu & Cart Logic ───────────────────────────────────────────────────────
function renderMenu() {
  const filtered = state.category === 'all'
    ? MENU_ITEMS
    : MENU_ITEMS.filter((item) => item.category === state.category);

  menuList.innerHTML = filtered.map((item) => {
    const qty = state.cart.get(item.id) || 0;
    const actionHtml = qty > 0
      ? `<div class="qty-control">
           <button type="button" class="qty-btn" data-dec="${item.id}" aria-label="Remove one ${item.name}" data-cursor="hover">−</button>
           <span class="qty-val">${qty}</span>
           <button type="button" class="qty-btn" data-inc="${item.id}" aria-label="Add one ${item.name}" data-cursor="hover">+</button>
         </div>`
      : `<button type="button" class="add-btn" data-inc="${item.id}" data-cursor="hover">Add</button>`;

    return `
      <div class="menu-item">
        <div class="menu-item-info">
          <div class="menu-item-name">
            ${item.name}
            ${item.tag ? `<span class="menu-item-tag">${item.tag}</span>` : ''}
          </div>
          <p class="menu-item-desc">${item.desc}</p>
        </div>
        <div class="menu-item-right">
          <span class="menu-item-price">₹${item.price}</span>
          ${actionHtml}
        </div>
      </div>
    `;
  }).join('');
}

function updateCartTotals() {
  let count = 0;
  let subtotal = 0;
  state.cart.forEach((qty, id) => {
    const item = MENU_ITEMS.find((m) => m.id === id);
    if (item) {
      count += qty;
      subtotal += item.price * qty;
    }
  });
  const gst = Math.round(subtotal * 0.05);
  const total = subtotal + gst;

  bagCountEl.textContent = String(count);
  bagSubtotalEl.textContent = `₹${subtotal}`;
  bagGstEl.textContent = `₹${gst}`;
  bagTotalEl.textContent = `₹${total}`;
  placeOrderBtn.disabled = count === 0;

  if (count > 0) {
    navCartBadge.hidden = false;
    navCartBadge.textContent = String(count);
  } else {
    navCartBadge.hidden = true;
  }
}

let toastTimer = null;
function showToast(msg) {
  toastEl.textContent = msg;
  toastEl.classList.add('is-show');
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => toastEl.classList.remove('is-show'), 2200);
}

function changeQty(id, delta) {
  const current = state.cart.get(id) || 0;
  const next = Math.max(0, current + delta);
  if (next === 0) {
    state.cart.delete(id);
  } else {
    state.cart.set(id, next);
  }
  const item = MENU_ITEMS.find((m) => m.id === id);
  if (delta > 0 && item) {
    showToast(`${item.name} added to bag`);
  }
  renderMenu();
  updateCartTotals();
}

function openDrawer() {
  orderSuccess.hidden = true;
  backdrop.hidden = false;
  requestAnimationFrame(() => {
    backdrop.classList.add('is-open');
    drawer.classList.add('is-open');
    drawer.setAttribute('aria-hidden', 'false');
    document.body.classList.add('drawer-open');
  });
}

function closeDrawer() {
  backdrop.classList.remove('is-open');
  drawer.classList.remove('is-open');
  drawer.setAttribute('aria-hidden', 'true');
  document.body.classList.remove('drawer-open');
  setTimeout(() => {
    if (!drawer.classList.contains('is-open')) {
      backdrop.hidden = true;
    }
  }, 380);
}

// ── Event Wiring ────────────────────────────────────────────────────────────
document.querySelectorAll('[data-open-menu]').forEach((btn) => {
  btn.addEventListener('click', () => {
    visitModal.hidden = true;
    openDrawer();
  });
});

document.querySelectorAll('[data-close-menu]').forEach((btn) => {
  btn.addEventListener('click', closeDrawer);
});

backdrop.addEventListener('click', closeDrawer);

document.querySelectorAll('[data-quick-add]').forEach((btn) => {
  btn.addEventListener('click', () => {
    changeQty(btn.dataset.quickAdd, 1);
  });
});

menuList.addEventListener('click', (e) => {
  const inc = e.target.closest('[data-inc]');
  const dec = e.target.closest('[data-dec]');
  if (inc) changeQty(inc.dataset.inc, 1);
  if (dec) changeQty(dec.dataset.dec, -1);
});

document.querySelectorAll('.menu-tab').forEach((tab) => {
  tab.addEventListener('click', () => {
    document.querySelectorAll('.menu-tab').forEach((t) => t.classList.remove('active'));
    tab.classList.add('active');
    state.category = tab.dataset.category;
    renderMenu();
  });
});

document.querySelectorAll('.mode-btn').forEach((btn) => {
  btn.addEventListener('click', () => {
    document.querySelectorAll('.mode-btn').forEach((b) => b.classList.remove('active'));
    btn.classList.add('active');
    state.orderMode = btn.dataset.mode;
  });
});

placeOrderBtn.addEventListener('click', () => {
  const token = `SC-${Math.floor(100 + Math.random() * 899)}`;
  orderTokenEl.textContent = `#${token}`;
  orderDetailEl.textContent = `Your ${state.orderMode.toLowerCase()} order (${bagCountEl.textContent} items · ${bagTotalEl.textContent}) is being poured fresh at the counter.`;
  orderSuccess.hidden = false;
  state.cart.clear();
  updateCartTotals();
  renderMenu();
});

document.getElementById('new-order-btn').addEventListener('click', () => {
  orderSuccess.hidden = true;
  closeDrawer();
});

// Visit modal
document.querySelectorAll('[data-open-visit]').forEach((btn) => {
  btn.addEventListener('click', () => {
    visitModal.hidden = false;
  });
});

document.querySelectorAll('[data-close-visit]').forEach((btn) => {
  btn.addEventListener('click', () => {
    visitModal.hidden = true;
  });
});

visitModal.addEventListener('click', (e) => {
  if (e.target === visitModal) visitModal.hidden = true;
});

document.addEventListener('keydown', (e) => {
  if (e.key === 'Escape') {
    closeDrawer();
    visitModal.hidden = true;
  }
});

// ── Main Smooth Loop ────────────────────────────────────────────────────────
function startLoop(renderParticles) {
  window.addEventListener('scroll', () => {
    state.scrollTarget = window.scrollY;
  }, { passive: true });
  state.scrollTarget = window.scrollY;
  state.scrollSmooth = window.scrollY;

  function frame(now) {
    state.scrollSmooth = lerp(state.scrollSmooth, state.scrollTarget, 0.1);
    state.smoothPointerX = lerp(state.smoothPointerX, state.pointerX, 0.08);
    state.smoothPointerY = lerp(state.smoothPointerY, state.pointerY, 0.08);

    const isDesktop = window.innerWidth >= 1024;
    updateStage(isDesktop);
    renderParticles(now);
    requestAnimationFrame(frame);
  }
  requestAnimationFrame(frame);
}

// ── Init ────────────────────────────────────────────────────────────────────
renderMenu();
updateCartTotals();
bindPointerParallax();
const renderParticles = setupCanvasParticles();
runPreloader();
startLoop(renderParticles);
