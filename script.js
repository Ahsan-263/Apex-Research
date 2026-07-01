/* Apex Research Peptides — site interactions (shared across all pages) */
(function () {
  'use strict';

  /* ---- Shared footer injection (pages with <div data-footer>) ---- */
  const footerMount = document.querySelector('[data-footer]');
  if (footerMount) {
    footerMount.outerHTML = `
    <footer class="site-footer">
      <div class="container footer-grid">
        <div class="footer-brand">
          <a href="index.html" class="brand">
            <span class="brand-mark" aria-hidden="true">
              <svg viewBox="0 0 32 32" width="24" height="24" fill="none">
                <circle cx="16" cy="6" r="3.2" fill="currentColor"/><circle cx="6" cy="22" r="3.2" fill="currentColor"/><circle cx="26" cy="22" r="3.2" fill="currentColor"/>
                <path d="M16 8.5 8 19.5M16 8.5 24 19.5M9 22h14" stroke="currentColor" stroke-width="1.8" stroke-linecap="round"/>
              </svg>
            </span>
            <span class="brand-text">Apex<strong>Research</strong></span>
          </a>
          <p>Research-grade peptides and compounds for laboratory and scientific use only.</p>
        </div>
        <div class="footer-col">
          <h4>Research</h4>
          <a href="shop.html?cat=metabolic">Metabolic</a>
          <a href="shop.html?cat=recovery">Recovery</a>
          <a href="shop.html?cat=longevity">Longevity</a>
          <a href="shop.html?cat=cognitive">Cognitive</a>
        </div>
        <div class="footer-col">
          <h4>Company</h4>
          <a href="about.html">About</a>
          <a href="about.html#quality">Quality</a>
          <a href="coa.html">COA Library</a>
          <a href="index.html#faq">FAQ</a>
        </div>
        <div class="footer-col">
          <h4>Support</h4>
          <a href="contact.html">Contact</a>
          <a href="coa.html">Request a COA</a>
          <a href="shop.html">Shop</a>
        </div>
      </div>
      <div class="container footer-bottom">
        <p class="disclaimer"><strong>Research Use Only.</strong> Products are intended strictly for laboratory and scientific research. Not for human or animal consumption, diagnostic, or therapeutic use.</p>
        <p class="copyright">© 2026 Apex Research Peptides. All rights reserved.</p>
      </div>
    </footer>`;
  }

  /* ---- Sticky header shadow on scroll ---- */
  const header = document.getElementById('siteHeader');
  const onScroll = () => header.classList.toggle('scrolled', window.scrollY > 8);
  onScroll();
  window.addEventListener('scroll', onScroll, { passive: true });

  /* ---- Mobile nav toggle ---- */
  const toggle = document.getElementById('navToggle');
  const nav = document.getElementById('mainNav');
  toggle.addEventListener('click', () => {
    const open = nav.classList.toggle('open');
    toggle.classList.toggle('open', open);
    toggle.setAttribute('aria-expanded', String(open));
  });
  nav.querySelectorAll('a').forEach((a) =>
    a.addEventListener('click', () => {
      nav.classList.remove('open');
      toggle.classList.remove('open');
      toggle.setAttribute('aria-expanded', 'false');
    })
  );

  /* ---- FAQ accordion ---- */
  document.querySelectorAll('.acc-trigger').forEach((btn) => {
    btn.addEventListener('click', () => {
      const item = btn.closest('.acc-item');
      const panel = item.querySelector('.acc-panel');
      const isOpen = item.classList.contains('open');

      // close all
      document.querySelectorAll('.acc-item').forEach((i) => {
        i.classList.remove('open');
        i.querySelector('.acc-panel').style.maxHeight = null;
        i.querySelector('.acc-trigger').setAttribute('aria-expanded', 'false');
      });

      // open the clicked one if it was closed
      if (!isOpen) {
        item.classList.add('open');
        panel.style.maxHeight = panel.scrollHeight + 'px';
        btn.setAttribute('aria-expanded', 'true');
      }
    });
  });

  /* ---- Scroll reveal ---- */
  const revealEls = document.querySelectorAll(
    '.section-head, .split-copy, .split-media, .cat-card, .qa-item, .coa-feature, .flow-step, .acc-item, .hero-copy, .hero-visual, .value-card, .team-card, .product-card, .coa-feature-l, .stat, .info-card, .coa-help'
  );
  revealEls.forEach((el) => el.classList.add('reveal'));

  if ('IntersectionObserver' in window) {
    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('in');
            io.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.12, rootMargin: '0px 0px -8% 0px' }
    );
    revealEls.forEach((el) => io.observe(el));
  } else {
    revealEls.forEach((el) => el.classList.add('in'));
  }

  /* ---- Footer year (keeps copyright current) ---- */
  const yearTarget = document.querySelector('.copyright');
  if (yearTarget) {
    yearTarget.textContent = '© ' + new Date().getFullYear() + ' Apex Research Peptides. All rights reserved.';
  }

  /* ============================================================
     SHOP — category filter + search
     ============================================================ */
  const productGrid = document.getElementById('productGrid');
  if (productGrid) {
    const cards = Array.from(productGrid.querySelectorAll('.product-card'));
    const tabs = document.querySelectorAll('#filterTabs .filter-tab');
    const search = document.getElementById('shopSearch');
    const countEl = document.getElementById('resultCount');
    const noResults = document.getElementById('noResults');
    const clearBtn = document.getElementById('clearFilters');
    let activeCat = 'all';

    function applyShop() {
      const q = (search.value || '').trim().toLowerCase();
      let visible = 0;
      cards.forEach((card) => {
        const matchCat = activeCat === 'all' || card.dataset.category === activeCat;
        const matchText = !q || card.dataset.name.toLowerCase().includes(q);
        const show = matchCat && matchText;
        card.style.display = show ? '' : 'none';
        if (show) visible++;
      });
      if (countEl) countEl.textContent = visible + (visible === 1 ? ' compound' : ' compounds');
      if (noResults) noResults.hidden = visible !== 0;
    }

    tabs.forEach((tab) =>
      tab.addEventListener('click', () => {
        tabs.forEach((t) => t.classList.remove('active'));
        tab.classList.add('active');
        activeCat = tab.dataset.filter;
        applyShop();
      })
    );
    search.addEventListener('input', applyShop);
    if (clearBtn)
      clearBtn.addEventListener('click', () => {
        search.value = '';
        activeCat = 'all';
        tabs.forEach((t) => t.classList.toggle('active', t.dataset.filter === 'all'));
        applyShop();
      });

    // Honor ?cat= deep-link from footer/category links
    const params = new URLSearchParams(window.location.search);
    const cat = params.get('cat');
    if (cat) {
      const target = Array.from(tabs).find((t) => t.dataset.filter === cat);
      if (target) target.click();
    }
    applyShop();
  }

  /* ============================================================
     COA LIBRARY — category filter + search over table rows
     ============================================================ */
  const coaBody = document.getElementById('coaTableBody');
  if (coaBody) {
    const rows = Array.from(coaBody.querySelectorAll('tr'));
    const tabs = document.querySelectorAll('#coaFilterTabs .filter-tab');
    const search = document.getElementById('coaSearch');
    const noResults = document.getElementById('coaNoResults');
    let activeCat = 'all';

    function applyCoa() {
      const q = (search.value || '').trim().toLowerCase();
      let visible = 0;
      rows.forEach((row) => {
        const matchCat = activeCat === 'all' || row.dataset.category === activeCat;
        const matchText = !q || row.dataset.name.toLowerCase().includes(q);
        const show = matchCat && matchText;
        row.style.display = show ? '' : 'none';
        if (show) visible++;
      });
      if (noResults) noResults.hidden = visible !== 0;
    }

    tabs.forEach((tab) =>
      tab.addEventListener('click', () => {
        tabs.forEach((t) => t.classList.remove('active'));
        tab.classList.add('active');
        activeCat = tab.dataset.filter;
        applyCoa();
      })
    );
    search.addEventListener('input', applyCoa);

    // Prevent the placeholder "#" download links from jumping the page
    coaBody.querySelectorAll('.coa-dl').forEach((a) =>
      a.addEventListener('click', (e) => {
        e.preventDefault();
        a.textContent = '⬇ Requested';
        setTimeout(() => (a.textContent = '⬇ PDF'), 1600);
      })
    );
    applyCoa();
  }

  /* ============================================================
     CONTACT — client-side validation + success state
     (front-end only; wire to a backend/email service to actually send)
     ============================================================ */
  const form = document.getElementById('contactForm');
  if (form) {
    const status = document.getElementById('formStatus');
    form.addEventListener('submit', (e) => {
      e.preventDefault();
      status.className = 'form-status';
      status.textContent = '';

      const name = form.name.value.trim();
      const email = form.email.value.trim();
      const subject = form.subject.value;
      const message = form.message.value.trim();
      const ack = form.ruoAck.checked;
      const emailOk = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);

      if (!name || !emailOk || !subject || !message || !ack) {
        status.classList.add('error');
        status.textContent = !emailOk && email
          ? 'Please enter a valid email address.'
          : 'Please complete all required fields and confirm research use.';
        return;
      }

      status.classList.add('success');
      status.textContent = 'Thanks, ' + name + '! Your message has been received — we\'ll reply within one business day.';
      form.reset();
    });
  }
})();
