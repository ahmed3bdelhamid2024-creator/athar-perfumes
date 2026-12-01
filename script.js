/* =========================================================
   ATHAR PARFUMS — Interactive Logic & Data Configuration
   Easy to customize: edit CONFIG & PRODUCTS at the top only.
   ========================================================= */

// 1. BRAND CONFIGURATION (Edit your WhatsApp number & currency here)
const CONFIG = {
  brandName: 'دار أثر للعطور الفاخرة',
  whatsappNumber: '201000000000', // اكتب رقم الواتساب بصيغة دولية بدون + أو مسافات
  currency: 'ج.م',
  offerHoursDuration: 8
};

// 2. PRODUCTS DATA (Add/Edit perfumes, prices, or real image URLs here)
const PRODUCTS = [
  {
    id: 'royal-oud',
    name: 'عود ملكي',
    enName: 'ROYAL OUD',
    category: 'oud',
    categoryLabel: 'عود وشرقي',
    badge: 'الأكثر مبيعاً',
    description: 'توليفة مهيبة من العود الكمبودي المعتّق والزعفران الفاخر لمناسبات المساء الراقية.',
    prices: { 50: 590, 100: 950 },
    notes: {
      top: 'زعفران إيراني، برغموت إيطالي، فلفل وردي',
      heart: 'عود كمبودي طبيعي، ورد طائفي، بخور ناعم',
      base: 'عنبر دافئ، خشب الصندل، مسك أبيض'
    },
    quickNotes: ['عود كمبودي', 'زعفران', 'عنبر'],
    // يمكنك وضع رابط صورة حقيقية هنا مثل "images/royal-oud.jpg"
    image: '',
    theme: { bg: 'linear-gradient(145deg, #21190e, #0e0d0c)', liquid: '#b97a26', accent: '#f3d578' }
  },
  {
    id: 'noir-amber',
    name: 'عنبر الليل',
    enName: 'NOIR AMBER',
    category: 'men',
    categoryLabel: 'رجالي',
    badge: 'ثبات +24 ساعة',
    description: 'حضور رجالي واثق يمزج بين دخانية الجلود الإيطالية ودفء العنبر وحبوب التونكا.',
    prices: { 50: 550, 100: 890 },
    notes: {
      top: 'هيل أخضر، جريب فروت، جوزة الطيب',
      heart: 'جلود إيطالية فاخرة، لافندر فرنسي، قرفة',
      base: 'عنبر أسود، حبوب التونكا، نجيل الهند'
    },
    quickNotes: ['عنبر أسود', 'جلود', 'تونكا'],
    image: '',
    theme: { bg: 'linear-gradient(145deg, #1b1724, #0d0c12)', liquid: '#8a5a2b', accent: '#e5c158' }
  },
  {
    id: 'velvet-rose',
    name: 'مخمل الورد',
    enName: 'VELVET ROSE',
    category: 'women',
    categoryLabel: 'نسائي',
    badge: 'إصدار خاص',
    description: 'أنوثة ناعمة ومترفة تجمع بتلات الورد الدمشقي مع الفانيليا المدغشقرية والكشمير.',
    prices: { 50: 540, 100: 870 },
    notes: {
      top: 'كمثرى ناضجة، توت أحمر، يوسفي',
      heart: 'ورد دمشقي، ياسمين سامباك، فاوانيا',
      base: 'فانيليا مدغشقر، خشب الكشمير، مسك ناعم'
    },
    quickNotes: ['ورد دمشقي', 'فانيليا', 'كشمير'],
    image: '',
    theme: { bg: 'linear-gradient(145deg, #26131c, #100b0e)', liquid: '#a94865', accent: '#f3b7c8' }
  },
  {
    id: 'saffron-gold',
    name: 'ذهب الزعفران',
    enName: 'SAFFRON GOLD',
    category: 'unisex',
    categoryLabel: 'للجنسين',
    badge: 'توقيع الدار',
    description: 'عطر فخم متوازن يجمع بريق الزعفران ودفء الكراميل المملح مع أخشاب الأرز.',
    prices: { 50: 580, 100: 930 },
    notes: {
      top: 'زعفران ذهبي، لوز محمّص، ياسمين',
      heart: 'عنبر غريس، كراميل ناعم، خشب الأرز',
      base: 'راتنج التنوب، طحلب البلوط، مسك دافئ'
    },
    quickNotes: ['زعفران', 'عنبر غريس', 'أخشاب الأرز'],
    image: '',
    theme: { bg: 'linear-gradient(145deg, #241c0d, #100e0a)', liquid: '#cfa032', accent: '#fae08c' }
  },
  {
    id: 'emerald-woods',
    name: 'أخشاب الزمرد',
    enName: 'EMERALD WOODS',
    category: 'men',
    categoryLabel: 'رجالي',
    badge: 'منعش وفواح',
    description: 'انتعاش صباحي راقٍ من البرغموت والباتشولي والأخشاب العطرية يناسب العمل واليوم الطويل.',
    prices: { 50: 520, 100: 840 },
    notes: {
      top: 'برغموت كالابريا، ليمون صقلي، نعناع بري',
      heart: 'أوراق البنفسج، إبرة الراعي، مريمية',
      base: 'باتشولي إندونيسي، خشب الأرز، أمبروكسان'
    },
    quickNotes: ['برغموت', 'باتشولي', 'أمبروكسان'],
    image: '',
    theme: { bg: 'linear-gradient(145deg, #10211c, #0a100e)', liquid: '#2f7a62', accent: '#8ad4b8' }
  },
  {
    id: 'midnight-musk',
    name: 'مسك السكون',
    enName: 'MIDNIGHT MUSK',
    category: 'unisex',
    categoryLabel: 'للجنسين',
    badge: 'هادئ وجذاب',
    description: 'نقاء المسك الملكي الممزوج بالسوسن الأبيض وخشب الصندل لإحساس نظيف وراقٍ طوال اليوم.',
    prices: { 50: 510, 100: 820 },
    notes: {
      top: 'أزهار بيضاء، ألدهيدات ناعمة، شاي أبيض',
      heart: 'سوسن فلورنسي، مسك أبيض نقي، زهرة القطن',
      base: 'خشب الصندل، بذور الأمبريت، عنبر خفيف'
    },
    quickNotes: ['مسك نقي', 'سوسن أبيض', 'صندل'],
    image: '',
    theme: { bg: 'linear-gradient(145deg, #181c26, #0b0d12)', liquid: '#6d7a99', accent: '#d6def2' }
  }
];

