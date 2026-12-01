/**
 * LUMA — SKIN, LASER & BOTANICAL SPA SANCTUARY (QUERÉTARO)
 * Main Application Logic:
 * - Official Packages & Promotions Catalog (All 15 Official LUMA Packages)
 * - Interactive Body Zone Selector & Smart Package Recommender
 * - Direct Financing Simulator ("Sin Intermediarios, Sin Tarjeta de Crédito")
 * - Skin Problem -> Solution Interactive Explorer
 * - Hero Showcase Carousel & Flyer Lightbox Modal
 */

const LUMA_PACKAGES = [
  // ================= PAQUETES DE APERTURA (1-4) =================
  {
    id: 'paq-1',
    category: 'apertura',
    badge: 'Apertura · +2 Regalo',
    categoryLabel: 'Paquete de Apertura',
    title: 'Paquete 1 · Dúo Esencial',
    zonesText: '2 Zonas a Elegir',
    sessionsText: '8 Sesiones + 2 Sesiones de Regalo (10 en total)',
    price: 3500,
    oldPrice: 4000,
    featured: true,
    roseStyle: false,
    flyerImg: 'assets/img/paquete-1.jpg',
    features: [
      '2 zonas del cuerpo a tu elección',
      '8 sesiones de depilación láser diodo',
      '+ 2 sesiones de regalo por apertura (10 totales)',
      'Protocolo dermo-calmante post-láser incluido',
      'Financiamiento directo sin tarjeta de crédito'
    ]
  },
  {
    id: 'paq-2',
    category: 'apertura',
    badge: 'Más Solicitado',
    categoryLabel: 'Paquete de Apertura',
    title: 'Paquete 2 · Trío Armonía',
    zonesText: '3 Zonas a Elegir',
    sessionsText: '8 Sesiones + 2 Sesiones de Regalo (10 en total)',
    price: 5500,
    oldPrice: 5999,
    featured: false,
    roseStyle: false,
    flyerImg: 'assets/img/paquete-2.jpg',
    features: [
      '3 zonas del cuerpo a tu elección',
      '8 sesiones de depilación láser avanzada',
      '+ 2 sesiones de regalo por apertura (10 totales)',
      'Hidratación botánica calmante en cada visita',
      'Financiamiento directo con nosotros sin buró'
    ]
  },
  {
    id: 'paq-3',
    category: 'apertura',
    badge: 'Máximo Valor',
    categoryLabel: 'Paquete de Apertura',
    title: 'Paquete 3 · Cinco Zonas',
    zonesText: '5 Zonas a Elegir',
    sessionsText: '8 Sesiones + 2 Sesiones de Regalo (10 en total)',
    price: 6500,
    oldPrice: 6999,
    featured: true,
    roseStyle: false,
    flyerImg: 'assets/img/paquete-3.jpg',
    features: [
      '5 zonas completas a tu elección',
      '8 sesiones + 2 sesiones de regalo por apertura',
      'Unificación de tono y prevención de foliculitis',
      'Seguimiento dermo-estético personalizado',
      'Financiamiento directo o pago con TDC/Débito'
    ]
  },
  {
    id: 'paq-4',
    category: 'apertura',
    badge: 'Ahorra $2,901',
    categoryLabel: 'Paquete de Apertura VIP',
    title: 'Paquete 4 · Cuerpo Completo',
    zonesText: 'Cuerpo Completo Total',
    sessionsText: '8 Sesiones + 2 Sesiones de Regalo (10 en total)',
    price: 9599,
    oldPrice: 12500,
    featured: false,
    roseStyle: false,
    flyerImg: 'assets/img/paquete-4.jpg',
    features: [
      'Cobertura integral de Cuerpo Completo',
      '8 sesiones + 2 sesiones de regalo por apertura',
      'Experiencia de Spa Botánico y gel frío calmante',
      'Piel suave, lisa y libre de irritación permanente',
      'Financiamiento directo sin intermediarios'
    ]
  },

  // ================= PROMOCIONES ESPECIALES MUJER =================
  {
    id: 'mujer-axilas-bozo',
    category: 'mujer',
    badge: '55% OFF',
    categoryLabel: 'Promo Especial · Mujer',
    title: 'Axilas + Bozo',
    zonesText: '2 Zonas (Axilas + Bozo)',
    sessionsText: '10 Sesiones + 2 Sesiones de Regalo (12 en total)',
    price: 1500,
    oldPrice: 3300,
    featured: false,
    roseStyle: true,
    flyerImg: 'assets/img/promo-mujer-axilas-bozo.jpg',
    features: [
      '10 sesiones en Axilas y Bozo',
      '+ 2 sesiones adicionales de regalo (12 sesiones)',
      'Despigmentación progresiva y adiós a sombras',
      'Financiamiento directo, sin tarjeta de crédito'
    ]
  },
  {
    id: 'mujer-axilas-bikini',
    category: 'mujer',
    badge: '50% OFF',
    categoryLabel: 'Promo Especial · Mujer',
    title: 'Axilas + Bikini Delineado',
    zonesText: 'Axilas + Bikini Delineado',
    sessionsText: '10 Sesiones + 2 Sesiones de Regalo (12 en total)',
    price: 2000,
    oldPrice: 4000,
    featured: false,
    roseStyle: true,
    flyerImg: 'assets/img/promo-mujer-axilas-bikini.jpg',
    features: [
      '10 sesiones en Axilas + Bikini Delineado',
      '+ 2 sesiones de regalo incluidas (12 sesiones)',
      'Elimina vellos enterrados y foliculitis en zona íntima',
      'Financiamiento directo, sin tarjeta de crédito'
    ]
  },
  {
    id: 'mujer-3zonas-regalo',
    category: 'mujer',
    badge: '50% OFF + Regalo',
    categoryLabel: 'Promo Favorita · Mujer',
    title: 'Axilas + Bikini + Piernas',
    zonesText: '3 Zonas + Línea Interglútea Gratis',
    sessionsText: '10 Sesiones + Línea Interglútea de Regalo',
    price: 4500,
    oldPrice: 9000,
    featured: true,
    roseStyle: true,
    flyerImg: 'assets/img/promo-mujer-3zonas.jpg',
    features: [
      '10 sesiones en Axilas, Bikini y Piernas',
      '¡Línea Interglútea de REGALO en tu tratamiento!',
      'Adiós a la piel de fresa y textura irregular',
      'Financiamiento directo, sin tarjeta de crédito'
    ]
  },
  {
    id: 'mujer-completo',
    category: 'mujer',
    badge: '60% OFF',
    categoryLabel: 'Promo Integral · Mujer',
    title: 'Cuerpo Completo · Edición Especial',
    zonesText: 'Cuerpo Completo',
    sessionsText: '10 Sesiones Garantizadas',
    price: 7500,
    oldPrice: 18750,
    featured: false,
    roseStyle: true,
    flyerImg: 'assets/img/promo-mujer-completo.jpg',
    features: [
      '10 sesiones de Cuerpo Completo con 60% de descuento',
      'Libertad absoluta y suavidad de porcelana',
      'Trato cálido en cabina tipo Spa en Querétaro',
      'Financiamiento directo, sin tarjeta de crédito'
    ]
  },

  // ================= PROMOCIONES ESPECIALES HOMBRE =================
  {
    id: 'hombre-espalda-hombros',
    category: 'hombre',
    badge: '40% Descuento',
    categoryLabel: 'Láser para Hombres',
    title: 'Espalda + Hombros',
    zonesText: 'Espalda Completa + Hombros',
    sessionsText: '10 Sesiones + 2 Sesiones de Regalo (12 en total)',
    price: 3500,
    oldPrice: 5830,
    featured: false,
    roseStyle: false,
    flyerImg: 'assets/img/promo-hombre-espalda-hombros.jpg',
    features: [
      '10 sesiones en Espalda + Hombros',
      '+ 2 sesiones de regalo incluidas (12 sesiones)',
      'Especial para folículo masculino grueso y profundo',
      'Financiamiento directo, sin tarjeta de crédito'
    ]
  },
  {
    id: 'hombre-pecho-abdomen-barba',
    category: 'hombre',
    badge: '40% Descuento',
    categoryLabel: 'Láser para Hombres',
    title: 'Pecho + Abdomen + Delineado de Barba',
    zonesText: '3 Zonas Masculinas Clave',
    sessionsText: '10 Sesiones Completas',
    price: 4000,
    oldPrice: 6660,
    featured: true,
    roseStyle: false,
    flyerImg: 'assets/img/promo-hombre-pecho-abdomen.jpg',
    features: [
      '10 sesiones en Pecho + Abdomen + Delineado de Barba',
      'Elimina la foliculitis e irritación del cuello al afeitar',
      'Definición impecable y piel limpia sin granitos',
      'Financiamiento directo, sin tarjeta de crédito'
    ]
  },
  {
    id: 'hombre-completo',
    category: 'hombre',
    badge: '40% OFF + Regalo',
    categoryLabel: 'Láser para Hombres VIP',
    title: 'Cuerpo Completo Masculino',
    zonesText: 'Cuerpo Completo (No cubre zona íntima)',
    sessionsText: '10 Sesiones + 1 Sesión de Regalo en Zona a Elección',
    price: 7000,
    oldPrice: 11660,
    featured: false,
    roseStyle: false,
    flyerImg: 'assets/img/promo-hombre-completo.jpg',
    features: [
      '10 sesiones de Cuerpo Completo Masculino',
      '+ 1 sesión de regalo en zona a elección',
      'Ideal para deportistas y cuidado estético masculino',
      'Financiamiento directo, sin tarjeta de crédito'
    ]
  },

  // ================= COMBOS DÚO — PRECIOS POR DOS ZONAS =================
  {
    id: 'duo-axila-bikini',
    category: 'duos',
    badge: 'Combo 2 Zonas',
    categoryLabel: 'Precio Especial por Dos Zonas',
    title: 'Axila + Bikini',
    zonesText: 'Combina 2 Zonas · Por Sesión',
    sessionsText: 'Pago por Sesión Dúo Especial',
    price: 300,
    oldPrice: 500,
    featured: false,
    roseStyle: true,
    flyerImg: 'assets/img/promo-dos-zonas.jpg',
    features: [
      'Combina Axila + Bikini a precio especial por sesión',
      'Ideal para conocer nuestra tecnología láser sin dolor',
      'Incluye valoración dermo-lumínica en cabina',
      'Aceptamos efectivo, transferencia, TDC y débito'
    ]
  },
  {
    id: 'duo-barba-bigote',
    category: 'duos',
    badge: 'Combo 2 Zonas',
    categoryLabel: 'Precio Especial por Dos Zonas',
    title: 'Barba + Bigote',
    zonesText: 'Combina 2 Zonas Faciales',
    sessionsText: 'Pago por Sesión Dúo Especial',
    price: 399,
    oldPrice: 650,
    featured: false,
    roseStyle: false,
    flyerImg: 'assets/img/promo-dos-zonas.jpg',
    features: [
      'Combina Barba + Bigote a precio especial',
      'Olvídate de la irritación diaria del rastrillo',
      'Gel botánico calmante post-sesión incluido',
      'Aceptamos efectivo, transferencia, TDC y débito'
    ]
  },
  {
    id: 'duo-pecho-abdomen',
    category: 'duos',
    badge: 'Combo 2 Zonas',
    categoryLabel: 'Precio Especial por Dos Zonas',
    title: 'Pecho + Abdomen',
    zonesText: 'Combina 2 Zonas Corporales',
    sessionsText: 'Pago por Sesión Dúo Especial',
    price: 499,
    oldPrice: 800,
    featured: false,
    roseStyle: false,
    flyerImg: 'assets/img/promo-dos-zonas.jpg',
    features: [
      'Combina Pecho + Abdomen a precio especial',
      'Sesión rápida, cómoda y con enfriamiento de contacto',
      'Resultados visibles desde la primera aplicación',
      'Aceptamos efectivo, transferencia, TDC y débito'
    ]
  },
  {
    id: 'duo-espalda-hombros',
    category: 'duos',
    badge: 'Combo 2 Zonas',
    categoryLabel: 'Precio Especial por Dos Zonas',
    title: 'Espalda + Hombros',
    zonesText: 'Combina 2 Zonas Superiores',
    sessionsText: 'Pago por Sesión Dúo Especial',
    price: 499,
    oldPrice: 800,
    featured: false,
    roseStyle: false,
    flyerImg: 'assets/img/promo-dos-zonas.jpg',
    features: [
      'Combina Espalda + Hombros a precio especial',
      'Piel limpia, libre de vello y foliculitis',
      'Atención profesional en ambiente Spa Querétaro',
      'Aceptamos efectivo, transferencia, TDC y débito'
    ]
  }
];

