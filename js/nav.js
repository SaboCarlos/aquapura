/**
 * nav.js — Navbar scroll behaviour + mobile drawer
 * Responsibilities:
 *  - Toggle nav--solid on scroll
 *  - Open/close mobile drawer with ARIA updates
 *  - Trap focus in open drawer
 *  - Close drawer on route change / Escape
 */

(function () {
  'use strict';

  const navbar   = document.getElementById('navbar');
  const toggle   = document.getElementById('menu-toggle');
  const drawer   = document.getElementById('nav-drawer');

  if (!navbar || !toggle || !drawer) return;

  // ---- Scroll handler ----
  const SCROLL_THRESHOLD = 20;

  function updateNavStyle() {
    if (window.scrollY > SCROLL_THRESHOLD) {
      navbar.classList.add('nav--solid');
      navbar.classList.remove('nav--transparent');
    } else {
      navbar.classList.add('nav--transparent');
      navbar.classList.remove('nav--solid');
    }
  }

  // Throttle with rAF
  let rafScheduled = false;
  window.addEventListener('scroll', () => {
    if (rafScheduled) return;
    rafScheduled = true;
    requestAnimationFrame(() => {
      updateNavStyle();
      rafScheduled = false;
    });
  }, { passive: true });

  updateNavStyle();

  // ---- Mobile drawer ----
  const drawerLinks = drawer.querySelectorAll('a, button');

  function openDrawer() {
    toggle.setAttribute('aria-expanded', 'true');
    toggle.setAttribute('aria-label', 'Fechar menu');
    drawer.setAttribute('aria-hidden', 'false');
    drawerLinks.forEach(el => el.setAttribute('tabindex', '0'));
    document.body.style.overflow = 'hidden';
    // Focus first link for keyboard users
    drawerLinks[0]?.focus();
  }

  function closeDrawer() {
    toggle.setAttribute('aria-expanded', 'false');
    toggle.setAttribute('aria-label', 'Abrir menu');
    drawer.setAttribute('aria-hidden', 'true');
    drawerLinks.forEach(el => el.setAttribute('tabindex', '-1'));
    document.body.style.overflow = '';
    toggle.focus();
  }

  toggle.addEventListener('click', () => {
    const isOpen = toggle.getAttribute('aria-expanded') === 'true';
    isOpen ? closeDrawer() : openDrawer();
  });

  // Close on link click
  drawerLinks.forEach(link => {
    link.addEventListener('click', closeDrawer);
  });

  // Close on Escape
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && toggle.getAttribute('aria-expanded') === 'true') {
      closeDrawer();
    }
  });

  // Focus trap inside drawer
  drawer.addEventListener('keydown', (e) => {
    if (e.key !== 'Tab') return;
    const focusable = [...drawerLinks].filter(el => el.getAttribute('tabindex') !== '-1');
    if (!focusable.length) return;
    const first = focusable[0];
    const last  = focusable[focusable.length - 1];
    if (e.shiftKey && document.activeElement === first) {
      e.preventDefault();
      last.focus();
    } else if (!e.shiftKey && document.activeElement === last) {
      e.preventDefault();
      first.focus();
    }
  });

  // Close if clicking outside
  document.addEventListener('click', (e) => {
    if (
      toggle.getAttribute('aria-expanded') === 'true' &&
      !navbar.contains(e.target)
    ) {
      closeDrawer();
    }
  });

})();