// Track selected bottle size (50ml or 100ml) for each product
const selectedSizes = {};
PRODUCTS.forEach((p) => {
  selectedSizes[p.id] = 100;
});

// ================= HELPER FUNCTIONS =================

/**
 * Builds a ready-to-send WhatsApp link with a pre-filled Arabic message.
 */
function buildWhatsAppUrl(message) {
  return `https://wa.me/${CONFIG.whatsappNumber}?text=${encodeURIComponent(message)}`;
}

/**
 * Generates a studio-lit luxury SVG perfume bottle branded with ATHAR
 * so every card looks crisp even before adding custom product photos.
 */
function createBottleSVG(product) {
  const { liquid, accent } = product.theme;
  const uid = product.id;

  return `
    <svg viewBox="0 0 240 310" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="${product.name}">
      <defs>
        <linearGradient id="cap-${uid}" x1="0%" y1="0%" x2="100%" y2="0%">
          <stop offset="0%" stop-color="#6e5312"/>
          <stop offset="35%" stop-color="${accent}"/>
          <stop offset="65%" stop-color="#c99c2b"/>
          <stop offset="100%" stop-color="#5a430d"/>
        </linearGradient>
        <linearGradient id="glass-${uid}" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stop-color="rgba(255,255,255,0.22)"/>
          <stop offset="45%" stop-color="rgba(255,255,255,0.04)"/>
          <stop offset="100%" stop-color="rgba(0,0,0,0.45)"/>
        </linearGradient>
        <linearGradient id="liq-${uid}" x1="0%" y1="0%" x2="0%" y2="100%">
          <stop offset="0%" stop-color="${liquid}" stop-opacity="0.9"/>
          <stop offset="100%" stop-color="#1a1208" stop-opacity="0.95"/>
        </linearGradient>
        <radialGradient id="glow-${uid}" cx="50%" cy="55%" r="50%">
          <stop offset="0%" stop-color="${accent}" stop-opacity="0.28"/>
          <stop offset="100%" stop-color="${accent}" stop-opacity="0"/>
        </radialGradient>
      </defs>

      <!-- Studio Glow -->
      <ellipse cx="120" cy="185" rx="95" ry="95" fill="url(#glow-${uid})"/>
      <ellipse cx="120" cy="292" rx="70" ry="10" fill="rgba(0,0,0,0.55)"/>

      <!-- Luxury Cap -->
      <rect x="88" y="24" width="64" height="52" rx="6" fill="url(#cap-${uid})"/>
      <rect x="94" y="76" width="52" height="14" rx="2" fill="#18181c" stroke="${accent}" stroke-width="1"/>
      <rect x="102" y="90" width="36" height="12" fill="url(#cap-${uid})"/>

      <!-- Bottle Outer Glass -->
      <rect x="48" y="102" width="144" height="184" rx="18" fill="#141418" stroke="${accent}" stroke-opacity="0.55" stroke-width="1.5"/>

      <!-- Perfume Liquid Inside -->
      <rect x="57" y="122" width="126" height="152" rx="12" fill="url(#liq-${uid})"/>

      <!-- Glass Specular Highlights -->
      <rect x="48" y="102" width="144" height="184" rx="18" fill="url(#glass-${uid})"/>
      <rect x="60" y="112" width="10" height="160" rx="5" fill="rgba(255,255,255,0.16)"/>
      <rect x="172" y="116" width="5" height="152" rx="2.5" fill="rgba(255,255,255,0.09)"/>

      <!-- Luxury Front Label -->
      <rect x="70" y="144" width="100" height="106" rx="6" fill="#0d0d10" stroke="${accent}" stroke-width="1.2"/>
      <rect x="75" y="149" width="90" height="96" rx="4" fill="none" stroke="${accent}" stroke-opacity="0.35" stroke-width="0.7"/>

      <text x="120" y="176" text-anchor="middle" fill="${accent}" font-family="Amiri, serif" font-size="24" font-weight="700">أثَـر</text>
      <line x1="92" y1="186" x2="148" y2="186" stroke="${accent}" stroke-opacity="0.55" stroke-width="0.8"/>
      <text x="120" y="204" text-anchor="middle" fill="#f6f3ec" font-family="Cairo, sans-serif" font-size="9.5" font-weight="700" letter-spacing="1.6">${product.enName}</text>
      <text x="120" y="222" text-anchor="middle" fill="#a8a49b" font-family="Cairo, sans-serif" font-size="7.5" letter-spacing="1.2">EXTRAIT DE PARFUM</text>
      <text x="120" y="236" text-anchor="middle" fill="${accent}" font-family="Cairo, sans-serif" font-size="7">35% CONCENTRATION</text>
    </svg>
  `;
}

