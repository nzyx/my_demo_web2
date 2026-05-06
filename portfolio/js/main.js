/* ========================================
   Portfolio — 交互逻辑
   ======================================== */

(function () {
  'use strict';

  /* ---------- DOM 引用 ---------- */
  const $ = (sel) => document.querySelector(sel);
  const $$ = (sel) => document.querySelectorAll(sel);

  const navbar       = $('#navbar');
  const hamburger    = $('#hamburger');
  const mobileMenu   = $('#mobileMenu');
  const themeToggle  = $('#themeToggle');
  const filterBtns   = $$('.filter-btn');
  const workCards    = $$('.work-card');
  const lightbox     = $('#lightbox');
  const lightboxContent = $('#lightboxContent');
  const lightboxClose = $('#lightboxClose');
  const backToTop    = $('#backToTop');
  const navLinks     = $$('.nav-link');
  const mobileLinks  = $$('.mobile-link');

  /* ---------- 1. 导航栏滚动效果 ---------- */
  function handleNavbarScroll() {
    navbar.classList.toggle('scrolled', window.scrollY > 20);
  }
  window.addEventListener('scroll', handleNavbarScroll, { passive: true });

  /* ---------- 2. 移动端汉堡菜单 ---------- */
  hamburger.addEventListener('click', () => {
    hamburger.classList.toggle('open');
    mobileMenu.classList.toggle('open');
    document.body.style.overflow = mobileMenu.classList.contains('open') ? 'hidden' : '';
  });

  mobileLinks.forEach(link => {
    link.addEventListener('click', () => {
      hamburger.classList.remove('open');
      mobileMenu.classList.remove('open');
      document.body.style.overflow = '';
    });
  });

  /* ---------- 3. 导航高亮 ---------- */
  const sections = $$('section[id]');

  function highlightNav() {
    const scrollY = window.scrollY + 100;
    sections.forEach(sec => {
      const top = sec.offsetTop;
      const height = sec.offsetHeight;
      const id = sec.getAttribute('id');
      const link = $(`.nav-link[href="#${id}"]`);
      if (link) {
        link.classList.toggle('active', scrollY >= top && scrollY < top + height);
      }
    });
  }
  window.addEventListener('scroll', highlightNav, { passive: true });

  /* ---------- 4. 暗黑模式 ---------- */
  function getTheme() {
    return localStorage.getItem('portfolio-theme') ||
      (window.matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light');
  }

  function applyTheme(theme) {
    document.documentElement.setAttribute('data-theme', theme);
    localStorage.setItem('portfolio-theme', theme);
  }

  applyTheme(getTheme());

  themeToggle.addEventListener('click', () => {
    const current = document.documentElement.getAttribute('data-theme');
    applyTheme(current === 'dark' ? 'light' : 'dark');
  });

  /* ---------- 5. 滚动渐入动画 ---------- */
  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add('visible');
          observer.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.15, rootMargin: '0px 0px -40px 0px' }
  );

  $$('.fade-in').forEach(el => observer.observe(el));

  /* ---------- 6. 作品筛选 ---------- */
  filterBtns.forEach(btn => {
    btn.addEventListener('click', () => {
      // 更新按钮状态
      filterBtns.forEach(b => b.classList.remove('active'));
      btn.classList.add('active');

      const filter = btn.getAttribute('data-filter');

      workCards.forEach(card => {
        if (filter === 'all' || card.getAttribute('data-category') === filter) {
          card.classList.remove('hidden');
          // 重新触发动画
          card.classList.remove('visible');
          void card.offsetWidth; // 强制重排
          requestAnimationFrame(() => card.classList.add('visible'));
        } else {
          card.classList.add('hidden');
        }
      });
    });
  });

  /* ---------- 7. 图片预览灯箱 ---------- */
  $$('.work-thumb').forEach(thumb => {
    thumb.addEventListener('click', () => {
      const imgSrc = thumb.getAttribute('data-img');
      const img = new Image();
      img.src = imgSrc;
      img.alt = '作品预览';
      lightboxContent.innerHTML = '';
      lightboxContent.appendChild(img);
      lightbox.classList.add('open');
      document.body.style.overflow = 'hidden';
    });
  });

  function closeLightbox() {
    lightbox.classList.remove('open');
    document.body.style.overflow = '';
  }

  lightboxClose.addEventListener('click', closeLightbox);
  lightbox.addEventListener('click', (e) => {
    if (e.target === lightbox) closeLightbox();
  });
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') closeLightbox();
  });

  /* ---------- 8. 回到顶部 ---------- */
  function handleBackToTop() {
    backToTop.classList.toggle('visible', window.scrollY > 400);
  }
  window.addEventListener('scroll', handleBackToTop, { passive: true });

  backToTop.addEventListener('click', () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  });

  /* ---------- 9. 平滑滚动（兜底） ---------- */
  $$('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', (e) => {
      const target = document.querySelector(anchor.getAttribute('href'));
      if (target) {
        e.preventDefault();
        target.scrollIntoView({ behavior: 'smooth' });
      }
    });
  });

  /* ---------- 10. 初始化 ---------- */
  handleNavbarScroll();
  highlightNav();
  handleBackToTop();

})();
