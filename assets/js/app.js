/* ==========================================================================
   Feastory Landing Page Script
   ========================================================================== */

document.addEventListener('DOMContentLoaded', () => {
  const {
    CITIES,
    CATEGORIES,
    ARTICLES,
    formatRupiah,
    getCleanWhatsAppNumber,
    buildWhatsAppUrl
  } = window.FEASTORY;

  const $ = (selector) => document.querySelector(selector);
  const $$ = (selector) => [...document.querySelectorAll(selector)];

  const REDUCED_MOTION = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const HAS_GSAP = !REDUCED_MOTION && Boolean(window.gsap && window.ScrollTrigger);

  if (HAS_GSAP) {
    gsap.registerPlugin(ScrollTrigger);
  }

  /* ------------------------------------------------------------------------
     1. State & Helpers
     ------------------------------------------------------------------------ */

  const ARCH_TONES = ['#D8C8B4', '#CBB7A0', '#E4D8C8', '#BFA690'];

  let currentCity = CITIES[0];
  let currentCatId = 'venue';
  let currentSort = '';
  let currentArticleFilter = 'Semua';
  let guestCount = 300;
  let seenRows = new Set();
  let lastTriggerEl = null;

  const calculatorSelection = {
    venue: [1, 1],
    katering: [1, 1],
    dekorasi: [1, 0],
    rias: [0, 1],
    media: [1, 1],
    musik: [0, 0],
    wo: [0, 0]
  };

  const getCategory = (id) => CATEGORIES.find((cat) => cat.id === id);

  const calculatePriceRange = (category, pkg) => {
    const step = category.perPax ? 5000 : 100000;
    return [pkg[2], pkg[3]].map(
      (value) => Math.round((value * currentCity.multiplier) / step) * step
    );
  };

  const tweenRupiah = (element, targetValue) => {
    const startValue = element._value || 0;
    element._value = targetValue;

    if (!HAS_GSAP || startValue === targetValue) {
      element.textContent = formatRupiah(targetValue);
      return;
    }

    const counter = { value: startValue };
    gsap.to(counter, {
      value: targetValue,
      duration: 0.65,
      ease: 'power3.out',
      onUpdate: () => {
        element.textContent = formatRupiah(counter.value);
      }
    });
  };

  /* ------------------------------------------------------------------------
     2. Render Functions
     ------------------------------------------------------------------------ */

  function renderCities() {
    const grid = $('#grid');
    grid.innerHTML = CITIES.map((city, index) => {
      const tone = ARCH_TONES[index % ARCH_TONES.length];
      if (city.soon) {
        return `
          <div class="arch soon" style="--c:${tone}">
            <span class="al">
              <b>${city.name}</b>
              <small>Segera hadir</small>
            </span>
          </div>
        `;
      }

      const isSelected = city === currentCity;
      const startCatering = formatRupiah(Math.round((65e3 * city.multiplier) / 5e3) * 5e3);
      return `
        <button
          type="button"
          class="arch${isSelected ? ' on' : ''}"
          data-city="${city.id}"
          aria-pressed="${isSelected}"
          style="--c:${tone};background-image:url('assets/img/${city.id}.jpg')"
        >
          <em>Terpilih</em>
          <span class="al">
            <b>${city.name}</b>
            <small>Katering mulai ${startCatering}/pax</small>
          </span>
        </button>
      `;
    }).join('');
  }

  function renderTabs() {
    const tabList = $('#tabs');
    $$('#tabs button').forEach((btn) => btn.remove());

    CATEGORIES.forEach((cat) => {
      const button = document.createElement('button');
      button.type = 'button';
      button.id = `tab-${cat.id}`;
      button.textContent = cat.name;
      button.setAttribute('role', 'tab');
      button.dataset.cat = cat.id;
      button.setAttribute('aria-selected', String(cat.id === currentCatId));
      button.setAttribute('aria-controls', 'pks');
      tabList.appendChild(button);
    });

    movePill();
  }

  function movePill() {
    const activeTab = $('#tabs [aria-selected="true"]');
    const pill = $('#pill');
    if (activeTab && pill) {
      pill.style.width = `${activeTab.offsetWidth}px`;
      pill.style.transform = `translateX(${activeTab.offsetLeft}px)`;
    }
  }

  function renderPackages() {
    const category = getCategory(currentCatId);
    const listEl = $('#pks');
    listEl.setAttribute('aria-labelledby', `tab-${category.id}`);

    const items = category.packages.map((pkg) => ({
      pkg,
      range: calculatePriceRange(category, pkg)
    }));

    if (currentSort) {
      items.sort((a, b) =>
        currentSort === 'asc' ? a.range[0] - b.range[0] : b.range[0] - a.range[0]
      );
    }

    $('#info').textContent = `${items.length} paket ${category.name.toLowerCase()} di ${currentCity.name}`;

    if (!items.length) {
      listEl.innerHTML = `
        <li class="empty-state">
          <p>Belum ada paket tersedia untuk kategori ${category.name} di ${currentCity.name}.</p>
          <button type="button" class="btn o" id="reset-cat">Kembali ke Venue</button>
        </li>
      `;
      const resetBtn = $('#reset-cat');
      if (resetBtn) {
        resetBtn.addEventListener('click', () => selectCategory('venue'));
      }
      return;
    }

    listEl.innerHTML = items.map(({ pkg, range }) => {
      const waText = `Halo Feastory, saya tertarik paket ${pkg[0]} (${category.name}) di ${currentCity.name}.`;
      return `
        <li class="pk">
          <small>${category.name}</small>
          <h3>${pkg[0]}</h3>
          <p>${pkg[1]}</p>
          <div class="pr">
            <span>Harga ${category.unit}</span>
            <b><i data-tween="${range[0]}"></i> - <i data-tween="${range[1]}"></i></b>
          </div>
          <a class="btn o" href="${buildWhatsAppUrl(waText)}" target="_blank" rel="noopener">
            Pesan via WhatsApp
          </a>
        </li>
      `;
    }).join('');

    $$('#pks [data-tween]').forEach((el) => tweenRupiah(el, Number(el.dataset.tween)));

    if (HAS_GSAP) {
      gsap.from('#pks .pk', {
        y: 24,
        opacity: 0,
        duration: 0.65,
        stagger: 0.08,
        ease: 'power3.out',
        clearProps: 'all'
      });
    }
  }

  function renderCalculatorOptions() {
    $('#opts').innerHTML = CATEGORIES.map((cat) => {
      const [checked, pkgIndex] = calculatorSelection[cat.id];
      const optionsMarkup = cat.packages
        .map((pkg, idx) => {
          const minPrice = formatRupiah(calculatePriceRange(cat, pkg)[0]).slice(3);
          return `<option value="${idx}"${idx === pkgIndex ? ' selected' : ''}>${pkg[0]} (${minPrice}+)</option>`;
        })
        .join('');

      return `
        <div class="opt${checked ? ' on' : ''}">
          <label>
            <input type="checkbox" data-cat="${cat.id}"${checked ? ' checked' : ''}>
            <span class="bx" aria-hidden="true">
              <svg viewBox="0 0 20 20"><path d="M4 10.5l4 4 8-9"/></svg>
            </span>
            <span>${cat.name}<br><small>${cat.unit}</small></span>
          </label>
          <select data-select="${cat.id}"${checked ? '' : ' disabled'} aria-label="Paket ${cat.name}">
            ${optionsMarkup}
          </select>
        </div>
      `;
    }).join('');
  }

  function renderReceipt() {
    let minTotal = 0;
    let maxTotal = 0;
    let rowsHtml = '';
    const messageLines = [];
    const nextRows = new Set();

    CATEGORIES.forEach((cat) => {
      const [checked, pkgIndex] = calculatorSelection[cat.id];
      if (!checked) return;

      const pkg = cat.packages[pkgIndex];
      const range = calculatePriceRange(cat, pkg);
      const multiplier = cat.perPax ? guestCount : 1;
      const minCost = range[0] * multiplier;
      const maxCost = range[1] * multiplier;

      minTotal += minCost;
      maxTotal += maxCost;

      const rowKey = cat.id + pkgIndex;
      nextRows.add(rowKey);
      messageLines.push(`- ${cat.name}: ${pkg[0]}`);

      rowsHtml += `
        <li class="${seenRows.has(rowKey) ? '' : 'new'}">
          <div class="rw">
            <span>${cat.name}</span>
            <i></i>
            <span>${formatRupiah(minCost).slice(3)} - ${formatRupiah(maxCost).slice(3)}</span>
          </div>
          <small>${pkg[0]}${multiplier > 1 ? `, ${guestCount} pax` : ''}</small>
        </li>
      `;
    });

    seenRows = nextRows;

    $('#rows').innerHTML =
      rowsHtml || '<li><small>Centang layanan di sebelah kiri untuk mulai menghitung.</small></li>';
    $('#nm').textContent = `${currentCity.name}, dalam rupiah`;

    tweenRupiah($('#tmin'), minTotal);
    tweenRupiah($('#tmax'), maxTotal);

    const summaryText = messageLines.length
      ? `Halo Feastory, saya ingin konsultasi.\nKota: ${currentCity.name}\nTamu: ${guestCount} pax\n${messageLines.join('\n')}\nEstimasi: ${formatRupiah(minTotal)} - ${formatRupiah(maxTotal)}`
      : `Halo Feastory, saya ingin konsultasi paket pernikahan di ${currentCity.name} untuk sekitar ${guestCount} tamu.`;

    $('#ns').href = buildWhatsAppUrl(summaryText);
  }

  function renderArticleFilters() {
    const categories = ['Semua', ...new Set(ARTICLES.map((item) => item.category))];
    $('#art-filters').innerHTML = categories
      .map(
        (cat) => `
        <button
          type="button"
          class="art-filter"
          data-art-filter="${cat}"
          aria-pressed="${cat === currentArticleFilter}"
        >
          ${cat}
        </button>
      `
      )
      .join('');
  }

  function renderArticles() {
    const container = $('#art-layout');
    const filtered =
      currentArticleFilter === 'Semua'
        ? ARTICLES.slice(0, 4)
        : ARTICLES.filter((item) => item.category === currentArticleFilter).slice(0, 4);

    if (!filtered.length) {
      container.innerHTML = `
        <div class="empty-state" style="grid-column:1/-1">
          <p>Tidak ada artikel pada topik "${currentArticleFilter}".</p>
          <button type="button" class="btn o" id="reset-art-filter">Tampilkan semua artikel</button>
        </div>
      `;
      $('#reset-art-filter').addEventListener('click', () => {
        currentArticleFilter = 'Semua';
        renderArticleFilters();
        renderArticles();
      });
      return;
    }

    const [featured, ...rest] = filtered;

    const featuredMedia = featured.img
      ? `<div class="art-cover"><img src="${featured.img}" alt="${featured.imgAlt}" loading="lazy"></div>`
      : `<div class="art-cover"><div class="art-cover-fallback">${featured.category}</div></div>`;

    const featuredMarkup = `
      <article class="art-feature">
        ${featuredMedia}
        <div class="art-feature-body">
          <div class="art-meta">
            <span>${featured.category}</span>
            <span>${featured.readTime}</span>
          </div>
          <h3>${featured.title}</h3>
          <p>${featured.summary}</p>
          <button type="button" class="btn o" data-article-id="${featured.id}">
            Baca panduan
          </button>
        </div>
      </article>
    `;

    const secondaryMarkup = rest.length
      ? `
        <div class="art-list">
          ${rest
            .map((article) => {
              const hasThumb = Boolean(article.img);
              return `
                <article class="art-row${hasThumb ? ' has-thumb' : ''}">
                  ${
                    hasThumb
                      ? `<div class="art-thumb"><img src="${article.img}" alt="${article.imgAlt}" loading="lazy"></div>`
                      : ''
                  }
                  <div class="art-row-content">
                    <div class="art-meta">
                      <span>${article.category}</span>
                      <span>${article.readTime}</span>
                    </div>
                    <h3>${article.title}</h3>
                    <p>${article.summary}</p>
                    <button type="button" class="art-link" data-article-id="${article.id}">
                      Baca selengkapnya
                    </button>
                  </div>
                </article>
              `;
            })
            .join('')}
        </div>
      `
      : `
        <div class="empty-state">
          <p>Menampilkan 1 panduan utama untuk topik ${currentArticleFilter}.</p>
          <button type="button" class="btn o" id="show-all-art">Lihat semua topik</button>
        </div>
      `;

    container.innerHTML = featuredMarkup + secondaryMarkup;

    const showAllBtn = $('#show-all-art');
    if (showAllBtn) {
      showAllBtn.addEventListener('click', () => {
        currentArticleFilter = 'Semua';
        renderArticleFilters();
        renderArticles();
      });
    }

    $$('#art-layout img').forEach((img) => {
      img.addEventListener('error', () => {
        const box = img.parentElement;
        img.remove();
        if (box.classList.contains('art-cover')) {
          box.innerHTML = '<div class="art-cover-fallback">Feastory Panduan</div>';
        } else {
          const row = box.closest('.art-row');
          box.remove();
          if (row) row.classList.remove('has-thumb');
        }
      });
    });
  }

  function openArticleDialog(articleId, triggerEl) {
    const article = ARTICLES.find((item) => item.id === articleId);
    const dialog = $('#art-dialog');
    if (!article || !dialog) return;

    lastTriggerEl = triggerEl || document.activeElement;

    $('#art-dialog-cat').textContent = `${article.category} - ${article.readTime}`;
    $('#art-dialog-title').textContent = article.title;

    const coverEl = $('#art-dialog-cover');
    if (article.img) {
      coverEl.hidden = false;
      coverEl.innerHTML = `<img src="${article.img}" alt="${article.imgAlt}">`;
      coverEl.querySelector('img').addEventListener('error', () => {
        coverEl.hidden = true;
        coverEl.innerHTML = '';
      });
    } else {
      coverEl.hidden = true;
      coverEl.innerHTML = '';
    }

    $('#art-dialog-prose').innerHTML = article.body.map((p) => `<p>${p}</p>`).join('');
    $('#art-dialog-points').innerHTML = article.points.map((pt) => `<li>${pt}</li>`).join('');

    const waMessage = `Halo Feastory, saya habis membaca panduan "${article.title}" dan ingin konsultasi untuk acara di ${currentCity.name}.`;
    $('#art-dialog-wa').href = buildWhatsAppUrl(waMessage);

    if (typeof dialog.showModal === 'function') {
      dialog.showModal();
    } else {
      dialog.setAttribute('open', '');
    }
    $('#art-dialog-close').focus();
  }

  function closeArticleDialog() {
    const dialog = $('#art-dialog');
    if (!dialog || !dialog.open) return;
    dialog.close();
  }

  /* ------------------------------------------------------------------------
     3. State Updates & Event Listeners
     ------------------------------------------------------------------------ */

  function selectCity(city, shouldScroll) {
    currentCity = city;
    $$('.arch[data-city]').forEach((btn) => {
      const selected = btn.dataset.city === city.id;
      btn.classList.toggle('on', selected);
      btn.setAttribute('aria-pressed', String(selected));
    });

    $('#lc').textContent = city.name;
    renderPackages();
    renderCalculatorOptions();
    renderReceipt();

    if (shouldScroll) {
      $('#harga').scrollIntoView({ behavior: REDUCED_MOTION ? 'auto' : 'smooth' });
    }
  }

  function selectCategory(catId) {
    currentCatId = catId;
    $$('#tabs button').forEach((btn) => {
      btn.setAttribute('aria-selected', String(btn.dataset.cat === catId));
    });
    movePill();
    renderPackages();
  }

  $('#grid').addEventListener('click', (event) => {
    const btn = event.target.closest('[data-city]');
    if (!btn) return;
    const city = CITIES.find((item) => item.id === btn.dataset.city);
    if (!city) return;

    if (city === currentCity) {
      $('#harga').scrollIntoView({ behavior: REDUCED_MOTION ? 'auto' : 'smooth' });
    } else {
      selectCity(city, true);
    }
  });

  $('#tabs').addEventListener('click', (event) => {
    const btn = event.target.closest('button[data-cat]');
    if (!btn) return;
    selectCategory(btn.dataset.cat);
  });

  $('#tabs').addEventListener('keydown', (event) => {
    const tabs = $$('#tabs button[role="tab"]');
    const currentIndex = tabs.indexOf(document.activeElement);
    if (currentIndex === -1) return;

    let nextIndex = null;
    if (event.key === 'ArrowRight') nextIndex = (currentIndex + 1) % tabs.length;
    if (event.key === 'ArrowLeft') nextIndex = (currentIndex - 1 + tabs.length) % tabs.length;
    if (event.key === 'Home') nextIndex = 0;
    if (event.key === 'End') nextIndex = tabs.length - 1;

    if (nextIndex !== null) {
      event.preventDefault();
      const targetTab = tabs[nextIndex];
      targetTab.focus();
      selectCategory(targetTab.dataset.cat);
    }
  });

  $('#sort').addEventListener('change', (event) => {
    currentSort = event.target.value;
    renderPackages();
  });

  $('#g').addEventListener('input', (event) => {
    guestCount = Number(event.target.value);
    $('#go').textContent = `${guestCount} pax`;
    renderReceipt();
  });

  $('#opts').addEventListener('change', (event) => {
    const target = event.target;
    const catId = target.dataset.cat || target.dataset.select;
    if (!catId) return;

    if (target.dataset.cat) {
      calculatorSelection[catId][0] = target.checked ? 1 : 0;
      const row = target.closest('.opt');
      row.classList.toggle('on', target.checked);
      row.querySelector('select').disabled = !target.checked;
    } else {
      calculatorSelection[catId][1] = Number(target.value);
    }

    renderReceipt();
  });

  $('#art-filters').addEventListener('click', (event) => {
    const btn = event.target.closest('[data-art-filter]');
    if (!btn) return;
    currentArticleFilter = btn.dataset.artFilter;
    renderArticleFilters();
    renderArticles();
  });

  $('#art-layout').addEventListener('click', (event) => {
    const trigger = event.target.closest('[data-article-id]');
    if (!trigger) return;
    openArticleDialog(trigger.dataset.articleId, trigger);
  });

  $('#art-dialog-close').addEventListener('click', closeArticleDialog);

  $('#art-dialog').addEventListener('click', (event) => {
    if (event.target === $('#art-dialog')) {
      closeArticleDialog();
    }
  });

  $('#art-dialog').addEventListener('close', () => {
    if (lastTriggerEl && typeof lastTriggerEl.focus === 'function') {
      lastTriggerEl.focus();
    }
  });

  const defaultWaUrl = buildWhatsAppUrl('Halo Feastory, saya ingin konsultasi paket pernikahan.');
  $('#cta').href = defaultWaUrl;
  $('#footer-wa').href = defaultWaUrl;
  const cleanWa = getCleanWhatsAppNumber();
  if (cleanWa) {
    $('#footer-wa').textContent = `WhatsApp +${cleanWa}`;
  }

  const header = $('#hd');
  const mobileDrawer = $('#mn');
  const menuButton = $('#bg');

  const updateHeaderOnScroll = () => {
    header.classList.toggle('s', window.scrollY > 40);
  };
  window.addEventListener('scroll', updateHeaderOnScroll, { passive: true });
  updateHeaderOnScroll();

  const closeMobileMenu = () => {
    document.body.classList.remove('mo');
    menuButton.setAttribute('aria-expanded', 'false');
    mobileDrawer.setAttribute('aria-hidden', 'true');
    mobileDrawer.setAttribute('inert', '');
  };

  const openMobileMenu = () => {
    document.body.classList.add('mo');
    menuButton.setAttribute('aria-expanded', 'true');
    mobileDrawer.setAttribute('aria-hidden', 'false');
    mobileDrawer.removeAttribute('inert');
  };

  menuButton.addEventListener('click', () => {
    if (document.body.classList.contains('mo')) {
      closeMobileMenu();
    } else {
      openMobileMenu();
    }
  });

  mobileDrawer.addEventListener('click', (event) => {
    if (event.target.closest('a')) {
      closeMobileMenu();
    }
  });

  window.addEventListener('keydown', (event) => {
    if (event.key === 'Escape' && document.body.classList.contains('mo')) {
      closeMobileMenu();
      menuButton.focus();
    }
  });

  window.addEventListener('resize', movePill);

  /* ------------------------------------------------------------------------
     4. Initial Render & Animations
     ------------------------------------------------------------------------ */

  renderCities();
  renderTabs();
  selectCity(CITIES[0], false);
  renderArticleFilters();
  renderArticles();

  const preloader = $('#pl');
  let skipPreloader = false;
  try {
    skipPreloader = Boolean(sessionStorage.getItem('fs'));
    sessionStorage.setItem('fs', '1');
  } catch (err) {
    skipPreloader = false;
  }

  function initScrollAnimations() {
    if (!HAS_GSAP) return;

    gsap.to('.hero-bg', {
      yPercent: 12,
      ease: 'none',
      scrollTrigger: {
        trigger: '.hero',
        start: 'top top',
        end: 'bottom top',
        scrub: true
      }
    });

    gsap.from('#vl', {
      scaleY: 0,
      ease: 'none',
      scrollTrigger: {
        trigger: '.intro',
        start: 'top 75%',
        end: 'center 60%',
        scrub: true
      }
    });

    gsap.from('.intro svg, .intro p', {
      y: 34,
      opacity: 0,
      duration: 0.9,
      stagger: 0.18,
      ease: 'power3.out',
      scrollTrigger: {
        trigger: '.intro',
        start: 'top 75%',
        once: true
      }
    });

    gsap.from('.arch', {
      clipPath: 'inset(100% 0 0 0)',
      duration: 1.0,
      stagger: 0.08,
      ease: 'power3.out',
      scrollTrigger: {
        trigger: '#grid',
        start: 'top 84%',
        once: true
      }
    });

    ['#harga .tabs', '#harga .bar', '.calc', '#artikel .art-layout', '.cta .wrap'].forEach((sel) => {
      gsap.from(sel, {
        y: 32,
        opacity: 0,
        duration: 0.85,
        ease: 'power3.out',
        scrollTrigger: {
          trigger: sel,
          start: 'top 88%',
          once: true
        }
      });
    });

    if (document.fonts && document.fonts.ready) {
      document.fonts.ready.then(() => ScrollTrigger.refresh());
    }
  }

  function revealHero() {
    if (HAS_GSAP) {
      gsap.from('.hero-in > *', {
        y: 34,
        opacity: 0,
        duration: 1.0,
        stagger: 0.14,
        ease: 'power3.out'
      });
    }
    initScrollAnimations();
  }

  function finishPreloader() {
    if (preloader && preloader.isConnected) {
      preloader.remove();
    }
    document.body.style.overflow = '';
  }

  if (!HAS_GSAP || skipPreloader) {
    finishPreloader();
    revealHero();
    return;
  }

  document.body.style.overflow = 'hidden';
  const svg = $('#pl-svg');
  const svgNs = 'http://www.w3.org/2000/svg';
  const makeSvg = (tag, attrs) => {
    const el = document.createElementNS(svgNs, tag);
    Object.entries(attrs).forEach(([k, v]) => el.setAttribute(k, v));
    svg.appendChild(el);
    return el;
  };

  const petalColors = ['#D8C8B4', '#EADFD0', '#B89B84'];
  const stems = [];
  const petals = [];
  const cores = [];

  [
    [150, 92, 1],
    [88, 122, 0.72],
    [212, 126, 0.72]
  ].forEach(([x, y, scale], index) => {
    const stem = makeSvg('path', {
      d: `M${x} 226C${x + (index ? 14 : -12)} 186 ${x - 8} ${y + 54} ${x} ${y}`,
      fill: 'none',
      stroke: '#7d6a5a',
      'stroke-width': 2.2,
      'stroke-linecap': 'round'
    });
    const length = stem.getTotalLength();
    stem.style.strokeDasharray = length;
    stem.style.strokeDashoffset = length;
    stems.push(stem);

    for (let i = 0; i < 10; i += 1) {
      const petal = makeSvg('ellipse', {
        cx: x,
        cy: y - 22 * scale,
        rx: 9 * scale,
        ry: 22 * scale,
        fill: petalColors[i % 3],
        stroke: '#6B5547',
        'stroke-width': 0.8
      });
      gsap.set(petal, { svgOrigin: `${x} ${y}`, rotation: i * 36, scale: 0 });
      petals.push(petal);
    }

    const core = makeSvg('circle', {
      cx: x,
      cy: y,
      r: 7 * scale,
      fill: '#6B5547'
    });
    gsap.set(core, { svgOrigin: `${x} ${y}`, scale: 0 });
    cores.push(core);
  });

  gsap.set('#pl-name', { opacity: 0 });

  const timeline = gsap.timeline({ onComplete: finishPreloader });
  timeline
    .to(stems, { strokeDashoffset: 0, duration: 1.0, stagger: 0.16, ease: 'power2.inOut' })
    .to(petals, { scale: 1, duration: 0.75, ease: 'back.out(1.8)', stagger: 0.02 }, '-=.5')
    .to(cores, { scale: 1, duration: 0.45, ease: 'back.out(3)', stagger: 0.09 }, '-=.65')
    .to('#pl-name', { opacity: 1, duration: 0.85, ease: 'power2.out' }, '-=.3')
    .to('#pl svg', { y: -6, duration: 0.45, yoyo: true, repeat: 1, ease: 'sine.inOut' }, '<')
    .to('#pl', { yPercent: -100, duration: 1.0, ease: 'power4.inOut' }, '+=.3')
    .add(revealHero, '-=.5');

  setTimeout(() => {
    if (preloader.isConnected) {
      timeline.progress(1);
    }
  }, 6000);
});