const HERO_SLIDES = [
  {
    src: 'assets/img/brand-queretaro-spa.jpg',
    alt: 'LUMA Skin and Laser Querétaro Santuario Botánico'
  },
  {
    src: 'assets/img/brand-tu-piel-prioridad.jpg',
    alt: 'Depilación Láser Tu Piel Nuestra Prioridad LUMA'
  },
  {
    src: 'assets/img/brand-tecnologia-piel.jpg',
    alt: 'Tecnología para tu piel Cuidado para ti LUMA'
  },
  {
    src: 'assets/img/brand-hombres-hero.jpg',
    alt: 'Depilación Láser para Hombres LUMA'
  }
];

function formatMXN(amount) {
  return '$' + amount.toLocaleString('es-MX');
}

document.addEventListener('DOMContentLoaded', () => {
  // 1. Sticky Header Scroll Effect
  const header = document.getElementById('main-header');
  window.addEventListener('scroll', () => {
    if (window.scrollY > 30) {
      header.classList.add('scrolled');
    } else {
      header.classList.remove('scrolled');
    }
  });

  // 2. Mobile Navigation Toggle
  const mobileBtn = document.getElementById('mobile-menu-btn');
  const navMenu = document.getElementById('nav-menu');
  if (mobileBtn && navMenu) {
    mobileBtn.addEventListener('click', () => {
      navMenu.classList.toggle('open');
    });
    navMenu.querySelectorAll('a').forEach((link) => {
      link.addEventListener('click', () => navMenu.classList.remove('open'));
    });
  }

  // 3. Hero Arch Image Carousel
  const heroImg = document.getElementById('hero-carousel-img');
  const heroDots = document.querySelectorAll('.hero__slide-dot');
  let currentSlide = 0;

  function setHeroSlide(index) {
    currentSlide = index;
    if (!heroImg) return;
    heroImg.style.opacity = '0.3';
    setTimeout(() => {
      heroImg.src = HERO_SLIDES[currentSlide].src;
      heroImg.alt = HERO_SLIDES[currentSlide].alt;
      heroImg.style.opacity = '1';
    }, 240);
    heroDots.forEach((d, idx) => d.classList.toggle('active', idx === currentSlide));
  }

  heroDots.forEach((dot, idx) => {
    dot.addEventListener('click', () => setHeroSlide(idx));
  });

  setInterval(() => {
    if (document.hidden) return;
    setHeroSlide((currentSlide + 1) % HERO_SLIDES.length);
  }, 5200);

  // 5. Render Packages & Promotions Grid
  const packagesGrid = document.getElementById('packages-grid');
  const pkgTabs = document.querySelectorAll('.pkg-tab');

  function renderPackages(filterCategory = 'apertura') {
    if (!packagesGrid) return;
    const filtered =
      filterCategory === 'todos'
        ? LUMA_PACKAGES
        : LUMA_PACKAGES.filter((p) => p.category === filterCategory);

    packagesGrid.innerHTML = filtered
      .map(
        (pkg) => `
      <article class="pkg-card ${pkg.featured ? 'pkg-card--featured' : ''} ${
          pkg.roseStyle ? 'pkg-card--rose' : ''
        }">
        <div>
          <span class="pkg-card__ribbon">${pkg.badge}</span>
          <div class="pkg-card__category">${pkg.categoryLabel}</div>
          <h3 class="pkg-card__title">${pkg.title}</h3>
          <div class="pkg-card__zones-Highlight">${pkg.zonesText}</div>
          <div class="pkg-card__pricing">
            <span class="pkg-card__price">${formatMXN(pkg.price)}</span>
            ${
              pkg.oldPrice
                ? `<span class="pkg-card__old-price">${formatMXN(pkg.oldPrice)}</span>`
                : ''
            }
          </div>
          <ul class="pkg-card__feature-list">
            ${pkg.features
              .map(
                (f) => `
              <li>
                <span class="pkg-card__check">✦</span>
                <span>${f}</span>
              </li>
            `
              )
              .join('')}
          </ul>
        </div>
        <div class="pkg-card__actions">
          <button type="button" class="btn ${
            pkg.featured ? 'btn--cta-glow' : 'btn--primary'
          }" onclick="selectPackageForCalculator('${pkg.id}')">
            <span class="btn__sparkle">✦</span>
            <span>Cotizar y Apartar Paquete</span>
          </button>
          <button type="button" class="pkg-card__flyer-btn" onclick="openFlyerModal('${
            pkg.flyerImg
          }', '${pkg.title} — ${formatMXN(pkg.price)}')">
            👁 Ver Flyer Oficial LUMA
          </button>
        </div>
      </article>
    `
      )
      .join('');
  }

  pkgTabs.forEach((tab) => {
    tab.addEventListener('click', () => {
      pkgTabs.forEach((t) => t.classList.remove('active'));
      tab.classList.add('active');
      renderPackages(tab.getAttribute('data-category'));
    });
  });

  renderPackages('apertura');

  // 6. Interactive Problem -> Solution Cards
  const psCards = document.querySelectorAll('.ps-card');
  psCards.forEach((card) => {
    card.addEventListener('click', () => {
      psCards.forEach((c) => c.classList.remove('active'));
      card.classList.add('active');
    });
  });

  // 7. Interactive Package Customizer & Direct Financing Simulator
  const calcSelect = document.getElementById('calc-package-select');
  const zoneChips = document.querySelectorAll('.zone-chip');
  const planOptions = document.querySelectorAll('.plan-option');
  const recommendationBanner = document.getElementById('zone-recommendation-text');

  let activePlanMonths = 1; // 1 = Contado, 3 = 3 Pagos Directos, 6 = 6 Pagos Directos

  if (calcSelect) {
    calcSelect.innerHTML = LUMA_PACKAGES.map(
      (p) =>
        `<option value="${p.id}">${p.title} (${p.zonesText}) — ${formatMXN(
          p.price
        )}</option>`
    ).join('');

    calcSelect.addEventListener('change', updateCalculatorSummary);
  }

  // Body Zone Chips smart package matcher
  zoneChips.forEach((chip) => {
    chip.addEventListener('click', () => {
      chip.classList.toggle('selected');
      const selectedZones = Array.from(
        document.querySelectorAll('.zone-chip.selected')
      ).map((el) => el.getAttribute('data-zone'));

      const count = selectedZones.length;
      if (count === 0) {
        if (recommendationBanner) {
          recommendationBanner.textContent =
            'Selecciona las zonas que te interesan para sugerirte el paquete ideal de LUMA.';
        }
        return;
      }

      // Smart match based on zones selected
      let recommendedId = 'paq-1';
      if (
        count === 2 &&
        selectedZones.includes('Axilas') &&
        selectedZones.includes('Bozo')
      ) {
        recommendedId = 'mujer-axilas-bozo';
      } else if (
        count === 2 &&
        selectedZones.includes('Axilas') &&
        selectedZones.includes('Bikini')
      ) {
        recommendedId = 'mujer-axilas-bikini';
      } else if (
        count === 3 &&
        selectedZones.includes('Axilas') &&
        selectedZones.includes('Bikini') &&
        selectedZones.includes('Piernas')
      ) {
        recommendedId = 'mujer-3zonas-regalo';
      } else if (
        count === 2 &&
        selectedZones.includes('Espalda') &&
        selectedZones.includes('Hombros')
      ) {
        recommendedId = 'hombre-espalda-hombros';
      } else if (count <= 2) {
        recommendedId = 'paq-1';
      } else if (count === 3) {
        recommendedId = 'paq-2';
      } else if (count <= 5) {
        recommendedId = 'paq-3';
      } else {
        recommendedId = 'paq-4';
      }

      if (calcSelect) {
        calcSelect.value = recommendedId;
        updateCalculatorSummary();
      }

      const matchedPkg = LUMA_PACKAGES.find((p) => p.id === recommendedId);
      if (recommendationBanner && matchedPkg) {
        recommendationBanner.innerHTML = `✨ Por tus <strong>${count} zona(s)</strong> (${selectedZones.join(
          ', '
        )}), te recomendamos: <strong>${matchedPkg.title}</strong> (${formatMXN(
          matchedPkg.price
        )}).`;
      }
    });
  });

  planOptions.forEach((opt) => {
    opt.addEventListener('click', () => {
      planOptions.forEach((o) => o.classList.remove('active'));
      opt.classList.add('active');
      activePlanMonths = parseInt(opt.getAttribute('data-months'), 10) || 1;
      updateCalculatorSummary();
    });
  });

  function updateCalculatorSummary() {
    if (!calcSelect) return;
    const pkgId = calcSelect.value;
    const pkg = LUMA_PACKAGES.find((p) => p.id === pkgId) || LUMA_PACKAGES[0];

    const nameEl = document.getElementById('summary-pkg-name');
    const sessionsEl = document.getElementById('summary-pkg-sessions');
    const oldPriceEl = document.getElementById('summary-old-price');
    const savingsEl = document.getElementById('summary-savings');
    const totalEl = document.getElementById('summary-total-price');
    const installmentLabelEl = document.getElementById('summary-installment-label');
    const installmentValEl = document.getElementById('summary-installment-val');
    const bookingPkgInput = document.getElementById('booking-package-input');

    if (nameEl) nameEl.textContent = pkg.title;
    if (sessionsEl) sessionsEl.textContent = pkg.sessionsText;
    if (oldPriceEl)
      oldPriceEl.textContent = pkg.oldPrice ? formatMXN(pkg.oldPrice) : formatMXN(pkg.price);
    const saved = pkg.oldPrice ? pkg.oldPrice - pkg.price : 0;
    if (savingsEl) savingsEl.textContent = saved > 0 ? '-' + formatMXN(saved) : '$0';
    if (totalEl) totalEl.textContent = formatMXN(pkg.price);

    if (activePlanMonths === 1) {
      if (installmentLabelEl) installmentLabelEl.textContent = 'Pago Único (Contado / TDC):';
      if (installmentValEl) installmentValEl.textContent = formatMXN(pkg.price);
    } else {
      const perPayment = Math.ceil(pkg.price / activePlanMonths);
      if (installmentLabelEl)
        installmentLabelEl.textContent = `${activePlanMonths} Pagos Directos LUMA (Sin Tarjeta):`;
      if (installmentValEl)
        installmentValEl.textContent = `${formatMXN(perPayment)} / pago`;
    }

    if (bookingPkgInput) {
      bookingPkgInput.value = `${pkg.title} (${formatMXN(pkg.price)})`;
    }
  }

  updateCalculatorSummary();

  // Expose helper to select package from any card and scroll to calculator
  window.selectPackageForCalculator = function (pkgId) {
    if (calcSelect) {
      calcSelect.value = pkgId;
      updateCalculatorSummary();
    }
    const calcSection = document.getElementById('financiamiento');
    if (calcSection) {
      calcSection.scrollIntoView({ behavior: 'smooth' });
    }
  };

  // 8. FAQ Accordion
  const faqItems = document.querySelectorAll('.faq-item');
  faqItems.forEach((item) => {
    const btn = item.querySelector('.faq-question');
    if (btn) {
      btn.addEventListener('click', () => {
        item.classList.toggle('open');
      });
    }
  });

  // 9. Flyer Lightbox Modal
  const modal = document.getElementById('flyer-modal');
  const modalImg = document.getElementById('flyer-modal-img');
  const modalCaption = document.getElementById('flyer-modal-caption');

  window.openFlyerModal = function (imgSrc, captionText) {
    if (!modal || !modalImg) return;
    modalImg.src = imgSrc;
    if (modalCaption) modalCaption.textContent = captionText || 'LUMA Skin and Laser';
    modal.classList.add('open');
  };

  window.closeFlyerModal = function () {
    if (modal) modal.classList.remove('open');
  };

  if (modal) {
    modal.addEventListener('click', (e) => {
      if (e.target === modal) window.closeFlyerModal();
    });
  }

  // 10. Booking Form Handler
  const bookingForm = document.getElementById('luma-booking-form');
  const bookingFeedback = document.getElementById('booking-feedback');
  if (bookingForm) {
    bookingForm.addEventListener('submit', (e) => {
      e.preventDefault();
      const clientName = document.getElementById('booking-name').value;
      const clientPkg = document.getElementById('booking-package-input').value;
      if (bookingFeedback) {
        bookingFeedback.style.display = 'block';
        bookingFeedback.innerHTML = `
          <strong>¡Solicitud lista, ${clientName}!</strong><br/>
          Tu pre-registro para <em>${clientPkg}</em> con beneficio de apertura y financiamiento directo en <strong>LUMA Querétaro (@luma_skin)</strong> ha sido generado.
        `;
      }
    });
  }
});
