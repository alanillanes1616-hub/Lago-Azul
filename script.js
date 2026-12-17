/* ══════════════════════════════════════════════════════════════
   LAGO AZUL LEGAL — INTERACTIVIDAD Y ENLACES CENTRALIZADOS
   ══════════════════════════════════════════════════════════════ */

(function () {
  'use strict';

  const DEFAULT_WA_PHONE = '59171571550';

  function buildWhatsAppUrl(phone, text) {
    const cleanPhone = String(phone || DEFAULT_WA_PHONE).replace(/\D+/g, '');
    const message = String(text || 'Hola, quisiera una consulta gratuita con Lago Azul en Achachicala, La Paz.').trim();
    return `https://wa.me/${cleanPhone}?text=${encodeURIComponent(message)}`;
  }

  document.querySelectorAll('[data-wa-text]').forEach((el) => {
    const phone = el.getAttribute('data-wa-phone') || DEFAULT_WA_PHONE;
    const text = el.getAttribute('data-wa-text');
    el.setAttribute('href', buildWhatsAppUrl(phone, text));
    el.setAttribute('target', '_blank');
    el.setAttribute('rel', 'noopener noreferrer');
  });

  const navbar = document.getElementById('navbar');
  const hamburger = document.getElementById('hamburger');
  const navLinks = document.getElementById('navLinks');
  const navOverlay = document.getElementById('navOverlay');

  if (navbar) {
    window.addEventListener('scroll', () => {
      navbar.classList.toggle('scrolled', window.scrollY > 16);
    }, { passive: true });
  }

  function openMenu() {
    if (!navLinks || !navOverlay || !hamburger) return;
    navLinks.classList.add('open');
    navOverlay.classList.add('visible');
    hamburger.classList.add('open');
    hamburger.setAttribute('aria-expanded', 'true');
    document.body.style.overflow = 'hidden';
  }

  function closeMenu() {
    if (!navLinks || !navOverlay || !hamburger) return;
    navLinks.classList.remove('open');
    navOverlay.classList.remove('visible');
    hamburger.classList.remove('open');
    hamburger.setAttribute('aria-expanded', 'false');
    document.body.style.overflow = '';
  }

  if (hamburger) {
    hamburger.addEventListener('click', () => {
      if (navLinks?.classList.contains('open')) {
        closeMenu();
      } else {
        openMenu();
      }
    });
  }

  if (navOverlay) {
    navOverlay.addEventListener('click', closeMenu);
  }

  if (navLinks) {
    navLinks.querySelectorAll('a').forEach((link) => {
      link.addEventListener('click', closeMenu);
    });
  }

  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && navLinks?.classList.contains('open')) {
      closeMenu();
    }
  });

  const tabBtns = document.querySelectorAll('.tab-btn');
  const tabPanels = document.querySelectorAll('.tab-panel');

  tabBtns.forEach((btn) => {
    btn.addEventListener('click', () => {
      const target = btn.dataset.tab;

      tabBtns.forEach((b) => {
        b.classList.remove('active');
        b.setAttribute('aria-selected', 'false');
      });
      tabPanels.forEach((p) => p.classList.remove('active'));

      btn.classList.add('active');
      btn.setAttribute('aria-selected', 'true');

      const panel = document.getElementById('tab-' + target);
      if (panel) panel.classList.add('active');
    });
  });

  const tabsNav = document.getElementById('tabsNav');
  if (tabsNav) {
    tabsNav.addEventListener('keydown', (e) => {
      const current = tabsNav.querySelector('.tab-btn.active');
      const all = [...tabsNav.querySelectorAll('.tab-btn')];
      const idx = all.indexOf(current);
      if (idx === -1) return;

      let nextIdx = idx;
      if (e.key === 'ArrowRight') nextIdx = (idx + 1) % all.length;
      if (e.key === 'ArrowLeft') nextIdx = (idx - 1 + all.length) % all.length;
      if (nextIdx !== idx) {
        all[nextIdx].focus();
        all[nextIdx].click();
      }
    });
  }

  const sections = document.querySelectorAll('section[id]');
  const navLinkEls = document.querySelectorAll('.nav-link');

  if (sections.length && navLinkEls.length) {
    const sectionObserver = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (!entry.isIntersecting) return;
        const id = entry.target.getAttribute('id');
        navLinkEls.forEach((link) => {
          link.classList.toggle('active-section', link.getAttribute('href') === '#' + id);
        });
      });
    }, { rootMargin: '-25% 0px -60% 0px', threshold: 0 });

    sections.forEach((sec) => sectionObserver.observe(sec));
  }

  document.querySelectorAll('a[href^="#"]').forEach((anchor) => {
    anchor.addEventListener('click', (e) => {
      const href = anchor.getAttribute('href');
      if (!href || href === '#') return;
      const target = document.querySelector(href);
      if (!target) return;
      e.preventDefault();
      const offset = 82;
      const top = target.getBoundingClientRect().top + window.scrollY - offset;
      window.scrollTo({ top, behavior: 'smooth' });
    });
  });
})();
