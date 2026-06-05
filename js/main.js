/* ============================================================
   Boston Vitality — main.js
   Handles: mobile nav toggle, FAQ accordion, scroll fade-in
   ============================================================ */

(function () {
  'use strict';

  /* ── Mobile Navigation Toggle ── */
  var hamburger  = document.querySelector('.nav__hamburger');
  var navMenu    = document.getElementById('nav-menu');
  var siteHeader = document.querySelector('.site-header');

  function closeNav() {
    if (!navMenu) return;
    navMenu.classList.remove('is-open');
    hamburger.setAttribute('aria-expanded', 'false');
    var spans = hamburger.querySelectorAll('span');
    spans[0].style.transform = '';
    spans[1].style.opacity   = '';
    spans[2].style.transform = '';
  }

  if (hamburger && navMenu) {
    hamburger.addEventListener('click', function () {
      var isOpen = navMenu.classList.toggle('is-open');
      hamburger.setAttribute('aria-expanded', String(isOpen));
      var spans = hamburger.querySelectorAll('span');
      if (isOpen) {
        spans[0].style.transform = 'translateY(8px) rotate(45deg)';
        spans[1].style.opacity   = '0';
        spans[2].style.transform = 'translateY(-8px) rotate(-45deg)';
      } else {
        closeNav();
      }
    });

    navMenu.querySelectorAll('.nav__link').forEach(function (link) {
      link.addEventListener('click', closeNav);
    });

    document.addEventListener('click', function (e) {
      if (siteHeader && !siteHeader.contains(e.target)) closeNav();
    });
  }

  /* ── FAQ Accordion ── */
  var faqButtons = document.querySelectorAll('.faq-item__btn');

  faqButtons.forEach(function (btn) {
    btn.addEventListener('click', function () {
      var expanded = btn.getAttribute('aria-expanded') === 'true';
      var answerId = btn.getAttribute('aria-controls');
      var answer   = document.getElementById(answerId);

      /* Close all others */
      faqButtons.forEach(function (other) {
        if (other !== btn) {
          other.setAttribute('aria-expanded', 'false');
          var otherId = other.getAttribute('aria-controls');
          var otherAnswer = document.getElementById(otherId);
          if (otherAnswer) otherAnswer.hidden = true;
        }
      });

      /* Toggle current */
      btn.setAttribute('aria-expanded', String(!expanded));
      if (answer) answer.hidden = expanded;
    });
  });

  /* ── Intersection Observer: fade-in on scroll ── */
  var fadeTargets = document.querySelectorAll(
    '.hero__content, ' +
    '.states-section__content, .states-section__grid, ' +
    '.expansion-section__content, .expansion-section__map, ' +
    '.stats-bar__item, ' +
    '.how-it-works__header, .step-card, ' +
    '.why-section__title, .why-card, ' +
    '.reviews-section__title, .review-card, ' +
    '.faq-section__title, .faq-list, ' +
    '.cta-banner__inner'
  );

  if ('IntersectionObserver' in window) {
    var observer = new IntersectionObserver(
      function (entries) {
        entries.forEach(function (entry) {
          if (entry.isIntersecting) {
            entry.target.classList.add('is-visible');
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.1 }
    );

    fadeTargets.forEach(function (el) {
      el.classList.add('fade-in');
      observer.observe(el);
    });
  } else {
    fadeTargets.forEach(function (el) { el.classList.add('is-visible'); });
  }

})();
