/**
 * MIRconnections — site script
 * Handles: scrolled-nav state, mobile nav toggle, scroll reveal animations,
 * active nav link, and the contact form's client-side submission flow.
 */

(function (): void {
  'use strict';

  /* ---------- Nav: scrolled state ---------- */
  const nav = document.querySelector<HTMLElement>('.nav');

  const updateNavOnScroll = (): void => {
    if (!nav) return;
    if (window.scrollY > 24) {
      nav.classList.add('is-scrolled');
    } else {
      nav.classList.remove('is-scrolled');
    }
  };

  window.addEventListener('scroll', updateNavOnScroll, { passive: true });
  updateNavOnScroll();

  /* ---------- Nav: mobile toggle ---------- */
  const toggle = document.querySelector<HTMLButtonElement>('.nav__toggle');

  if (toggle && nav) {
    toggle.addEventListener('click', () => {
      const isOpen = nav.classList.toggle('is-open');
      toggle.setAttribute('aria-expanded', String(isOpen));
    });

    nav.querySelectorAll('.nav__links a').forEach((link) => {
      link.addEventListener('click', () => {
        nav.classList.remove('is-open');
        toggle.setAttribute('aria-expanded', 'false');
      });
    });
  }

  /* ---------- Scroll reveal ---------- */
  const revealEls = document.querySelectorAll<HTMLElement>('.reveal');

  if ('IntersectionObserver' in window && revealEls.length) {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('is-visible');
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.12, rootMargin: '0px 0px -40px 0px' }
    );

    revealEls.forEach((el) => observer.observe(el));
  } else {
    // Fallback: no IntersectionObserver support
    revealEls.forEach((el) => el.classList.add('is-visible'));
  }

  /* ---------- Contact form (client-side only, static site) ---------- */
  const form = document.querySelector<HTMLFormElement>('#contact-form');
  const status = document.querySelector<HTMLElement>('#form-status');

  if (form && status) {
    form.addEventListener('submit', (event: SubmitEvent) => {
      event.preventDefault();

      const nameField = form.querySelector<HTMLInputElement>('#name');
      const emailField = form.querySelector<HTMLInputElement>('#email');

      if (!nameField?.value.trim() || !emailField?.value.trim()) {
        status.textContent = 'Please share your name and email so we can respond.';
        return;
      }

      const submitBtn = form.querySelector<HTMLButtonElement>('button[type="submit"]');
      if (submitBtn) {
        submitBtn.disabled = true;
        submitBtn.textContent = 'Sending…';
      }

      // This is a static front-end only — no backend is wired up.
      // Replace this block with a real fetch() call to your form handler
      // (e.g. Formspree, a serverless function, or your own API) when ready.
      window.setTimeout(() => {
        status.textContent = `Thank you, ${nameField.value.trim().split(' ')[0]}. Your message has been received — we will be in touch shortly.`;
        form.reset();
        if (submitBtn) {
          submitBtn.disabled = false;
          submitBtn.textContent = 'Send Enquiry';
        }
      }, 700);
    });
  }

  /* ---------- Footer year ---------- */
  const yearEl = document.querySelector<HTMLElement>('#year');
  if (yearEl) {
    yearEl.textContent = String(new Date().getFullYear());
  }
})();
