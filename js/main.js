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

    const mediaHtml = machine.image
      ? (
          '<div class="machine-card__media">' +
            '<span class="machine-card__badge">' + escapeHtml(machine.badge) + '</span>' +
            '<img src="' + escapeHtml(machine.image) + '" alt="' + escapeHtml(machine.name + ' supplied by NextGen Machine Trading LLC') + '" loading="lazy">' +
            (hoverItems
              ? '<div class="machine-card__drawer"><div class="machine-card__drawer-title">Key Specifications</div><ul>' + hoverItems + '</ul></div>'
              : '') +
          '</div>'
        )
      : (
          '<div class="machine-card__media machine-card__media--pending">' +
            '<span class="machine-card__badge">' + escapeHtml(machine.badge || 'Pending Review') + '</span>' +
          '</div>'
        );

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
          return (
            '<button type="button" class="filter-pill' + (isActive ? ' is-active' : '') + '"' +
            ' data-category="' + escapeHtml(cat.id) + '" aria-pressed="' + String(isActive) + '">' +
            escapeHtml(cat.name) +
            '</button>'
          );
        })
        .join('');
    }

    function renderGrid() {
      const q = searchTerm.trim().toLowerCase();
      const filtered = window.NEXTGEN_DATA.products.filter(function (item) {
        const matchesCat = activeCategory === 'all' || item.categoryId === activeCategory;
        if (!matchesCat) return false;
        if (!q) return true;
        const haystack = [item.name, item.categoryLabel, item.shortSummary, item.overview]
          .concat(item.cardSpecs || [])
          .join(' ')
          .toLowerCase();
        return haystack.indexOf(q) !== -1;
      });

      if (countEl) {
        countEl.textContent = filtered.length + ' ' + (filtered.length === 1 ? 'listing' : 'listings') + ' shown';
      }

      if (!filtered.length) {
        grid.innerHTML =
          '<div class="placeholder-note" style="grid-column: 1 / -1;">' +
            'No matching machinery entries found. Try clearing your filter or <a href="contact.html" style="text-decoration:underline;font-weight:700;">contact our UAE team</a> for direct availability.' +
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
    const thumbsWrap = document.querySelector('[data-detail-thumbs]');
    const specsBody = document.querySelector('[data-detail-specs]');
    const variantsWrap = document.querySelector('[data-detail-variants]');
    const appsList = document.querySelector('[data-detail-apps]');
    const brochureWrap = document.querySelector('[data-detail-brochure]');
    const relatedWrap = document.querySelector('[data-detail-related]');
    const productSelect = document.querySelector('#quote-product');

    if (breadcrumbName) breadcrumbName.textContent = machine.name;
    if (titleEl) titleEl.textContent = machine.name;
    if (catEl) catEl.textContent = machine.categoryLabel || 'Flagged for Client Confirmation';
    if (badgeEl) badgeEl.textContent = machine.badge;
    if (overviewEl) overviewEl.textContent = machine.overview;

    if (mainImg) {
      if (machine.image) {
        mainImg.src = machine.image;
        mainImg.alt = machine.name + ' — NextGen Machine Trading LLC';
      } else {
        const mainWrap = mainImg.parentElement;
        mainWrap.classList.add('detail-gallery__main--pending');
        mainWrap.innerHTML =
          '<span class="machine-card__media-note">Product photo not yet supplied for ' + escapeHtml(machine.name) + '</span>';
      }
    }

    if (thumbsWrap) {
      const gallery = Array.isArray(machine.gallery) && machine.gallery.length
        ? machine.gallery
        : (machine.image ? [machine.image] : []);
      if (gallery.length > 1) {
        thumbsWrap.innerHTML = gallery
          .map(function (src, idx) {
            return (
              '<button type="button" class="detail-thumb' + (idx === 0 ? ' is-active' : '') + '" data-thumb-src="' + escapeHtml(src) + '" aria-label="View photo ' + (idx + 1) + '">' +
                '<img src="' + escapeHtml(src) + '" alt="' + escapeHtml(machine.name) + ' view ' + (idx + 1) + '">' +
              '</button>'
            );
          })
          .join('');
        thumbsWrap.addEventListener('click', function (e) {
          const btn = e.target.closest('[data-thumb-src]');
          if (!btn || !mainImg) return;
          mainImg.src = btn.getAttribute('data-thumb-src');
          thumbsWrap.querySelectorAll('.detail-thumb').forEach(function (t) {
            t.classList.remove('is-active');
          });
          btn.classList.add('is-active');
        });
      } else {
        thumbsWrap.hidden = true;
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
      const related = products.filter(function (p) { return p.id !== machine.id; }).slice(0, 3);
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
     Quote / Contact Form Validation & Frontend-Ready Submission State
     ------------------------------------------------------------------------ */
  function initQuoteForms() {
    document.querySelectorAll('[data-quote-form]').forEach(function (form) {
      const statusBox = form.parentElement.querySelector('[data-form-status]');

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
          statusBox.hidden = false;
          const waBtn = statusBox.querySelector('[data-wa-handoff]');
          const mailBtn = statusBox.querySelector('[data-mail-handoff]');
          if (waBtn) waBtn.href = whatsappUrl;
          if (mailBtn) mailBtn.href = mailtoUrl;
          statusBox.focus();
        }
      });
    });
  }

  /* ------------------------------------------------------------------------
     Boot
     ------------------------------------------------------------------------ */
  document.addEventListener('DOMContentLoaded', function () {
    initNavigation();
    renderCategoryCards(document.querySelector('[data-categories-grid]'));
    renderFeaturedMachines(document.querySelector('[data-featured-machines]'));
    initCataloguePage();
    initProductDetailPage();
    initQuoteForms();
    initReveal();
  });
})();
