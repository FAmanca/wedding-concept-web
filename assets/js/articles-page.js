/* ==========================================================================
   Feastory Dedicated Articles Page Script
   ========================================================================== */

document.addEventListener('DOMContentLoaded', () => {
  const { ARTICLES, getCleanWhatsAppNumber, buildWhatsAppUrl } = window.FEASTORY;

  const $ = (selector) => document.querySelector(selector);
  const $$ = (selector) => [...document.querySelectorAll(selector)];

  let activeCategory = 'Semua';
  let searchQuery = '';
  let lastTriggerEl = null;

  function updateQueryParam(articleId) {
    if (!window.history || !window.history.replaceState) return;
    const url = new URL(window.location.href);
    if (articleId) {
      url.searchParams.set('baca', articleId);
    } else {
      url.searchParams.delete('baca');
    }
    window.history.replaceState({}, '', url.toString());
  }

  function getFilteredArticles() {
    const query = searchQuery.trim().toLowerCase();
    return ARTICLES.filter((article) => {
      const matchesCategory = activeCategory === 'Semua' || article.category === activeCategory;
      if (!matchesCategory) return false;
      if (!query) return true;

      const haystack = [article.category, article.title, article.summary, ...article.body]
        .join(' ')
        .toLowerCase();
      return haystack.includes(query);
    });
  }

  function renderFilters() {
    const categories = ['Semua', ...new Set(ARTICLES.map((item) => item.category))];
    $('#art-filters').innerHTML = categories
      .map(
        (cat) => `
        <button
          type="button"
          class="art-filter"
          data-art-filter="${cat}"
          aria-pressed="${cat === activeCategory}"
        >
          ${cat}
        </button>
      `
      )
      .join('');
  }

  function renderCatalog() {
    const catalog = $('#art-catalog');
    const items = getFilteredArticles();

    $('#art-count').textContent = `Menampilkan ${items.length} dari ${ARTICLES.length} artikel`;

    if (!items.length) {
      catalog.innerHTML = `
        <div class="empty-state" style="grid-column:1/-1">
          <p>Tidak ditemukan artikel yang cocok dengan filter atau kata kunci tersebut.</p>
          <button type="button" class="btn o" id="reset-catalog">Reset pencarian</button>
        </div>
      `;
      $('#reset-catalog').addEventListener('click', () => {
        activeCategory = 'Semua';
        searchQuery = '';
        $('#art-search').value = '';
        renderFilters();
        renderCatalog();
      });
      return;
    }

    catalog.innerHTML = items
      .map((article, index) => {
        const isLead = index === 0 && activeCategory === 'Semua' && !searchQuery.trim();
        const mediaMarkup = article.img
          ? `<div class="art-card-media"><img src="${article.img}" alt="${article.imgAlt}" loading="lazy"></div>`
          : `<div class="art-card-media art-card-label"><span>${article.category}</span></div>`;

        return `
          <article class="art-card${isLead ? ' is-lead' : ''}">
            ${mediaMarkup}
            <div class="art-card-body">
              <div class="art-meta">
                <span>${article.category}</span>
                <span>${article.readTime}</span>
              </div>
              <h2>${article.title}</h2>
              <p>${article.summary}</p>
              <button type="button" class="art-link" data-article-id="${article.id}">
                Baca artikel
              </button>
            </div>
          </article>
        `;
      })
      .join('');

    $$('#art-catalog img').forEach((img) => {
      img.addEventListener('error', () => {
        const mediaBox = img.parentElement;
        const categoryText =
          mediaBox.closest('.art-card')?.querySelector('.art-meta span')?.textContent || 'Feastory';
        img.remove();
        mediaBox.classList.add('art-card-label');
        mediaBox.innerHTML = `<span>${categoryText}</span>`;
      });
    });
  }

  function openArticleDialog(articleId, triggerEl) {
    const article = ARTICLES.find((item) => item.id === articleId);
    const dialog = $('#art-dialog');
    if (!article || !dialog) return;

    lastTriggerEl = triggerEl || document.activeElement;
    updateQueryParam(article.id);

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

    const waMessage = `Halo Feastory, saya habis membaca panduan "${article.title}" dan ingin konsultasi persiapan pernikahan.`;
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

  $('#art-filters').addEventListener('click', (event) => {
    const btn = event.target.closest('[data-art-filter]');
    if (!btn) return;
    activeCategory = btn.dataset.artFilter;
    renderFilters();
    renderCatalog();
  });

  $('#art-search').addEventListener('input', (event) => {
    searchQuery = event.target.value;
    renderCatalog();
  });

  $('#art-catalog').addEventListener('click', (event) => {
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
    updateQueryParam(null);
    if (lastTriggerEl && typeof lastTriggerEl.focus === 'function') {
      lastTriggerEl.focus();
    }
  });

  // WhatsApp links
  const defaultWaUrl = buildWhatsAppUrl('Halo Feastory, saya ingin konsultasi paket pernikahan.');
  $('#cta').href = defaultWaUrl;
  $('#footer-wa').href = defaultWaUrl;
  const cleanWa = getCleanWhatsAppNumber();
  if (cleanWa) {
    $('#footer-wa').textContent = `WhatsApp +${cleanWa}`;
  }

  // Mobile navigation
  const mobileDrawer = $('#mn');
  const menuButton = $('#bg');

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

  renderFilters();
  renderCatalog();

  // Deep link: artikel.html?baca=<id>
  const initialArticleId = new URLSearchParams(window.location.search).get('baca');
  if (initialArticleId) {
    openArticleDialog(initialArticleId, null);
  }
});