// ================= RENDERING =================

function renderHeroBottle() {
  const heroContainer = document.getElementById('heroBottleVisual');
  if (heroContainer) {
    heroContainer.innerHTML = createBottleSVG(PRODUCTS[0]);
  }
}

function renderProducts(filter = 'all') {
  const grid = document.getElementById('productsGrid');
  if (!grid) return;

  const filtered = filter === 'all'
    ? PRODUCTS
    : PRODUCTS.filter((item) => item.category === filter);

  grid.innerHTML = filtered.map((product) => {
    const activeSize = selectedSizes[product.id];
    const currentPrice = product.prices[activeSize];
    const orderMsg = `مرحباً ${CONFIG.brandName}، أرغب في طلب عطر "${product.name} (${product.enName})" بحجم ${activeSize} مل بسعر ${currentPrice} ${CONFIG.currency}.`;
    const mediaMarkup = product.image
      ? `<img src="${product.image}" alt="${product.name}" loading="lazy" />`
      : createBottleSVG(product);

    return `
      <article class="product-card" data-product-id="${product.id}">
        <div class="product-media" style="background: ${product.theme.bg}">
          <span class="product-badge">${product.badge}</span>
          <span class="product-cat-pill">${product.categoryLabel}</span>
          ${mediaMarkup}
        </div>

        <div class="product-body">
          <div class="product-title-row">
            <h3 class="product-name">${product.name}</h3>
            <span class="product-en">${product.enName}</span>
          </div>

          <p class="product-desc">${product.description}</p>

          <div class="product-notes-preview">
            ${product.quickNotes.map((n) => `<span class="note-chip">${n}</span>`).join('')}
          </div>

          <div class="product-controls">
            <div class="size-selector" role="group" aria-label="اختر حجم العطر">
              <button class="size-btn ${activeSize === 50 ? 'active' : ''}" data-action="size" data-id="${product.id}" data-size="50">50 مل</button>
              <button class="size-btn ${activeSize === 100 ? 'active' : ''}" data-action="size" data-id="${product.id}" data-size="100">100 مل</button>
            </div>
            <div class="product-price" id="price-${product.id}">${currentPrice} ${CONFIG.currency}</div>
          </div>

          <div class="product-actions">
            <a href="${buildWhatsAppUrl(orderMsg)}" class="btn btn-whatsapp btn-sm" id="wa-${product.id}" target="_blank" rel="noopener noreferrer">
              <i class="fa-brands fa-whatsapp"></i>
              <span>اطلب عبر واتساب</span>
            </a>
            <button class="btn-notes" data-action="notes" data-id="${product.id}">
              <i class="fa-solid fa-layer-group"></i>
              <span>الهرم العطري</span>
            </button>
          </div>
        </div>
      </article>
    `;
  }).join('');
}

