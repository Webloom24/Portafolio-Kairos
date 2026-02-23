/* =====================================================
   KAIROS – Navigation JS
   ===================================================== */

(function () {
  'use strict';

  /* ---- Sticky Header ---- */
  const header = document.querySelector('.site-header');
  if (header) {
    const onScroll = () => header.classList.toggle('scrolled', window.scrollY > 40);
    window.addEventListener('scroll', onScroll, { passive: true });
    onScroll();
  }

  /* ---- Active nav link (dynamic, matches current file) ---- */
  const currentFile = window.location.pathname.split('/').pop() || 'index.html';
  const pageMap = {
    '':               'inicio',
    'index.html':     'inicio',
    'nosotros.html':  'nosotros',
    'programas.html': 'programas',
    'contacto.html':  'contacto',
  };
  const currentPage = pageMap[currentFile];
  if (currentPage) {
    document.querySelectorAll('.nav-link[data-page], .drawer-link[data-page]').forEach(link => {
      link.classList.toggle('active', link.dataset.page === currentPage);
    });
  }

  /* ---- Mobile Drawer ---- */
  const toggle   = document.querySelector('.mobile-toggle');
  const overlay  = document.querySelector('.drawer-overlay'); // was incorrectly .mobile-overlay
  const drawer   = document.querySelector('.mobile-drawer');
  const closeBtn = document.querySelector('.drawer-close');

  if (!toggle || !drawer) return;

  const openDrawer = () => {
    drawer.classList.add('active');
    drawer.removeAttribute('aria-hidden');
    if (overlay) overlay.classList.add('active');
    if (header) header.classList.add('header--hidden');
    document.body.style.overflow = 'hidden';
    toggle.setAttribute('aria-expanded', 'true');
  };

  const closeDrawer = () => {
    drawer.classList.remove('active');
    drawer.setAttribute('aria-hidden', 'true');
    if (overlay) overlay.classList.remove('active');
    if (header) header.classList.remove('header--hidden');
    document.body.style.overflow = '';
    toggle.setAttribute('aria-expanded', 'false');
  };

  toggle.addEventListener('click', () => {
    drawer.classList.contains('active') ? closeDrawer() : openDrawer();
  });
  if (overlay)  overlay.addEventListener('click', closeDrawer);
  if (closeBtn) closeBtn.addEventListener('click', closeDrawer);

  document.addEventListener('keydown', e => {
    if (e.key === 'Escape' && drawer.classList.contains('active')) closeDrawer();
  });

})();
