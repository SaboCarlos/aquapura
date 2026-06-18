/**
 * reveal.js — Scroll-triggered reveal animations
 * Uses IntersectionObserver with a graceful fallback.
 * Respects prefers-reduced-motion.
 */

(function () {
  'use strict';

  const SELECTOR   = '.reveal';
  const CLASS_SHOW = 'is-visible';

  // Respect prefers-reduced-motion
  const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  if (prefersReducedMotion) {
    // Show all instantly — no animation
    document.querySelectorAll(SELECTOR).forEach(el => el.classList.add(CLASS_SHOW));
    return;
  }

  if (!('IntersectionObserver' in window)) {
    // Fallback for very old browsers
    document.querySelectorAll(SELECTOR).forEach(el => el.classList.add(CLASS_SHOW));
    return;
  }

  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add(CLASS_SHOW);
          observer.unobserve(entry.target); // fire once
        }
      });
    },
    {
      threshold: 0.12,
      rootMargin: '0px 0px -40px 0px',
    }
  );

  document.querySelectorAll(SELECTOR).forEach(el => observer.observe(el));

})();