// ================= INTERACTIONS =================

function setupProductInteractions() {
  const grid = document.getElementById('productsGrid');
  if (!grid) return;

  grid.addEventListener('click', (e) => {
    const sizeBtn = e.target.closest('[data-action="size"]');
    if (sizeBtn) {
      const id = sizeBtn.dataset.id;
      const size = Number(sizeBtn.dataset.size);
      const product = PRODUCTS.find((p) => p.id === id);
      if (!product) return;

      selectedSizes[id] = size;
      const price = product.prices[size];

      // Update active button state within the card
      const card = sizeBtn.closest('.product-card');
      card.querySelectorAll('.size-btn').forEach((btn) => btn.classList.remove('active'));
      sizeBtn.classList.add('active');

      // Update displayed price & WhatsApp message dynamically
      const priceEl = document.getElementById(`price-${id}`);
      if (priceEl) priceEl.textContent = `${price} ${CONFIG.currency}`;

      const waBtn = document.getElementById(`wa-${id}`);
      if (waBtn) {
        const msg = `مرحباً ${CONFIG.brandName}، أرغب في طلب عطر "${product.name} (${product.enName})" بحجم ${size} مل بسعر ${price} ${CONFIG.currency}.`;
        waBtn.href = buildWhatsAppUrl(msg);
      }
      return;
    }

    const notesBtn = e.target.closest('[data-action="notes"]');
    if (notesBtn) {
      openNotesModal(notesBtn.dataset.id);
    }
  });
}

function setupCategoryFilters() {
  const filterButtons = document.querySelectorAll('.filter-btn');
  filterButtons.forEach((btn) => {
    btn.addEventListener('click', () => {
      filterButtons.forEach((b) => {
        b.classList.remove('active');
        b.setAttribute('aria-selected', 'false');
      });
      btn.classList.add('active');
      btn.setAttribute('aria-selected', 'true');
      renderProducts(btn.dataset.filter);
    });
  });
}

// ================= MODAL LOGIC =================

function openNotesModal(productId) {
  const product = PRODUCTS.find((p) => p.id === productId);
  const modal = document.getElementById('notesModal');
  if (!product || !modal) return;

  const size = selectedSizes[product.id];
  const price = product.prices[size];
  const msg = `مرحباً ${CONFIG.brandName}، أرغب في طلب عطر "${product.name} (${product.enName})" بحجم ${size} مل بسعر ${price} ${CONFIG.currency}.`;

  document.getElementById('modalCategory').textContent = product.categoryLabel;
  document.getElementById('modalTitle').textContent = product.name;
  document.getElementById('modalEnName').textContent = product.enName;
  document.getElementById('modalDesc').textContent = product.description;
  document.getElementById('modalTopNotes').textContent = product.notes.top;
  document.getElementById('modalHeartNotes').textContent = product.notes.heart;
  document.getElementById('modalBaseNotes').textContent = product.notes.base;
  document.getElementById('modalSelectedSize').textContent = `الحجم المختار: ${size} مل`;
  document.getElementById('modalSelectedPrice').textContent = `${price} ${CONFIG.currency}`;
  document.getElementById('modalWhatsappBtn').href = buildWhatsAppUrl(msg);

  modal.classList.add('open');
  modal.setAttribute('aria-hidden', 'false');
  document.body.style.overflow = 'hidden';
}

function closeNotesModal() {
  const modal = document.getElementById('notesModal');
  if (!modal) return;
  modal.classList.remove('open');
  modal.setAttribute('aria-hidden', 'true');
  document.body.style.overflow = '';
}

function setupModal() {
  const modal = document.getElementById('notesModal');
  const closeBtn = document.getElementById('modalClose');
  if (closeBtn) closeBtn.addEventListener('click', closeNotesModal);
  if (modal) {
    modal.addEventListener('click', (e) => {
      if (e.target === modal) closeNotesModal();
    });
  }
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') closeNotesModal();
  });
}

// ================= COUNTDOWN TIMER =================

