/* =====================================================
   KAIROS – Main JS (Animations, Forms, FAQ)
   ===================================================== */

(function () {
  'use strict';

  /* ====================================================
     SCROLL FADE-UP ANIMATIONS (Intersection Observer)
     ==================================================== */
  const fadeEls = document.querySelectorAll('.fade-up');
  if (fadeEls.length) {
    const observer = new IntersectionObserver(
      entries => entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add('visible');
          observer.unobserve(entry.target);
        }
      }),
      { threshold: 0.12, rootMargin: '0px 0px -40px 0px' }
    );
    fadeEls.forEach(el => observer.observe(el));
  }

  /* ====================================================
     CONTACT FORM VALIDATION
     ==================================================== */
  const contactForm = document.getElementById('contactForm');
  if (contactForm) {
    contactForm.addEventListener('submit', e => {
      e.preventDefault();
      let valid = true;

      const fields = contactForm.querySelectorAll('[required]');
      fields.forEach(field => {
        const err = field.nextElementSibling;
        const isEmpty = !field.value.trim();
        const isEmail = field.type === 'email' && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(field.value);
        const hasError = isEmpty || isEmail;

        field.classList.toggle('error', hasError);
        if (err && err.classList.contains('form-error')) {
          err.classList.toggle('visible', hasError);
          if (isEmpty) err.textContent = 'Este campo es requerido.';
          else if (isEmail) err.textContent = 'Por favor ingresa un email válido.';
        }
        if (hasError) valid = false;
      });

      if (valid) {
        showToast('¡Listo! Te avisaremos cuando abramos inscripciones.', 'success');
        contactForm.reset();
      }
    });

    // Real-time validation clear
    contactForm.querySelectorAll('[required]').forEach(field => {
      field.addEventListener('input', () => {
        field.classList.remove('error');
        const err = field.nextElementSibling;
        if (err && err.classList.contains('form-error')) err.classList.remove('visible');
      });
    });
  }

  /* ====================================================
     WAITLIST FORM (CTA Banner)
     ==================================================== */
  const ctaForm = document.getElementById('ctaForm');
  if (ctaForm) {
    ctaForm.addEventListener('submit', e => {
      e.preventDefault();
      const email = ctaForm.querySelector('input[type="email"]');
      if (!email || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.value)) {
        showToast('Por favor ingresa un email válido.', 'error');
        return;
      }
      showToast('¡Genial! Serás de los primeros en conocer la fecha de lanzamiento.', 'success');
      ctaForm.reset();
    });
  }

  /* ====================================================
     FAQ ACCORDION
     ==================================================== */
  document.querySelectorAll('.faq-question').forEach(btn => {
    btn.addEventListener('click', () => {
      const item = btn.closest('.faq-item');
      const isOpen = item.classList.contains('open');
      // Close all
      document.querySelectorAll('.faq-item.open').forEach(el => el.classList.remove('open'));
      if (!isOpen) item.classList.add('open');
    });
  });

  /* ====================================================
     TOAST NOTIFICATION
     ==================================================== */
  function showToast(message, type = 'success') {
    let toast = document.querySelector('.toast');
    if (!toast) {
      toast = document.createElement('div');
      toast.className = 'toast';
      document.body.appendChild(toast);
    }
    toast.className = `toast toast--${type}`;
    toast.textContent = message;
    requestAnimationFrame(() => {
      requestAnimationFrame(() => toast.classList.add('show'));
    });
    setTimeout(() => toast.classList.remove('show'), 4500);
  }

  // Expose globally for inline usage
  window.showToast = showToast;

  /* ====================================================
     SMOOTH SCROLL for anchor links
     ==================================================== */
  document.querySelectorAll('a[href^="#"]').forEach(link => {
    link.addEventListener('click', e => {
      const target = document.querySelector(link.getAttribute('href'));
      if (target) {
        e.preventDefault();
        target.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }
    });
  });

})();
