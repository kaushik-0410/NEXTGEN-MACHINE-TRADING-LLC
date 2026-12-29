/* ==========================================================================
   NextGen Machine Trading LLC — Shared UI, Navigation, Catalogue & Form Logic
   ========================================================================== */

(function () {
  'use strict';

  const ICONS = {
    sewing: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M4 19h16"/><path d="M6 19v-8a2 2 0 0 1 2-2h7a3 3 0 0 1 3 3v7"/><path d="M12 9V5a1 1 0 0 1 1-1h2"/><path d="M8 13v3"/><circle cx="15" cy="13" r="1.2"/></svg>',
    embroidery: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="12" cy="13" r="7"/><circle cx="12" cy="13" r="4.5"/><path d="M12 2v4"/><path d="M9.5 13c1.5-2 3.5-2 5 0"/><path d="M9 15.5c2 1.5 4 1.5 6 0"/></svg>',
    printing: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M6 9V3h12v6"/><rect x="3" y="9" width="18" height="8" rx="2"/><path d="M6 14h12v7H6z"/><circle cx="17" cy="12" r="1"/></svg>',
    laser: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M12 2v7"/><path d="M9 9h6l-1.5 4h-3z"/><path d="M12 13v6"/><path d="M4 20h16"/><path d="M7 16l2 1M17 16l-2 1"/></svg>',
    laundry: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="4" y="3" width="16" height="18" rx="2"/><path d="M4 8h16"/><circle cx="12" cy="14.5" r="4"/><path d="M10 14.5a2 2 0 0 1 4 0"/></svg>',
    threads: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M7 4h10M7 20h10"/><path d="M8 4v16M16 4v16"/><path d="M8 8l8 3M8 12l8 3M8 16l8 3"/></svg>',
    parts: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="12" cy="12" r="3.5"/><path d="M12 2v3M12 19v3M4.9 4.9l2.1 2.1M17 17l2.1 2.1M2 12h3M19 12h3M4.9 19.1L7 17M17 7l2.1-2.1"/></svg>',
    software: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="3" y="4" width="18" height="13" rx="2"/><path d="M8 21h8M12 17v4"/><path d="M8 10l2.5 2L8 14M13 14h3"/></svg>',
    arrowRight: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M5 12h14"/><path d="m12 5 7 7-7 7"/></svg>'
  };

  window.NEXTGEN_ICONS = ICONS;

  /* ------------------------------------------------------------------------
     Mobile Navigation Drawer
     ------------------------------------------------------------------------ */
  function initNavigation() {
    const toggle = document.querySelector('[data-nav-toggle]');
    const drawer = document.querySelector('[data-mobile-nav]');
    if (!toggle || !drawer) return;

    function setOpen(isOpen) {
      toggle.setAttribute('aria-expanded', String(isOpen));
      drawer.classList.toggle('is-open', isOpen);
      drawer.hidden = !isOpen;
    }

    setOpen(false);

    toggle.addEventListener('click', function () {
      const next = toggle.getAttribute('aria-expanded') !== 'true';
      setOpen(next);
    });

    drawer.querySelectorAll('a').forEach(function (link) {
      link.addEventListener('click', function () {
        setOpen(false);
      });
    });

    document.addEventListener('keydown', function (e) {
      if (e.key === 'Escape' && toggle.getAttribute('aria-expanded') === 'true') {
        setOpen(false);
        toggle.focus();
      }
    });
  }

  /* ------------------------------------------------------------------------
     Scroll Reveal & Stagger Initialization
     ------------------------------------------------------------------------ */
  function initReveal() {
    document.querySelectorAll('[data-stagger]').forEach(function (group) {
      Array.from(group.children).forEach(function (child, idx) {
        child.style.setProperty('--stagger-i', String(idx));
      });
    });

    const elements = document.querySelectorAll('[data-reveal]');
    if (!elements.length) return;

    const reducedMotion = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (reducedMotion || !('IntersectionObserver' in window)) {
      elements.forEach(function (el) {
        el.classList.add('is-visible');
      });
      return;
    }

    const observer = new IntersectionObserver(
      function (entries) {
        entries.forEach(function (entry) {
          if (entry.isIntersecting) {
            entry.target.classList.add('is-visible');
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.12, rootMargin: '0px 0px -32px 0px' }
    );

    elements.forEach(function (el) {
      observer.observe(el);
    });
  }

  /* ------------------------------------------------------------------------
     Shared Card Builders
     ------------------------------------------------------------------------ */
  function escapeHtml(str) {
    return String(str)
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;');
  }

  function renderCategoryCards(container) {
    if (!container || !window.NEXTGEN_DATA) return;
    const html = window.NEXTGEN_DATA.categories
      .map(function (cat) {
        const iconSvg = ICONS[cat.icon] || ICONS.parts;
        return (
          '<article class="category-card" data-reveal>' +
            '<div class="category-card__icon">' + iconSvg + '</div>' +
            '<h3 class="category-card__title">' + escapeHtml(cat.name) + '</h3>' +
            '<p class="category-card__desc">' + escapeHtml(cat.shortDesc) + '</p>' +
            '<a class="category-card__link" href="products.html?category=' + encodeURIComponent(cat.id) + '">' +
              'Explore Category ' + ICONS.arrowRight +
            '</a>' +
          '</article>'
        );
      })
      .join('');
    container.innerHTML = html;
  }

  function createMachineCardMarkup(machine) {
    const hoverList = Array.isArray(machine.hoverSpecs) ? machine.hoverSpecs : [];
    const hoverItems = hoverList
      .map(function (s) {
        return '<li>' + escapeHtml(s) + '</li>';
      })
      .join('');

    const cardSpecsList = Array.isArray(machine.cardSpecs) ? machine.cardSpecs : [];
    const visibleSpecs = cardSpecsList
      .map(function (s) {
        return '<li>' + escapeHtml(s) + '</li>';
      })
      .join('');

    const detailUrl = 'product-detail.html?id=' + encodeURIComponent(machine.id);

    const mediaHtml =
      '<div class="machine-card__media">' +
        '<span class="machine-card__badge">' + escapeHtml(machine.badge || 'Embroidery') + '</span>' +
        (machine.image
          ? '<img src="' + escapeHtml(machine.image) + '" alt="' + escapeHtml(machine.name + ' supplied by NextGen Machine Trading LLC') + '" loading="lazy">'
          : '<div class="machine-image-pending">Photo coming soon</div>') +
        (hoverItems
          ? '<div class="machine-card__drawer"><div class="machine-card__drawer-title">Key Specifications</div><ul>' + hoverItems + '</ul></div>'
          : '') +
      '</div>';

    const categoryHtml = machine.categoryLabel
      ? '<div class="machine-card__category">' + escapeHtml(machine.categoryLabel) + '</div>'
      : '';

    const specsHtml = visibleSpecs
      ? '<ul class="machine-card__specs">' + visibleSpecs + '</ul>'
      : '';

    const reviewHtml = machine.reviewFlag
      ? '<p class="machine-card__review-flag">' + escapeHtml(machine.reviewFlag) + '</p>'
      : '';

    return (
      '<article class="machine-card" data-reveal>' +
        mediaHtml +
        '<div class="machine-card__body">' +
          categoryHtml +
          '<h3 class="machine-card__title">' + escapeHtml(machine.name) + '</h3>' +
          specsHtml +
          reviewHtml +
          '<div class="machine-card__footer">' +
            '<a class="btn btn--primary btn--sm" href="' + detailUrl + '">View Machine</a>' +
            '<a class="btn btn--outline-light btn--sm" href="' + detailUrl + '#enquiry">Request Details</a>' +
          '</div>' +
        '</div>' +
      '</article>'
    );
  }

  function renderFeaturedMachines(container) {
    if (!container || !window.NEXTGEN_DATA) return;
    const featured = window.NEXTGEN_DATA.products.filter(function (p) {
      return p.featured;
    });
    container.innerHTML = featured.map(createMachineCardMarkup).join('');
  }

  /* ------------------------------------------------------------------------
     Products Catalogue Page (Filter & Search)
     ------------------------------------------------------------------------ */
  function initCataloguePage() {
    const grid = document.querySelector('[data-catalog-grid]');
    const pillsWrap = document.querySelector('[data-filter-pills]');
    const searchInput = document.querySelector('[data-catalog-search]');
    const countEl = document.querySelector('[data-catalog-count]');
    if (!grid || !pillsWrap || !window.NEXTGEN_DATA) return;

    const params = new URLSearchParams(window.location.search);
    let activeCategory = params.get('category') || 'all';
    let searchTerm = '';
    const embroideryFilters = document.querySelector('[data-embroidery-filters]');
    const filterInputs = Array.from(document.querySelectorAll('[data-emb-filter]'));
    const brandSelect = document.querySelector('[data-emb-filter="brand"]');
    const headsSelect = document.querySelector('[data-emb-filter="heads"]');
    const typeSelect = document.querySelector('[data-emb-filter="machineType"]');
    const clearFilters = document.querySelector('[data-clear-emb]');
    const printingFilters = document.querySelector('[data-printing-filters]');
    const printFilterInputs = Array.from(document.querySelectorAll('[data-print-filter]'));
    const printSubSelect = document.querySelector('[data-print-filter="subcategory"]');
    const printBrandSelect = document.querySelector('[data-print-filter="brand"]');
    const clearPrintFilters = document.querySelector('[data-clear-print]');

    function getEmbroideryProducts() {
      return window.NEXTGEN_DATA.products.filter(function (p) {
        return !p.catalogueLegacy && p.categoryId === 'embroidery-machines';
      });
    }

    function getPrintingProducts() {
      return window.NEXTGEN_DATA.products.filter(function (p) {
        return !p.catalogueLegacy && p.categoryId === 'printing-machines';
      });
    }

    function populateSelectOptions(selectEl, defaultLabel, values) {
      if (!selectEl) return;
      const previous = selectEl.value;
      const opts = ['<option value="">' + escapeHtml(defaultLabel) + '</option>'].concat(
        values.map(function (val) {
          return '<option value="' + escapeHtml(val) + '">' + escapeHtml(val) + '</option>';
        })
      );
      selectEl.innerHTML = opts.join('');
      selectEl.value = values.indexOf(previous) !== -1 ? previous : '';
    }

    function updateEmbroideryFilterOptions() {
      const embProducts = getEmbroideryProducts();

      const brands = [];
      embProducts.forEach(function (p) {
        if (p.brand && brands.indexOf(p.brand) === -1) brands.push(p.brand);
      });
      populateSelectOptions(brandSelect, 'All brands', brands);

      const selectedBrand = brandSelect ? brandSelect.value : '';
      const brandMatches = selectedBrand
        ? embProducts.filter(function (p) { return p.brand === selectedBrand; })
        : embProducts;

      const heads = [];
      brandMatches.forEach(function (p) {
        if (p.heads !== undefined && p.heads !== null) {
          const h = String(p.heads);
          if (heads.indexOf(h) === -1) heads.push(h);
        }
      });
      heads.sort(function (a, b) { return Number(a) - Number(b); });
      populateSelectOptions(headsSelect, 'All heads', heads);

      const types = [];
      brandMatches.forEach(function (p) {
        if (p.machineType && types.indexOf(p.machineType) === -1) types.push(p.machineType);
      });
      populateSelectOptions(typeSelect, 'All types', types);
    }

    function resetEmbroideryFilters() {
      filterInputs.forEach(function (input) { input.value = ''; });
      updateEmbroideryFilterOptions();
    }

    function updatePrintingFilterOptions() {
      const printProducts = getPrintingProducts();
      const subcategories = [];
      printProducts.forEach(function (p) {
        if (p.subcategory && subcategories.indexOf(p.subcategory) === -1) {
          subcategories.push(p.subcategory);
        }
      });
      populateSelectOptions(printSubSelect, 'All subcategories', subcategories);

      const selectedSub = printSubSelect ? printSubSelect.value : '';
      const subMatches = selectedSub
        ? printProducts.filter(function (p) { return p.subcategory === selectedSub; })
        : printProducts;

      const brands = [];
      subMatches.forEach(function (p) {
        if (p.brand && brands.indexOf(p.brand) === -1) brands.push(p.brand);
      });
      populateSelectOptions(printBrandSelect, 'All brands', brands);
    }

    function resetPrintingFilters() {
      printFilterInputs.forEach(function (input) { input.value = ''; });
      updatePrintingFilterOptions();
    }

    function getCategoryCount(catId) {
      return window.NEXTGEN_DATA.products.filter(function (item) {
        if (item.catalogueLegacy) return false;
        return catId === 'all' || item.categoryId === catId;
      }).length;
    }

    const categories = [{ id: 'all', name: 'All Equipment' }].concat(
      window.NEXTGEN_DATA.categories.map(function (c) {
        return { id: c.id, name: c.name };
      })
    );

    if (!categories.some(function (c) { return c.id === activeCategory; })) {
      activeCategory = 'all';
    }

    function renderPills() {
      pillsWrap.innerHTML = categories
        .map(function (cat) {
          const isActive = cat.id === activeCategory;
          const catCount = getCategoryCount(cat.id);
          return (
            '<button type="button" class="filter-pill' + (isActive ? ' is-active' : '') + '"' +
            ' data-category="' + escapeHtml(cat.id) + '" aria-pressed="' + String(isActive) + '">' +
            escapeHtml(cat.name) +
            '<span class="filter-pill__count">(' + catCount + ')</span>' +
            '</button>'
          );
        })
        .join('');
    }

    function renderGrid() {
      const q = searchTerm.trim().toLowerCase();
      const filtered = window.NEXTGEN_DATA.products.filter(function (item) {
        if (item.catalogueLegacy) return false;
        const matchesCat = activeCategory === 'all' || item.categoryId === activeCategory;
        if (!matchesCat) return false;
        if (activeCategory === 'embroidery-machines' && filterInputs.some(function (input) {
          return input.value && String(item[input.dataset.embFilter]) !== input.value;
        })) return false;
        if (activeCategory === 'printing-machines' && printFilterInputs.some(function (input) {
          return input.value && String(item[input.dataset.printFilter]) !== input.value;
        })) return false;
        if (!q) return true;
        const haystack = [
          item.name,
          item.categoryLabel,
          item.subcategory,
          item.brand,
          item.series,
          item.model,
          item.badge,
          item.shortSummary,
          item.overview
        ]
          .concat(item.cardSpecs || [])
          .filter(Boolean)
          .join(' ')
          .toLowerCase();
        return haystack.indexOf(q) !== -1;
      });

      if (countEl) {
        countEl.textContent = filtered.length + ' ' + (filtered.length === 1 ? 'product' : 'products') + ' found';
      }

      if (!filtered.length) {
        grid.innerHTML =
          '<div class="placeholder-note" style="grid-column: 1 / -1;">' +
            'No matching machinery entries found. Try clearing your filters or <a href="contact.html" style="text-decoration:underline;font-weight:700;">contact our team</a> for direct availability.' +
          '</div>';
        return;
      }

      grid.innerHTML = filtered
        .map(function (item) {
          // Light-section variant uses dark outline for second button
          return createMachineCardMarkup(item).replace('btn--outline-light', 'btn--outline-dark');
        })
        .join('');

      grid.querySelectorAll('[data-reveal]').forEach(function (el) {
        el.classList.add('is-visible');
      });
    }

    pillsWrap.addEventListener('click', function (e) {
      const btn = e.target.closest('[data-category]');
      if (!btn) return;
      activeCategory = btn.getAttribute('data-category');
      resetEmbroideryFilters();
      resetPrintingFilters();
      if (embroideryFilters) embroideryFilters.hidden = activeCategory !== 'embroidery-machines';
      if (printingFilters) printingFilters.hidden = activeCategory !== 'printing-machines';
      const url = new URL(window.location.href);
      if (activeCategory === 'all') {
        url.searchParams.delete('category');
      } else {
        url.searchParams.set('category', activeCategory);
      }
      window.history.replaceState({}, '', url.toString());
      renderPills();
      renderGrid();
    });

    if (searchInput) {
      searchInput.addEventListener('input', function () {
        searchTerm = searchInput.value;
        renderGrid();
      });
    }

    if (embroideryFilters) embroideryFilters.hidden = activeCategory !== 'embroidery-machines';
    if (printingFilters) printingFilters.hidden = activeCategory !== 'printing-machines';
    updateEmbroideryFilterOptions();
    updatePrintingFilterOptions();
    filterInputs.forEach(function (input) {
      input.addEventListener('change', function () {
        if (input === brandSelect) {
          updateEmbroideryFilterOptions();
        }
        renderGrid();
      });
    });
    printFilterInputs.forEach(function (input) {
      input.addEventListener('change', function () {
        if (input === printSubSelect) {
          updatePrintingFilterOptions();
        }
        renderGrid();
      });
    });
    if (clearFilters) {
      clearFilters.addEventListener('click', function () {
        resetEmbroideryFilters();
        if (searchInput) searchInput.value = '';
        searchTerm = '';
        renderGrid();
      });
    }
    if (clearPrintFilters) {
      clearPrintFilters.addEventListener('click', function () {
        resetPrintingFilters();
        if (searchInput) searchInput.value = '';
        searchTerm = '';
        renderGrid();
      });
    }
    renderPills();
    renderGrid();
  }

  /* ------------------------------------------------------------------------
     Product Detail Page
     ------------------------------------------------------------------------ */
  function initProductDetailPage() {
    const root = document.querySelector('[data-product-detail]');
    if (!root || !window.NEXTGEN_DATA) return;

    const params = new URLSearchParams(window.location.search);
    const id = params.get('id');
    const products = window.NEXTGEN_DATA.products;
    const machine = products.find(function (p) { return p.id === id; }) || products[0];

    document.title = machine.name + ' | NextGen Machine Trading LLC';

    const breadcrumbName = document.querySelector('[data-detail-breadcrumb]');
    const titleEl = document.querySelector('[data-detail-title]');
    const catEl = document.querySelector('[data-detail-category]');
    const badgeEl = document.querySelector('[data-detail-badge]');
    const overviewEl = document.querySelector('[data-detail-overview]');
    const mainImg = document.querySelector('[data-detail-main-img]');
    const mainVideo = document.querySelector('[data-detail-main-video]');
    const videoSource = document.querySelector('[data-detail-video-source]');
    const thumbsWrap = document.querySelector('[data-detail-thumbs]');
    const specsBody = document.querySelector('[data-detail-specs]');
    const variantsWrap = document.querySelector('[data-detail-variants]');
    const appsList = document.querySelector('[data-detail-apps]');
    const brochureWrap = document.querySelector('[data-detail-brochure]');
    const mediaNoteEl = document.querySelector('[data-detail-media-note]');
    const relatedWrap = document.querySelector('[data-detail-related]');
    const productSelect = document.querySelector('#quote-product');

    if (breadcrumbName) breadcrumbName.textContent = machine.name;
    if (titleEl) titleEl.textContent = machine.name;
    if (catEl) catEl.textContent = machine.categoryLabel || 'Flagged for Client Confirmation';
    if (badgeEl) badgeEl.textContent = machine.badge;
    if (overviewEl) overviewEl.textContent = machine.overview;

    if (mediaNoteEl) {
      if (machine.conflictNote || machine.isIllustrative || machine.hasIllustrativeViews || machine.hasCropAngles || machine.pendingConfirmation) {
        const parts = [];
        if (machine.conflictNote) {
          parts.push('⚠ ' + machine.conflictNote);
        }
        if (machine.isIllustrative) {
          parts.push('Illustrative concept view matching NextGen’s theme — not an official manufacturer photo.');
        } else if (machine.hasCropAngles) {
          parts.push('Slide 1 is the client-supplied photo (charcoal/orange studio backdrop). Slides 2–4 are real detail views extracted from the same supplied photo while awaiting multi-angle shots.');
        } else if (machine.hasIllustrativeViews) {
          parts.push('Includes illustrative concept angle views where official multi-angle photos are not yet supplied.');
        }
        if (machine.pendingConfirmation && !machine.conflictNote) {
          parts.push('Size / specification marked "Not provided" and pending confirmation.');
        }
        parts.push('Request verified full specs on enquiry.');
        mediaNoteEl.textContent = parts.join(' ');
        mediaNoteEl.hidden = false;
      } else {
        mediaNoteEl.hidden = true;
      }
    }

    if (mainImg) {
      if (machine.image) {
        mainImg.src = machine.image;
        mainImg.alt = machine.name + ' — NextGen Machine Trading LLC';
      } else {
        const pending = document.createElement('div');
        pending.className = 'machine-image-pending';
        pending.textContent = 'Photo coming soon';
        mainImg.replaceWith(pending);
      }
    }

    if (thumbsWrap) {
      thumbsWrap.innerHTML = '';
      thumbsWrap.hidden = true;
    }

    const captionEl = document.querySelector('[data-gallery-caption]');
    const galleryWrap = document.querySelector('.detail-gallery');
    const galleryStage = document.querySelector('.detail-gallery__main');
    if (galleryWrap && galleryStage && mainImg && mainImg.isConnected) {
      const imageGallery = Array.isArray(machine.gallery) && machine.gallery.length
        ? machine.gallery
        : (machine.image ? [machine.image] : []);
      const customCaptions = Array.isArray(machine.galleryCaptions) ? machine.galleryCaptions : [];
      function deriveCaption(src, idx) {
        if (customCaptions[idx]) return customCaptions[idx];
        const base = String(src || '').split('/').pop().replace(/\.[^.]+$/, '');
        const cleaned = base
          .replace(/^(?:juki-ddl-8000c|battistella-saturnino|galaxy-gx1201|jack-f6)-?\d*-?/i, '')
          .replace(/[-_]+/g, ' ')
          .replace(/\s+\d+$/, '')
          .trim();
        if (!cleaned) return machine.name + ' — view ' + (idx + 1);
        const titled = cleaned.charAt(0).toUpperCase() + cleaned.slice(1);
        return machine.name + ' — ' + titled;
      }

      const hasVideoSlide = Boolean(machine.video && mainVideo && videoSource);
      const slides = (hasVideoSlide
        ? [{ type: 'video', src: machine.video, poster: machine.image || '', caption: machine.name + ' — product video overview' }]
        : []
      ).concat(
        imageGallery.map(function (src, idx) {
          return { type: 'image', src: src, caption: deriveCaption(src, idx) };
        })
      );

      // Remove any previously injected controls (defensive).
      galleryWrap.querySelectorAll('.detail-gallery__controls').forEach(function (el) {
        el.remove();
      });

      if (slides.length > 1) {
        const reducedMotionQuery = window.matchMedia
          ? window.matchMedia('(prefers-reduced-motion: reduce)')
          : null;
        const SLIDE_INTERVAL_MS = 4500;
        let currentIndex = 0;
        let timerId = null;
        let fadeTimerId = null;
        let isHovering = false;
        let isFocused = false;
        let isTouching = false;
        let touchStartX = null;

        galleryWrap.setAttribute('role', 'region');
        galleryWrap.setAttribute('aria-roledescription', 'carousel');
        galleryWrap.setAttribute('aria-label', machine.name + ' media gallery');

        const controls = document.createElement('div');
        controls.className = 'detail-gallery__controls';
        controls.innerHTML =
          '<button type="button" class="detail-gallery__btn" data-gallery-prev aria-label="Previous slide">' +
            '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="m15 18-6-6 6-6"/></svg>' +
          '</button>' +
          '<span class="detail-gallery__counter" data-gallery-counter aria-live="polite" aria-atomic="true">1 / ' + slides.length + '</span>' +
          '<button type="button" class="detail-gallery__btn" data-gallery-next aria-label="Next slide">' +
            '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="m9 18 6-6-6-6"/></svg>' +
          '</button>';
        if (captionEl && captionEl.parentNode === galleryWrap) {
          galleryWrap.insertBefore(controls, captionEl);
        } else {
          galleryWrap.appendChild(controls);
        }

        const thumbButtons = [];
        if (thumbsWrap) {
          thumbsWrap.innerHTML = slides
            .map(function (slide, idx) {
              const imgSrc = slide.type === 'video' ? (slide.poster || machine.image || '') : slide.src;
              const playOverlay = slide.type === 'video'
                ? '<span class="detail-gallery__thumb-play" aria-hidden="true"><svg viewBox="0 0 24 24" fill="currentColor"><polygon points="6 4 20 12 6 20 6 4"/></svg></span>'
                : '';
              return (
                '<button type="button" class="detail-gallery__thumb' + (idx === 0 ? ' is-active' : '') + '"' +
                ' data-gallery-thumb="' + idx + '" aria-label="Show slide ' + (idx + 1) + ': ' + escapeHtml(slide.caption) + '"' +
                ' aria-current="' + (idx === 0 ? 'true' : 'false') + '">' +
                  (imgSrc ? '<img src="' + escapeHtml(imgSrc) + '" alt="" loading="lazy">' : '') +
                  playOverlay +
                '</button>'
              );
            })
            .join('');
          thumbsWrap.hidden = false;
          thumbsWrap.querySelectorAll('[data-gallery-thumb]').forEach(function (btn) {
            thumbButtons.push(btn);
            btn.addEventListener('click', function () {
              const idx = Number(btn.getAttribute('data-gallery-thumb'));
              if (!Number.isNaN(idx)) showSlide(idx);
            });
          });
        }

        const prevBtn = controls.querySelector('[data-gallery-prev]');
        const nextBtn = controls.querySelector('[data-gallery-next]');
        const counterEl = controls.querySelector('[data-gallery-counter]');

        function updateActiveThumb(idx) {
          thumbButtons.forEach(function (btn, i) {
            const active = i === idx;
            btn.classList.toggle('is-active', active);
            btn.setAttribute('aria-current', active ? 'true' : 'false');
            if (active && thumbsWrap && typeof btn.offsetLeft === 'number') {
              const left = btn.offsetLeft - (thumbsWrap.clientWidth / 2) + (btn.clientWidth / 2);
              thumbsWrap.scrollTo({ left: Math.max(0, left), behavior: 'smooth' });
            }
          });
        }

        function updateCaption(slide) {
          if (!captionEl) return;
          if (slide && slide.caption) {
            captionEl.textContent = slide.caption;
            captionEl.hidden = false;
          } else {
            captionEl.hidden = true;
          }
        }

        function preloadNext() {
          const nextSlide = slides[(currentIndex + 1) % slides.length];
          if (nextSlide && nextSlide.type === 'image') {
            const img = new Image();
            img.src = nextSlide.src;
          }
        }

        function stopAuto() {
          if (timerId !== null) {
            window.clearInterval(timerId);
            timerId = null;
          }
        }

        function shouldPause() {
          const active = slides[currentIndex];
          return (
            !active ||
            active.type === 'video' ||
            isHovering ||
            isFocused ||
            isTouching ||
            document.hidden ||
            (reducedMotionQuery && reducedMotionQuery.matches)
          );
        }

        function startAuto() {
          stopAuto();
          if (shouldPause()) return;
          timerId = window.setInterval(function () {
            showSlide(currentIndex + 1);
          }, SLIDE_INTERVAL_MS);
        }

        function showSlide(nextIdx, skipFade) {
          stopAuto();
          if (fadeTimerId !== null) {
            window.clearTimeout(fadeTimerId);
            fadeTimerId = null;
          }

          currentIndex = ((nextIdx % slides.length) + slides.length) % slides.length;
          const slide = slides[currentIndex];
          const reduceMotion = reducedMotionQuery && reducedMotionQuery.matches;

          if (counterEl) {
            counterEl.textContent = (currentIndex + 1) + ' / ' + slides.length;
          }
          updateCaption(slide);
          updateActiveThumb(currentIndex);

          if (slide.type === 'video' && mainVideo && videoSource) {
            mainImg.classList.remove('is-fading');
            mainImg.hidden = true;
            mainVideo.hidden = false;
            mainVideo.muted = true;
            mainVideo.playsInline = true;
            if (machine.image) {
              mainVideo.poster = machine.image;
            }
            if (videoSource.getAttribute('src') !== slide.src) {
              mainVideo.pause();
              videoSource.setAttribute('src', slide.src);
              mainVideo.load();
            } else {
              try {
                mainVideo.currentTime = 0;
              } catch (err) {
                // Ignore seek error before metadata is loaded.
              }
            }
            preloadNext();
            if (!reduceMotion && !document.hidden) {
              const playAttempt = mainVideo.play();
              if (playAttempt && typeof playAttempt.catch === 'function') {
                playAttempt.catch(function () {});
              }
            }
            return;
          }

          if (mainVideo) {
            mainVideo.pause();
            mainVideo.hidden = true;
          }
          const wasHidden = mainImg.hidden;
          mainImg.hidden = false;
          const photoAlt = slide.caption || (machine.name + ' — photo ' + (currentIndex + 1));

          if (skipFade || reduceMotion || wasHidden) {
            mainImg.classList.remove('is-fading');
            mainImg.src = slide.src;
            mainImg.alt = photoAlt;
            preloadNext();
            startAuto();
            return;
          }

          mainImg.classList.add('is-fading');
          fadeTimerId = window.setTimeout(function () {
            fadeTimerId = null;
            mainImg.src = slide.src;
            mainImg.alt = photoAlt;
            const reveal = function () {
              mainImg.classList.remove('is-fading');
            };
            if (mainImg.complete) {
              reveal();
            } else {
              mainImg.addEventListener('load', reveal, { once: true });
              mainImg.addEventListener('error', reveal, { once: true });
            }
            preloadNext();
            startAuto();
          }, 140);
        }

        if (prevBtn) {
          prevBtn.addEventListener('click', function () {
            showSlide(currentIndex - 1);
          });
        }
        if (nextBtn) {
          nextBtn.addEventListener('click', function () {
            showSlide(currentIndex + 1);
          });
        }
        if (mainVideo) {
          mainVideo.addEventListener('ended', function () {
            const active = slides[currentIndex];
            if (active && active.type === 'video') {
              showSlide(currentIndex + 1);
            }
          });
        }

        galleryWrap.addEventListener('mouseenter', function () {
          isHovering = true;
          stopAuto();
        });
        galleryWrap.addEventListener('mouseleave', function () {
          isHovering = false;
          startAuto();
        });
        galleryWrap.addEventListener('focusin', function () {
          isFocused = true;
          stopAuto();
        });
        galleryWrap.addEventListener('focusout', function (e) {
          if (!galleryWrap.contains(e.relatedTarget)) {
            isFocused = false;
            startAuto();
          }
        });
        galleryWrap.addEventListener('keydown', function (e) {
          if (e.key === 'ArrowLeft') {
            e.preventDefault();
            showSlide(currentIndex - 1);
          } else if (e.key === 'ArrowRight') {
            e.preventDefault();
            showSlide(currentIndex + 1);
          }
        });
        galleryStage.addEventListener('touchstart', function (e) {
          const active = slides[currentIndex];
          if (active && active.type === 'video') return;
          isTouching = true;
          touchStartX = e.touches && e.touches[0] ? e.touches[0].clientX : null;
          stopAuto();
        }, { passive: true });
        galleryStage.addEventListener('touchend', function (e) {
          if (touchStartX === null) return;
          const dx = e.changedTouches && e.changedTouches[0]
            ? e.changedTouches[0].clientX - touchStartX
            : 0;
          touchStartX = null;
          isTouching = false;
          if (Math.abs(dx) > 40) {
            showSlide(dx < 0 ? currentIndex + 1 : currentIndex - 1);
          } else {
            startAuto();
          }
        }, { passive: true });
        controls.addEventListener('pointerdown', function () {
          isTouching = true;
          stopAuto();
        });
        window.addEventListener('pointerup', function () {
          if (isTouching && touchStartX === null) {
            isTouching = false;
            startAuto();
          }
        });
        document.addEventListener('visibilitychange', function () {
          if (document.hidden) stopAuto();
          else startAuto();
        });
        if (reducedMotionQuery && typeof reducedMotionQuery.addEventListener === 'function') {
          reducedMotionQuery.addEventListener('change', function () {
            if (reducedMotionQuery.matches) stopAuto();
            else startAuto();
          });
        }

        showSlide(0, true);
      } else if (hasVideoSlide && mainVideo && videoSource) {
        mainImg.hidden = true;
        mainVideo.hidden = false;
        mainVideo.muted = true;
        mainVideo.playsInline = true;
        if (machine.image) {
          mainVideo.poster = machine.image;
        }
        videoSource.setAttribute('src', machine.video);
        mainVideo.load();
        const reduced = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
        if (!reduced) {
          const playAttempt = mainVideo.play();
          if (playAttempt && typeof playAttempt.catch === 'function') {
            playAttempt.catch(function () {});
          }
        }
      }
    }

    if (specsBody) {
      specsBody.innerHTML = machine.specs
        .map(function (row) {
          const valHtml = row.placeholder
            ? '<span class="placeholder-tag">Editable Placeholder</span> ' + escapeHtml(row.value)
            : escapeHtml(row.value);
          return '<tr><th scope="row">' + escapeHtml(row.label) + '</th><td>' + valHtml + '</td></tr>';
        })
        .join('');
    }

    if (variantsWrap) {
      if (machine.variantsTable) {
        const ths = machine.variantsTable.headers.map(function (h) {
          return '<th scope="col">' + escapeHtml(h) + '</th>';
        }).join('');
        const trs = machine.variantsTable.rows.map(function (r) {
          return '<tr>' + r.map(function (cell) { return '<td>' + escapeHtml(cell) + '</td>'; }).join('') + '</tr>';
        }).join('');
        variantsWrap.innerHTML =
          '<h3 class="heading-display heading-sm" style="margin:28px 0 8px;">Available Models</h3>' +
          '<div style="overflow-x:auto;"><table class="specs-table"><thead><tr>' + ths + '</tr></thead><tbody>' + trs + '</tbody></table></div>';
      } else {
        variantsWrap.innerHTML = '';
      }
    }

    if (appsList) {
      const apps = Array.isArray(machine.applications) ? machine.applications : [];
      appsList.innerHTML = apps.length
        ? apps.map(function (a) { return '<li>' + escapeHtml(a) + '</li>'; }).join('')
        : '<li>[Editable Placeholder: Confirm suitable applications with client]</li>';
    }

    if (brochureWrap) {
      if (machine.brochureAvailable && machine.brochureUrl) {
        brochureWrap.innerHTML =
          '<a class="btn btn--dark" href="' + escapeHtml(machine.brochureUrl) + '" download>Download Catalogue / Brochure (PDF)</a>';
      } else {
        brochureWrap.innerHTML =
          '<div class="placeholder-note">' +
            '<strong>Catalogue / Brochure Placeholder:</strong> No verified PDF brochure file is attached yet for this machine. Connect a client-approved PDF URL here when ready, or request current datasheets directly from our UAE team.' +
          '</div>';
      }
    }

    if (relatedWrap) {
      const related = products.filter(function (p) { return p.id !== machine.id && !p.catalogueLegacy; }).slice(0, 3);
      relatedWrap.innerHTML = related
        .map(function (item) {
          return createMachineCardMarkup(item).replace('btn--outline-light', 'btn--outline-dark');
        })
        .join('');
      relatedWrap.querySelectorAll('[data-reveal]').forEach(function (el) {
        el.classList.add('is-visible');
      });
    }

    if (productSelect) {
      const exists = Array.from(productSelect.options).some(function (opt) {
        return opt.value === machine.name;
      });
      if (!exists) {
        const opt = document.createElement('option');
        opt.value = machine.name;
        opt.textContent = machine.name;
        productSelect.insertBefore(opt, productSelect.firstChild.nextSibling);
      }
      productSelect.value = machine.name;
    }
  }

  /* ------------------------------------------------------------------------
     Same-Page Smooth Scroll for Top & Quote Form Links (No Page Reload)
     ------------------------------------------------------------------------ */
  function initQuoteAnchorScroll() {
    const formSection = document.getElementById('quote-form-section');
    if (!formSection) return;

    const reducedMotion = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    document.addEventListener('click', function (e) {
      const link = e.target.closest('a[href]');
      if (!link) return;
      const href = link.getAttribute('href') || '';
      const behavior = reducedMotion ? 'auto' : 'smooth';

      if (href === '#quote-form-section' || href === 'contact.html#quote-form-section') {
        e.preventDefault();
        formSection.scrollIntoView({ behavior: behavior, block: 'start' });
        if (window.location.hash !== '#quote-form-section' && window.history && window.history.replaceState) {
          window.history.replaceState(null, '', '#quote-form-section');
        }
      } else if (href === '#top' || href === 'contact.html') {
        e.preventDefault();
        window.scrollTo({ top: 0, behavior: behavior });
        if (window.location.hash && window.history && window.history.replaceState) {
          window.history.replaceState(null, '', window.location.pathname + window.location.search);
        }
      }
    });
  }

  /* ------------------------------------------------------------------------
     Quote / Contact Form Validation & Frontend-Ready Submission State
     ------------------------------------------------------------------------ */
  function initQuoteForms() {
    document.querySelectorAll('[data-quote-form]').forEach(function (form) {
      const statusBox = form.parentElement.querySelector('[data-form-status]');
      const statusTitle = statusBox ? statusBox.querySelector('[data-form-status-title]') : null;
      const statusMsg = statusBox ? statusBox.querySelector('[data-form-status-msg]') : null;
      const waBtn = statusBox ? statusBox.querySelector('[data-wa-handoff]') : null;
      const mailBtn = statusBox ? statusBox.querySelector('[data-mail-handoff]') : null;

      if (waBtn) {
        waBtn.addEventListener('click', function () {
          if (statusTitle) statusTitle.textContent = 'WhatsApp selected — complete sending in WhatsApp';
          if (statusMsg) statusMsg.textContent = 'Your pre-filled WhatsApp message was opened. Submit it inside WhatsApp to deliver your enquiry to our team.';
        });
      }

      if (mailBtn) {
        mailBtn.addEventListener('click', function () {
          if (statusTitle) statusTitle.textContent = 'Email client selected — send the draft to finish';
          if (statusMsg) statusMsg.textContent = 'Your email draft was opened. Press Send in your email application to deliver your enquiry to our team.';
        });
      }

      function setFieldError(input, message) {
        const group = input.closest('.form-group');
        const err = group ? group.querySelector('.form-error') : null;
        input.classList.toggle('is-invalid', Boolean(message));
        input.setAttribute('aria-invalid', message ? 'true' : 'false');
        if (err) err.textContent = message || '';
      }

      form.addEventListener('input', function (e) {
        if (e.target.matches('.form-control') && e.target.classList.contains('is-invalid')) {
          setFieldError(e.target, '');
        }
      });

      form.addEventListener('submit', function (e) {
        e.preventDefault();

        const nameInput = form.querySelector('[name="name"]');
        const companyInput = form.querySelector('[name="company"]');
        const emailInput = form.querySelector('[name="email"]');
        const phoneInput = form.querySelector('[name="phone"]');
        const productInput = form.querySelector('[name="product"]');
        const messageInput = form.querySelector('[name="message"]');

        let valid = true;

        if (!nameInput.value.trim()) {
          setFieldError(nameInput, 'Please enter your name.');
          valid = false;
        } else {
          setFieldError(nameInput, '');
        }

        const emailVal = emailInput.value.trim();
        const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        if (!emailVal || !emailPattern.test(emailVal)) {
          setFieldError(emailInput, 'Please enter a valid email address.');
          valid = false;
        } else {
          setFieldError(emailInput, '');
        }

        const phoneVal = phoneInput.value.trim();
        if (!phoneVal || phoneVal.replace(/[^0-9+]/g, '').length < 7) {
          setFieldError(phoneInput, 'Please enter a valid phone or WhatsApp number.');
          valid = false;
        } else {
          setFieldError(phoneInput, '');
        }

        if (!productInput.value) {
          setFieldError(productInput, 'Please select a product or category.');
          valid = false;
        } else {
          setFieldError(productInput, '');
        }

        if (!messageInput.value.trim() || messageInput.value.trim().length < 10) {
          setFieldError(messageInput, 'Please include brief details about your requirement (at least 10 characters).');
          valid = false;
        } else {
          setFieldError(messageInput, '');
        }

        if (!valid) {
          const firstInvalid = form.querySelector('.is-invalid');
          if (firstInvalid) firstInvalid.focus();
          return;
        }

        // Build clean summary for WhatsApp or mailto handoff (frontend-only until backend endpoint is wired)
        const summaryLines = [
          'NextGen Machine Trading LLC — Quote Enquiry',
          'Name: ' + nameInput.value.trim(),
          'Company: ' + (companyInput && companyInput.value.trim() ? companyInput.value.trim() : 'Not specified'),
          'Email: ' + emailVal,
          'Phone / WhatsApp: ' + phoneVal,
          'Product of Interest: ' + productInput.value,
          'Message: ' + messageInput.value.trim()
        ].join('\n');

        const whatsappUrl = 'https://wa.me/971507346749?text=' + encodeURIComponent(summaryLines);
        const mailtoUrl =
          'mailto:info@nextgensewingmachines.com?subject=' +
          encodeURIComponent('Quote Enquiry: ' + productInput.value) +
          '&body=' +
          encodeURIComponent(summaryLines);

        if (statusBox) {
          if (statusTitle) statusTitle.textContent = 'Enquiry prepared — not yet sent';
          if (statusMsg) statusMsg.textContent = 'Your enquiry has not been sent yet. Choose WhatsApp or open your email client below to send it directly to our team:';
          statusBox.hidden = false;
          if (waBtn) waBtn.href = whatsappUrl;
          if (mailBtn) mailBtn.href = mailtoUrl;
          statusBox.focus();
        }
      });
    });
  }

  /* ------------------------------------------------------------------------
     Floating Left Guided Catalogue Recommendation Assistant (Preview Only)
     ------------------------------------------------------------------------ */
  function initFloatingChatbot() {
    if (!window.NEXTGEN_DATA || !Array.isArray(window.NEXTGEN_DATA.products)) return;
    if (document.querySelector('[data-chat-log]')) return; // Inline prototype page has its own chat panel
    if (document.querySelector('[data-advisor-fab]')) return;

    const products = window.NEXTGEN_DATA.products;

    function findProd(id) {
      return products.find(function (p) { return p.id === id; });
    }

    const fab = document.createElement('button');
    fab.type = 'button';
    fab.className = 'advisor-fab';
    fab.setAttribute('data-advisor-fab', '');
    fab.setAttribute('aria-expanded', 'false');
    fab.setAttribute('aria-controls', 'advisor-drawer');
    fab.setAttribute('aria-label', 'Open Product Recommendation Assistant');
    fab.title = 'Product Recommendation Preview';
    fab.innerHTML =
      '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">' +
        '<path d="M21 11.5a8.38 8.38 0 0 1-.9 3.8 8.5 8.5 0 0 1-7.6 4.7 8.38 8.38 0 0 1-3.8-.9L3 21l1.9-5.7a8.38 8.38 0 0 1-.9-3.8 8.5 8.5 0 0 1 4.7-7.6 8.38 8.38 0 0 1 3.8-.9h.5a8.48 8.48 0 0 1 8 8v.5z"/>' +
      '</svg>';

    const drawer = document.createElement('aside');
    drawer.id = 'advisor-drawer';
    drawer.className = 'advisor-drawer';
    drawer.setAttribute('data-advisor-drawer', '');
    drawer.setAttribute('role', 'dialog');
    drawer.setAttribute('aria-modal', 'false');
    drawer.setAttribute('aria-labelledby', 'advisor-drawer-title');
    drawer.hidden = true;

    drawer.innerHTML =
      '<div class="advisor-drawer__header">' +
        '<div>' +
          '<h2 id="advisor-drawer-title" class="advisor-drawer__title">Catalogue Assistant</h2>' +
          '<span class="advisor-drawer__badge">Guided Recommendation Preview · Not a Final Quotation</span>' +
        '</div>' +
        '<button type="button" class="advisor-drawer__close" data-advisor-close aria-label="Close Product Recommendation Assistant">' +
          '<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" aria-hidden="true"><line x1="18" y1="6" x2="6" y2="18"/><line x1="6" y1="6" x2="18" y2="18"/></svg>' +
        '</button>' +
      '</div>' +
      '<div class="advisor-drawer__body">' +
        '<p class="advisor-drawer__intro">Tell us your production details for a guided match from our listed website catalogue (preview only, not a final quotation):</p>' +
        '<div class="advisor-samples-bar" aria-label="Quick example inputs">' +
          '<button type="button" class="advisor-sample-chip" data-advisor-sample="embroidery">Example: Cap Embroidery</button>' +
          '<button type="button" class="advisor-sample-chip" data-advisor-sample="denim">Example: Denim Sewing</button>' +
          '<button type="button" class="advisor-sample-chip" data-advisor-sample="nomatch">Example: No Catalogue Match</button>' +
        '</div>' +
        '<form class="advisor-form" data-advisor-form novalidate>' +
          '<div class="form-group">' +
            '<label class="form-label" for="adv-purpose">Production purpose <span class="req">*</span></label>' +
            '<input class="form-control" id="adv-purpose" name="purpose" type="text" placeholder="e.g. Caps, T-shirts, workwear, collar fusing, labels" required>' +
            '<span class="form-error" aria-live="polite"></span>' +
          '</div>' +
          '<div class="form-group">' +
            '<label class="form-label" for="adv-material">Material worked with <span class="req">*</span></label>' +
            '<input class="form-control" id="adv-material" name="material" type="text" placeholder="e.g. Cotton, heavy denim, canvas, leather, acrylic" required>' +
            '<span class="form-error" aria-live="polite"></span>' +
          '</div>' +
          '<div class="form-group">' +
            '<label class="form-label" for="adv-volume">Expected volume <span class="req">*</span></label>' +
            '<select class="form-control" id="adv-volume" name="volume" required>' +
              '<option value="">Select expected volume...</option>' +
              '<option value="small">Small / Custom Single-Unit</option>' +
              '<option value="medium">Medium Workshop</option>' +
              '<option value="high">High-Volume / Factory Line</option>' +
            '</select>' +
            '<span class="form-error" aria-live="polite"></span>' +
          '</div>' +
          '<div class="form-group">' +
            '<label class="form-label" for="adv-category">Desired machine category <span class="req">*</span></label>' +
            '<select class="form-control" id="adv-category" name="category" required>' +
              '<option value="">Select machine category...</option>' +
              '<option value="sewing-machines">Sewing machines</option>' +
              '<option value="embroidery-machines">Embroidery machines</option>' +
              '<option value="printing-machines">Printing machines</option>' +
              '<option value="laser-cutting-machines">Laser cutting machines</option>' +
              '<option value="laundry-machines">Laundry &amp; finishing machines</option>' +
              '<option value="threads">Threads</option>' +
              '<option value="spare-parts">Spare parts</option>' +
              '<option value="software">Software</option>' +
              '<option value="other">Other / Not sure yet</option>' +
            '</select>' +
            '<span class="form-error" aria-live="polite"></span>' +
          '</div>' +
          '<button class="btn btn--primary btn--sm" type="submit">Show Matching Products</button>' +
        '</form>' +
        '<div class="advisor-reply" data-advisor-reply hidden aria-live="polite"></div>' +
      '</div>';

    document.body.appendChild(fab);
    document.body.appendChild(drawer);

    const closeBtn = drawer.querySelector('[data-advisor-close]');
    const form = drawer.querySelector('[data-advisor-form]');
    const replyWrap = drawer.querySelector('[data-advisor-reply]');
    const introEl = drawer.querySelector('.advisor-drawer__intro');
    const sampleBar = drawer.querySelector('.advisor-samples-bar');

    function setOpen(open) {
      fab.setAttribute('aria-expanded', String(open));
      drawer.hidden = !open;
      if (open) {
        const focusTarget = form.hidden ? replyWrap.querySelector('a, button') : drawer.querySelector('#adv-purpose');
        if (focusTarget) focusTarget.focus();
      }
    }

    fab.addEventListener('click', function () {
      setOpen(drawer.hidden);
    });

    closeBtn.addEventListener('click', function () {
      setOpen(false);
      fab.focus();
    });

    document.addEventListener('keydown', function (e) {
      if (e.key === 'Escape' && !drawer.hidden) {
        setOpen(false);
        fab.focus();
      }
    });

    function buildRecommendationHtml(purpose, material, volume, category) {
      const combined = (purpose + ' ' + material).toLowerCase();
      const items = [];
      let noMatchReason = '';

      if (category === 'embroidery-machines') {
        if (volume === 'high') {
          items.push({
            machine: findProd('galaxy-multi-head-embroidery'),
            why: 'Listed in the catalogue for multi-head cap, garment, and flat fabric production across 6 to 18 heads (GX1206–GX1218) with 9/12/15 needle options and a 400 × 450 mm area.'
          });
        } else if (volume === 'medium') {
          items.push({
            machine: findProd('galaxy-gx1201-single-head'),
            why: 'Listed as a single-head embroidery configuration suited to custom embroidery and small-to-medium workshop runs.'
          });
          items.push({
            machine: findProd('galaxy-multi-head-embroidery'),
            why: 'Multi-head tubular option (6 to 18 heads, 400 × 450 mm field) if your workshop needs higher parallel output on caps or garments.'
          });
        } else {
          items.push({
            machine: findProd('galaxy-gx1201-single-head'),
            why: 'Matches custom or single-unit embroidery needs with the listed Galaxy GX1201 single-head model.'
          });
        }
      } else if (category === 'sewing-machines') {
        if (/(denim|canvas|heavy)/.test(combined)) {
          items.push({
            machine: findProd('singer-4411'),
            why: 'Its catalogue summary notes the Singer Heavy Duty 4411 is designed specifically for heavy-duty projects from denim to canvas.'
          });
          if (volume !== 'small') {
            items.push({
              machine: findProd('juki-ddl-8000c'),
              why: 'Direct-drive, high-speed 1-needle industrial lockstitch option for ongoing workshop or factory production.'
            });
          }
        } else if (volume === 'high') {
          items.push({
            machine: findProd('juki-ddl-8000c'),
            why: 'Listed as a direct-drive, high-speed, 1-needle lockstitch machine with automatic thread trimmer and electric feed length control for garment factories.'
          });
          items.push({
            machine: findProd('jack-f6'),
            why: 'Listed Energy Saver Lockstitch Machine suited for continuous lockstitch garment production lines.'
          });
        } else {
          items.push({
            machine: findProd('jack-f6'),
            why: 'Listed Energy Saver Lockstitch Machine suitable for workshop and tailoring garment assembly.'
          });
          items.push({
            machine: findProd('juki-ddl-8000c'),
            why: 'Direct-drive, high-speed 1-needle lockstitch option with automatic thread trimmer when higher stitching automation is needed.'
          });
        }
      } else if (category === 'printing-machines') {
        if (/(sublimation|screen\s*print|offset|uv\s*flatbed)/.test(combined)) {
          noMatchReason = 'Our website catalogue currently lists Direct-to-Film (DTF) printing machines only, not sublimation, screen-printing, offset, or UV flatbed systems.';
        } else {
          items.push({
            machine: findProd('dtf-printing-machine'),
            why: 'Listed Direct-to-Film (DTF) system in A3 (297 × 420 mm) and 60 cm (600 mm) widths with a powder curing shaker unit for T-shirts, hoodies, canvas bags, and caps.'
          });
        }
      } else if (category === 'laser-cutting-machines') {
        if (/(metal|steel|iron|aluminum|aluminium|brass|copper|stone|marble|granite|glass|ceramic)/.test(combined)) {
          noMatchReason = 'Our listed CO₂ laser machine covers fabric, leather, acrylic, wood, MDF, and rubber—not metals, stone, or glass.';
        } else {
          items.push({
            machine: findProd('co2-laser-cutting-machine'),
            why: 'Listed CO₂ laser cutting and engraving system supporting fabric, leather, acrylic, wood, MDF, and rubber across apparel and signage workflows.'
          });
        }
      } else if (category === 'laundry-machines') {
        if (/(wash|washing|laundry|dry\s*clean)/.test(combined)) {
          items.push({
            machine: findProd('commercial-laundry-equipment'),
            why: 'Listed category entry covering industrial washing machines, dry-cleaning, and commercial laundry systems.'
          });
          items.push({
            machine: findProd('battistella-saturnino'),
            why: 'Battistella Saturnino steam generator listed for laundry and garment pressing workflows.'
          });
        } else if (/(fusing|interlining|collar|cuff)/.test(combined)) {
          items.push({
            machine: findProd('hashima-hp-fusing-press'),
            why: 'Hashima HP-Series industrial ironing & fusing press listed specifically for garment pressing and collar/cuff interlining fusing.'
          });
          items.push({
            machine: findProd('battistella-saturnino'),
            why: 'Battistella Saturnino steam generator for complementary garment finishing.'
          });
        } else {
          items.push({
            machine: findProd('battistella-saturnino'),
            why: 'Listed Battistella Saturnino steam generator for garment pressing and finishing.'
          });
          items.push({
            machine: findProd('hashima-hp-fusing-press'),
            why: 'Listed Hashima HP-Series industrial ironing & fusing press for factories and tailoring rooms.'
          });
        }
      } else if (category === 'threads') {
        items.push({
          machine: findProd('industrial-threads-supply'),
          why: 'Listed for industrial sewing and multi-head embroidery workflows; confirm thread weights, deniers, and colors with our team.'
        });
      } else if (category === 'spare-parts') {
        items.push({
          machine: findProd('genuine-spare-parts'),
          why: 'Listed replacement spare parts and attachments supporting sewing, embroidery, DTF printing, CO₂ laser, and laundry machines by model or part code.'
        });
      } else if (category === 'software') {
        items.push({
          machine: findProd('production-software-solutions'),
          why: 'Listed catalogue entry for embroidery digitizing, DTF print RIP, and laser file workflows (licensed software titles are confirmed by enquiry).'
        });
      } else {
        noMatchReason = 'No single listed catalogue category was selected or matched for this requirement. Use our contact and quote form so the team can review your setup directly.';
      }

      const volLabelMap = { small: 'Small / Single-Unit', medium: 'Medium Workshop', high: 'High-Volume / Factory Line' };
      const catObj = (window.NEXTGEN_DATA.categories || []).find(function (c) { return c.id === category; });
      const catLabel = catObj ? catObj.name : 'Other / Not sure yet';

      let html =
        '<div class="advisor-summary-bubble">' +
          '<strong>Preview Inputs:</strong> ' + escapeHtml(purpose) + ' · ' + escapeHtml(material) +
          ' · ' + escapeHtml(volLabelMap[volume] || volume) + ' · ' + escapeHtml(catLabel) +
        '</div>' +
        '<p class="advisor-preview-banner"><strong>Guided Recommendation Preview:</strong> Drawn from existing website catalogue listings only. This is not a final quotation, price, stock confirmation, or delivery commitment.</p>';

      if (!items.length || !items[0].machine) {
        html +=
          '<div class="advisor-rec-card">' +
            '<h3 class="advisor-rec-card__title">No Suitable Catalogue Match Found</h3>' +
            '<p class="advisor-rec-card__why">' + escapeHtml(noMatchReason) + '</p>' +
            '<p class="advisor-rec-card__disclaimer">Share your exact requirements through our Contact &amp; Quote form for direct team guidance.</p>' +
            '<div class="advisor-actions">' +
              '<a class="btn btn--primary btn--sm" href="contact.html#quote-form-section">Open Contact &amp; Quote Form</a>' +
            '</div>' +
          '</div>';
      } else {
        items.forEach(function (entry) {
          const m = entry.machine;
          if (!m) return;
          const imgHtml = m.image
            ? '<img class="advisor-rec-card__img" src="' + escapeHtml(m.image) + '" alt="' + escapeHtml(m.name) + '">'
            : '';
          html +=
            '<div class="advisor-rec-card">' +
              '<div class="advisor-rec-card__head">' +
                imgHtml +
                '<div>' +
                  '<div class="advisor-rec-card__cat">' + escapeHtml(m.categoryLabel || catLabel) + '</div>' +
                  '<h3 class="advisor-rec-card__title">' + escapeHtml(m.name) + '</h3>' +
                '</div>' +
              '</div>' +
              '<p class="advisor-rec-card__why"><strong>Why it may fit:</strong> ' + escapeHtml(entry.why) + '</p>' +
              '<div class="advisor-actions">' +
                '<a class="btn btn--primary btn--sm" href="product-detail.html?id=' + encodeURIComponent(m.id) + '">View Product Details</a>' +
                '<a class="btn btn--outline-light btn--sm" href="contact.html#quote-form-section">Get a Quote</a>' +
              '</div>' +
            '</div>';
        });
      }

      html +=
        '<button type="button" class="btn btn--outline-light btn--sm" data-advisor-edit>Edit Inputs / Search Again</button>';
      return html;
    }

    drawer.querySelectorAll('[data-advisor-sample]').forEach(function (btn) {
      btn.addEventListener('click', function () {
        const key = btn.getAttribute('data-advisor-sample');
        const purpIn = form.querySelector('[name="purpose"]');
        const matIn = form.querySelector('[name="material"]');
        const volIn = form.querySelector('[name="volume"]');
        const catIn = form.querySelector('[name="category"]');
        if (key === 'embroidery') {
          purpIn.value = 'Caps and uniforms';
          matIn.value = 'Cotton twill';
          volIn.value = 'high';
          catIn.value = 'embroidery-machines';
        } else if (key === 'denim') {
          purpIn.value = 'Heavy seams & workwear bags';
          matIn.value = 'Heavy denim and canvas';
          volIn.value = 'small';
          catIn.value = 'sewing-machines';
        } else {
          purpIn.value = 'Architectural metal cutting';
          matIn.value = 'Stainless steel sheet';
          volIn.value = 'medium';
          catIn.value = 'laser-cutting-machines';
        }
        form.querySelectorAll('.is-invalid').forEach(function (el) { el.classList.remove('is-invalid'); });
        form.querySelectorAll('.form-error').forEach(function (el) { el.textContent = ''; });
      });
    });

    form.addEventListener('input', function (e) {
      if (e.target.matches('.form-control') && e.target.classList.contains('is-invalid')) {
        e.target.classList.remove('is-invalid');
        const g = e.target.closest('.form-group');
        const err = g ? g.querySelector('.form-error') : null;
        if (err) err.textContent = '';
      }
    });

    form.addEventListener('submit', function (e) {
      e.preventDefault();
      const fields = ['purpose', 'material', 'volume', 'category'];
      let ok = true;

      fields.forEach(function (name) {
        const input = form.querySelector('[name="' + name + '"]');
        const group = input.closest('.form-group');
        const err = group ? group.querySelector('.form-error') : null;
        const val = input.value.trim();
        if (!val) {
          input.classList.add('is-invalid');
          if (err) err.textContent = 'Required';
          ok = false;
        } else {
          input.classList.remove('is-invalid');
          if (err) err.textContent = '';
        }
      });

      if (!ok) {
        const firstErr = form.querySelector('.is-invalid');
        if (firstErr) firstErr.focus();
        return;
      }

      const purpVal = form.querySelector('[name="purpose"]').value.trim();
      const matVal = form.querySelector('[name="material"]').value.trim();
      const volVal = form.querySelector('[name="volume"]').value;
      const catVal = form.querySelector('[name="category"]').value;

      replyWrap.innerHTML = buildRecommendationHtml(purpVal, matVal, volVal, catVal);
      form.hidden = true;
      introEl.hidden = true;
      sampleBar.hidden = true;
      replyWrap.hidden = false;

      const editBtn = replyWrap.querySelector('[data-advisor-edit]');
      if (editBtn) {
        editBtn.addEventListener('click', function () {
          replyWrap.hidden = true;
          form.hidden = false;
          introEl.hidden = false;
          sampleBar.hidden = false;
          form.querySelector('[name="purpose"]').focus();
        });
      }
    });
  }

  /* ------------------------------------------------------------------------
     Boot
     ------------------------------------------------------------------------ */
  document.addEventListener('DOMContentLoaded', function () {
    initNavigation();
    initQuoteAnchorScroll();
    renderCategoryCards(document.querySelector('[data-categories-grid]'));
    renderFeaturedMachines(document.querySelector('[data-featured-machines]'));
    initCataloguePage();
    initProductDetailPage();
    initQuoteForms();
    initFloatingChatbot();
    initReveal();
  });
})();