function setupCountdown() {
  const hoursEl = document.getElementById('cdHours');
  const minutesEl = document.getElementById('cdMinutes');
  const secondsEl = document.getElementById('cdSeconds');
  if (!hoursEl || !minutesEl || !secondsEl) return;

  let remainingSeconds = CONFIG.offerHoursDuration * 3600 + 42 * 60 + 15;

  const updateTimer = () => {
    if (remainingSeconds <= 0) {
      remainingSeconds = CONFIG.offerHoursDuration * 3600;
    }
    const hrs = Math.floor(remainingSeconds / 3600);
    const mins = Math.floor((remainingSeconds % 3600) / 60);
    const secs = remainingSeconds % 60;

    hoursEl.textContent = String(hrs).padStart(2, '0');
    minutesEl.textContent = String(mins).padStart(2, '0');
    secondsEl.textContent = String(secs).padStart(2, '0');
    remainingSeconds--;
  };

  updateTimer();
  setInterval(updateTimer, 1000);
}

// ================= FAQ ACCORDION =================

function setupAccordion() {
  const items = document.querySelectorAll('.accordion-item');
  items.forEach((item) => {
    const header = item.querySelector('.accordion-header');
    header.addEventListener('click', () => {
      const isActive = item.classList.contains('active');
      items.forEach((i) => {
        i.classList.remove('active');
        i.querySelector('.accordion-header').setAttribute('aria-expanded', 'false');
      });
      if (!isActive) {
        item.classList.add('active');
        header.setAttribute('aria-expanded', 'true');
      }
    });
  });
}

// ================= NAVIGATION, SCROLL & WHATSAPP LINKS =================

function setupNavigationAndScroll() {
  const navbar = document.getElementById('navbar');
  const backToTop = document.getElementById('backToTop');
  const menuToggle = document.getElementById('menuToggle');
  const mobileDrawer = document.getElementById('mobileDrawer');
  const drawerClose = document.getElementById('drawerClose');

  window.addEventListener('scroll', () => {
    const y = window.scrollY;
    if (navbar) navbar.classList.toggle('scrolled', y > 40);
    if (backToTop) backToTop.classList.toggle('show', y > 450);
  });

  if (backToTop) {
    backToTop.addEventListener('click', () => {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    });
  }

  const toggleDrawer = (open) => {
    if (!mobileDrawer) return;
    mobileDrawer.classList.toggle('open', open);
    mobileDrawer.setAttribute('aria-hidden', String(!open));
    if (menuToggle) menuToggle.setAttribute('aria-expanded', String(open));
    document.body.style.overflow = open ? 'hidden' : '';
  };

  if (menuToggle) menuToggle.addEventListener('click', () => toggleDrawer(true));
  if (drawerClose) drawerClose.addEventListener('click', () => toggleDrawer(false));
  if (mobileDrawer) {
    mobileDrawer.addEventListener('click', (e) => {
      if (e.target === mobileDrawer) toggleDrawer(false);
    });
    mobileDrawer.querySelectorAll('.drawer-link').forEach((link) => {
      link.addEventListener('click', () => toggleDrawer(false));
    });
  }

  // Scroll Reveal Animation via IntersectionObserver
  const revealObserver = new IntersectionObserver(
    (entries, observer) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add('visible');
          observer.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.12 }
  );

  document.querySelectorAll('.reveal').forEach((el) => revealObserver.observe(el));
}

function setupStaticWhatsAppLinks() {
  const generalMsg = `مرحباً ${CONFIG.brandName}، أريد استشارة سريعة لاختيار العطر الأنسب لي.`;
  document.querySelectorAll('.js-general-whatsapp').forEach((el) => {
    el.href = buildWhatsAppUrl(generalMsg);
  });

  const offerBtn = document.getElementById('offerWhatsappBtn');
  if (offerBtn) {
    const offerMsg = `مرحباً ${CONFIG.brandName}، أرغب في حجز باقة "أثر الملكية" (عطرين 100 مل + الثالث 50 مل هدية) بسعر 1,690 ${CONFIG.currency}.`;
    offerBtn.href = buildWhatsAppUrl(offerMsg);
  }
}

// ================= INIT =================
document.addEventListener('DOMContentLoaded', () => {
  renderHeroBottle();
  renderProducts('all');
  setupProductInteractions();
  setupCategoryFilters();
  setupModal();
  setupCountdown();
  setupAccordion();
  setupNavigationAndScroll();
  setupStaticWhatsAppLinks();
});
