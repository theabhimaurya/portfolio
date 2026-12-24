/* ═══════════════════════════════════════════════════════════════
   ABHISHEK MAURYA — PORTFOLIO JS ENGINE
   Theme • Reduced Motion • Particles • Filters • Command Palette
   ═══════════════════════════════════════════════════════════════ */

(function () {
  'use strict';

  const reducedMotionQuery = window.matchMedia('(prefers-reduced-motion: reduce)');
  const finePointerQuery = window.matchMedia('(hover: hover) and (pointer: fine)');
  let prefersReducedMotion = reducedMotionQuery.matches;
  let isLightTheme = document.documentElement.getAttribute('data-theme') === 'light';

  // ── TOAST FEEDBACK ──
  const toastEl = document.getElementById('toast');
  let toastTimer = null;
  function showToast(message) {
    if (!toastEl) return;
    toastEl.textContent = message;
    toastEl.classList.add('show');
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => toastEl.classList.remove('show'), 2400);
  }

  // ── LOADING SCREEN (Fast, non-blocking) ──
  const loader = document.getElementById('loader');
  function dismissLoader() {
    if (!loader || loader.classList.contains('hidden')) return;
    loader.classList.add('hidden');
  }
  if (prefersReducedMotion) {
    dismissLoader();
  } else {
    setTimeout(dismissLoader, 180);
  }

  // ── THEME MANAGER ──
  const ThemeManager = {
    init() {
      this.toggleBtn = document.getElementById('theme-toggle');
      this.metaTheme = document.getElementById('meta-theme-color');
      this.html = document.documentElement;

      const savedTheme = localStorage.getItem('theme');
      const initialTheme = savedTheme || (window.matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light');
      this.applyTheme(initialTheme, false);

      if (this.toggleBtn) {
        this.toggleBtn.addEventListener('click', (e) => {
          e.preventDefault();
          this.toggleTheme();
        });
      }

      window.matchMedia('(prefers-color-scheme: dark)').addEventListener('change', (e) => {
        if (!localStorage.getItem('theme')) {
          this.applyTheme(e.matches ? 'dark' : 'light', !prefersReducedMotion);
        }
      });
    },

    toggleTheme() {
      const currentTheme = this.html.getAttribute('data-theme') || 'dark';
      const newTheme = currentTheme === 'dark' ? 'light' : 'dark';
      localStorage.setItem('theme', newTheme);
      this.applyTheme(newTheme, !prefersReducedMotion);
    },

    applyTheme(theme, animate = false) {
      isLightTheme = theme === 'light';
      if (animate) {
        this.html.classList.add('theme-transition');
        if (this.toggleBtn) this.toggleBtn.classList.add('rotating');
      }

      this.html.setAttribute('data-theme', theme);
      this.html.style.colorScheme = theme;
      if (this.metaTheme) {
        this.metaTheme.setAttribute('content', isLightTheme ? '#F7FAF8' : '#050505');
      }

      if (this.toggleBtn) {
        const nextTheme = theme === 'dark' ? 'Light' : 'Dark';
        this.toggleBtn.setAttribute('aria-label', `Switch to ${nextTheme} Mode`);
        this.toggleBtn.setAttribute('title', `Switch to ${nextTheme} Mode`);
      }

      if (animate) {
        setTimeout(() => {
          this.html.classList.remove('theme-transition');
          if (this.toggleBtn) this.toggleBtn.classList.remove('rotating');
        }, 450);
      }
    }
  };
  ThemeManager.init();

  // ── CUSTOM CURSOR & SPOTLIGHT (Desktop fine pointer only, stops when idle) ──
  const curDot = document.getElementById('cursor-dot');
  const curRing = document.getElementById('cursor-ring');
  const spotlight = document.getElementById('mouse-spotlight');
  let mouseX = window.innerWidth / 2;
  let mouseY = window.innerHeight / 2;
  let ringX = mouseX;
  let ringY = mouseY;
  let cursorRafId = null;

  function animateCursor() {
    ringX += (mouseX - ringX) * 0.16;
    ringY += (mouseY - ringY) * 0.16;
    if (curRing) {
      curRing.style.left = ringX + 'px';
      curRing.style.top = ringY + 'px';
    }
    if (Math.abs(mouseX - ringX) > 0.25 || Math.abs(mouseY - ringY) > 0.25) {
      cursorRafId = requestAnimationFrame(animateCursor);
    } else {
      cursorRafId = null;
    }
  }

  if (finePointerQuery.matches && !prefersReducedMotion) {
    document.documentElement.classList.add('has-custom-cursor');
    document.addEventListener('mousemove', (e) => {
      mouseX = e.clientX;
      mouseY = e.clientY;
      if (curDot) {
        curDot.style.left = mouseX + 'px';
        curDot.style.top = mouseY + 'px';
      }
      if (spotlight) {
        spotlight.style.left = mouseX + 'px';
        spotlight.style.top = mouseY + 'px';
      }
      if (!cursorRafId) {
        cursorRafId = requestAnimationFrame(animateCursor);
      }
    }, { passive: true });
  }

  // ── PARTICLES CANVAS (Pauses when hidden or reduced-motion) ──
  const canvas = document.getElementById('particles-canvas');
  if (canvas && !prefersReducedMotion) {
    const ctx = canvas.getContext('2d');
    let W = 0;
    let H = 0;
    let particles = [];
    let particleRafId = null;

    function initParticles() {
      const dpr = Math.min(window.devicePixelRatio || 1, 1.5);
      W = window.innerWidth;
      H = window.innerHeight;
      canvas.width = Math.floor(W * dpr);
      canvas.height = Math.floor(H * dpr);
      canvas.style.width = W + 'px';
      canvas.style.height = H + 'px';
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

      const count = W < 768 ? 22 : W < 1200 ? 36 : 48;
      particles = Array.from({ length: count }, () => ({
        x: Math.random() * W,
        y: Math.random() * H,
        vx: (Math.random() - 0.5) * 0.35,
        vy: (Math.random() - 0.5) * 0.35,
        r: Math.random() * 1.8 + 0.6,
        opacity: Math.random() * 0.45 + 0.2,
      }));
    }

    function drawParticles() {
      if (document.hidden) {
        particleRafId = null;
        return;
      }

      ctx.clearRect(0, 0, W, H);
      const dotColor = isLightTheme ? '52, 168, 83' : '61, 220, 132';

      for (let i = 0; i < particles.length; i++) {
        const p = particles[i];
        p.x += p.vx;
        p.y += p.vy;
        if (p.x < 0) p.x = W;
        if (p.x > W) p.x = 0;
        if (p.y < 0) p.y = H;
        if (p.y > H) p.y = 0;

        if (finePointerQuery.matches) {
          const dx = mouseX - p.x;
          const dy = mouseY - p.y;
          const distSq = dx * dx + dy * dy;
          if (distSq < 19600) {
            p.x -= dx * 0.008;
            p.y -= dy * 0.008;
          }
        }

        ctx.beginPath();
        ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
        const alpha = isLightTheme ? p.opacity * 0.5 : p.opacity;
        ctx.fillStyle = `rgba(${dotColor}, ${alpha})`;
        ctx.fill();
      }

      for (let i = 0; i < particles.length; i++) {
        for (let j = i + 1; j < particles.length; j++) {
          const dx = particles[i].x - particles[j].x;
          const dy = particles[i].y - particles[j].y;
          const distSq = dx * dx + dy * dy;
          if (distSq < 13225) {
            const d = Math.sqrt(distSq);
            const lineAlpha = (isLightTheme ? 0.07 : 0.11) * (1 - d / 115);
            ctx.beginPath();
            ctx.moveTo(particles[i].x, particles[i].y);
            ctx.lineTo(particles[j].x, particles[j].y);
            ctx.strokeStyle = `rgba(${dotColor}, ${lineAlpha})`;
            ctx.lineWidth = 0.6;
            ctx.stroke();
          }
        }
      }

      particleRafId = requestAnimationFrame(drawParticles);
    }

    initParticles();
    drawParticles();

    let resizeTimer = null;
    window.addEventListener('resize', () => {
      clearTimeout(resizeTimer);
      resizeTimer = setTimeout(initParticles, 150);
    });

    document.addEventListener('visibilitychange', () => {
      if (!document.hidden && !particleRafId) {
        particleRafId = requestAnimationFrame(drawParticles);
      }
    });
  }

  // ── SCROLL PROGRESS, NAVBAR & ACTIVE SECTION (rAF throttled) ──
  const scrollProgress = document.getElementById('scroll-progress');
  const nav = document.querySelector('nav');
  const navLinks = document.querySelectorAll('.nav-links a');
  const bottomNavLinks = document.querySelectorAll('.mobile-bottom-nav a');
  const sections = document.querySelectorAll('section[id]');
  const backToTop = document.getElementById('back-to-top');
  let scrollTicking = false;

  function updateOnScroll() {
    scrollTicking = false;
    const scrollTop = window.scrollY;
    const docHeight = document.documentElement.scrollHeight - window.innerHeight;
    if (scrollProgress && docHeight > 0) {
      scrollProgress.style.width = Math.min(100, (scrollTop / docHeight) * 100) + '%';
    }
    if (nav) nav.classList.toggle('scrolled', scrollTop > 50);
    if (backToTop) backToTop.classList.toggle('visible', scrollTop > 600);

    let current = '';
    sections.forEach((section) => {
      if (scrollTop >= section.offsetTop - 220) current = section.id;
    });

    const targetHref = '#' + current;
    navLinks.forEach((link) => link.classList.toggle('active', link.getAttribute('href') === targetHref));
    bottomNavLinks.forEach((link) => link.classList.toggle('active', link.getAttribute('href') === targetHref));
  }

  window.addEventListener('scroll', () => {
    if (!scrollTicking) {
      scrollTicking = true;
      requestAnimationFrame(updateOnScroll);
    }
  }, { passive: true });
  updateOnScroll();

  if (backToTop) {
    backToTop.addEventListener('click', () => {
      window.scrollTo({ top: 0, behavior: prefersReducedMotion ? 'auto' : 'smooth' });
    });
  }

  // ── MOBILE HAMBURGER MENU ──
  const hamburger = document.getElementById('hamburger-btn');
  const mobileNav = document.getElementById('mobile-nav');
  function setMobileMenu(open) {
    if (!hamburger || !mobileNav) return;
    hamburger.classList.toggle('active', open);
    hamburger.setAttribute('aria-expanded', String(open));
    mobileNav.classList.toggle('open', open);
    mobileNav.setAttribute('aria-hidden', String(!open));
    document.body.style.overflow = open ? 'hidden' : '';
  }

  if (hamburger && mobileNav) {
    hamburger.addEventListener('click', () => {
      setMobileMenu(!mobileNav.classList.contains('open'));
    });
    mobileNav.querySelectorAll('a').forEach((link) => {
      link.addEventListener('click', () => setMobileMenu(false));
    });
  }

  // ── HERO TYPING ANIMATION ──
  const typedElement = document.getElementById('typed-text');
  if (typedElement && !prefersReducedMotion) {
    const phrases = [
      'Android Developer · Kotlin & Jetpack Compose',
      'Generative AI Integration',
      'Agora Video · Audio · Interactive Whiteboard',
      'Stripe Connect & Google Play Billing',
      'Static Websites · HTML, CSS & JS',
    ];
    let phraseIdx = 0;
    let charIdx = phrases[0].length;
    let isDeleting = true;

    function typeEffect() {
      const current = phrases[phraseIdx];
      let delay = 75;

      if (isDeleting) {
        charIdx = Math.max(0, charIdx - 1);
        typedElement.textContent = current.substring(0, charIdx);
        delay = 32;
        if (charIdx === 0) {
          isDeleting = false;
          phraseIdx = (phraseIdx + 1) % phrases.length;
          delay = 350;
        }
      } else {
        charIdx = Math.min(current.length, charIdx + 1);
        typedElement.textContent = current.substring(0, charIdx);
        delay = 65;
        if (charIdx === current.length) {
          isDeleting = true;
          delay = 2200;
        }
      }

      setTimeout(typeEffect, delay);
    }
    setTimeout(typeEffect, 2000);
  }

  // ── SCROLL REVEAL & STAGGERED ENTRANCE ──
  const revealEls = document.querySelectorAll('.reveal, .reveal-left, .reveal-right, .reveal-scale, .exp-card, .service-card, .project-card');
  if (prefersReducedMotion || !('IntersectionObserver' in window)) {
    revealEls.forEach((el) => el.classList.add('visible', 'vis', 'show'));
  } else {
    const revealObserver = new IntersectionObserver((entries) => {
      entries.forEach((entry, idx) => {
        if (entry.isIntersecting) {
          const delay = Math.min(idx, 5) * 65;
          setTimeout(() => {
            entry.target.classList.add('visible', 'vis', 'show');
          }, delay);
          revealObserver.unobserve(entry.target);
        }
      });
    }, { threshold: 0.06, rootMargin: '0px 0px -30px 0px' });

    revealEls.forEach((el) => revealObserver.observe(el));
  }

  // ── EXPERIENCE TIMELINE SPINE ──
  const spineEl = document.getElementById('exp-spine-line');
  if (spineEl) {
    if (prefersReducedMotion || !('IntersectionObserver' in window)) {
      spineEl.classList.add('grow');
    } else {
      const spineObs = new IntersectionObserver((entries) => {
        if (entries[0].isIntersecting) {
          spineEl.classList.add('grow');
          spineObs.disconnect();
        }
      }, { threshold: 0.1 });
      spineObs.observe(spineEl);
    }
  }

  // ── MAGNETIC BUTTONS & SUBTLE CARD TILT (Desktop fine pointer only) ──
  if (finePointerQuery.matches && !prefersReducedMotion) {
    document.querySelectorAll('.magnetic-btn').forEach((btn) => {
      btn.addEventListener('mousemove', (e) => {
        const rect = btn.getBoundingClientRect();
        const x = (e.clientX - rect.left - rect.width / 2) * 0.14;
        const y = (e.clientY - rect.top - rect.height / 2) * 0.14;
        btn.style.setProperty('--mag-x', x.toFixed(1) + 'px');
        btn.style.setProperty('--mag-y', y.toFixed(1) + 'px');
      });
      btn.addEventListener('mouseleave', () => {
        btn.style.setProperty('--mag-x', '0px');
        btn.style.setProperty('--mag-y', '0px');
      });
    });

    document.querySelectorAll('.exp-card, .project-card, .service-card, .bento-card').forEach((card) => {
      card.addEventListener('mousemove', (e) => {
        const rect = card.getBoundingClientRect();
        card.style.setProperty('--mx', ((e.clientX - rect.left) / rect.width * 100) + '%');
        card.style.setProperty('--my', ((e.clientY - rect.top) / rect.height * 100) + '%');
      });
    });

    document.querySelectorAll('.project-card').forEach((card) => {
      card.addEventListener('mousemove', (e) => {
        const rect = card.getBoundingClientRect();
        const x = (e.clientX - rect.left) / rect.width - 0.5;
        const y = (e.clientY - rect.top) / rect.height - 0.5;
        card.style.transform = `translateY(-6px) perspective(1000px) rotateY(${(x * 4).toFixed(2)}deg) rotateX(${(-y * 3).toFixed(2)}deg)`;
      });
      card.addEventListener('mouseleave', () => {
        card.style.transform = '';
      });
    });
  }

  // ── SKILL CATEGORY FILTER ──
  const skillTabs = document.getElementById('skill-tabs');
  let skillTimers = [];
  if (skillTabs) {
    skillTabs.addEventListener('click', (e) => {
      const btn = e.target.closest('.skill-cat-btn');
      if (!btn) return;

      skillTabs.querySelectorAll('.skill-cat-btn').forEach((b) => {
        const active = b === btn;
        b.classList.toggle('active', active);
        b.setAttribute('aria-selected', String(active));
      });

      skillTimers.forEach((t) => clearTimeout(t));
      skillTimers = [];

      const category = btn.dataset.cat;
      let visibleIndex = 0;
      document.querySelectorAll('.skill-pill').forEach((pill) => {
        const show = category === 'all' || pill.dataset.cat === category;
        pill.style.display = show ? '' : 'none';
        if (show) {
          if (prefersReducedMotion) {
            pill.classList.add('show');
          } else {
            pill.classList.remove('show');
            const delay = Math.min(visibleIndex++, 16) * 20;
            skillTimers.push(setTimeout(() => pill.classList.add('show'), delay));
          }
        }
      });
    });
  }

  // ── PROJECT FILTER (Exact token match, staggered reveal) ──
  const projFilter = document.getElementById('project-filters');
  let projTimers = [];
  if (projFilter) {
    projFilter.addEventListener('click', (e) => {
      const btn = e.target.closest('.filter-btn');
      if (!btn) return;

      projFilter.querySelectorAll('.filter-btn').forEach((b) => {
        const active = b === btn;
        b.classList.toggle('active', active);
        b.setAttribute('aria-selected', String(active));
      });

      projTimers.forEach((t) => clearTimeout(t));
      projTimers = [];

      const filter = btn.dataset.filter;
      let visibleIndex = 0;
      document.querySelectorAll('.project-card').forEach((card) => {
        const tags = (card.dataset.tags || '').trim().split(/\s+/);
        const show = filter === 'all' || tags.includes(filter);

        if (!show) {
          card.style.display = 'none';
          card.classList.remove('show');
          return;
        }

        card.style.display = '';
        card.classList.add('visible', 'show');
        if (!prefersReducedMotion) {
          card.style.opacity = '0';
          card.style.transform = 'translateY(16px)';
          const delay = Math.min(visibleIndex++, 6) * 45;
          projTimers.push(setTimeout(() => {
            card.style.opacity = '';
            card.style.transform = '';
          }, 20 + delay));
        } else {
          card.style.opacity = '';
          card.style.transform = '';
        }
      });
    });
  }

  // ── RESUME MODAL (Fallback until web-safe PDF is added to assets/) ──
  // TODO: Once assets/Abhishek_Maurya_Android_Resume_AI.pdf is supplied and approved,
  // open/download assets/Abhishek_Maurya_Android_Resume_AI.pdf directly instead of this modal.
  const resumeModal = document.getElementById('resume-modal');
  const resumeCloseBtn = document.getElementById('resume-modal-close');
  let lastFocusedEl = null;

  function openResumeModal() {
    if (!resumeModal) return;
    lastFocusedEl = document.activeElement;
    closeCmd(false);
    resumeModal.classList.add('open');
    resumeModal.setAttribute('aria-hidden', 'false');
    if (resumeCloseBtn) resumeCloseBtn.focus();
  }

  function closeResumeModal() {
    if (!resumeModal || !resumeModal.classList.contains('open')) return;
    resumeModal.classList.remove('open');
    resumeModal.setAttribute('aria-hidden', 'true');
    if (lastFocusedEl && typeof lastFocusedEl.focus === 'function') {
      lastFocusedEl.focus();
    }
  }

  document.querySelectorAll('[data-open-resume]').forEach((trigger) => {
    trigger.addEventListener('click', (e) => {
      e.preventDefault();
      openResumeModal();
    });
  });

  if (resumeCloseBtn) resumeCloseBtn.addEventListener('click', closeResumeModal);
  if (resumeModal) {
    resumeModal.addEventListener('click', (e) => {
      if (e.target === resumeModal) closeResumeModal();
    });
  }

  // ── COMMAND PALETTE (Ctrl+K / Cmd+K) ──
  const cmdOverlay = document.getElementById('cmd-overlay');
  const cmdInput = document.getElementById('cmd-input');
  const cmdResults = document.getElementById('cmd-results');
  const cmdTrigger = document.getElementById('cmd-trigger-btn');
  const cmdCloseBtn = document.getElementById('cmd-close-btn');
  let filteredCmds = [];
  let selectedCmdIdx = 0;

  const cmdItems = [
    { icon: '🏠', text: 'Go to Hero', hint: 'Section', action: () => scrollToSection('#hero') },
    { icon: '👤', text: 'About Me', hint: 'Section', action: () => scrollToSection('#about') },
    { icon: '💼', text: 'Professional Experience', hint: 'Section', action: () => scrollToSection('#experience') },
    { icon: '⚡', text: 'Skills & Technologies', hint: 'Section', action: () => scrollToSection('#skills') },
    { icon: '🧩', text: 'Core Capabilities', hint: 'Section', action: () => scrollToSection('#expertise') },
    { icon: '🚀', text: 'Selected Projects', hint: 'Section', action: () => scrollToSection('#projects') },
    { icon: '🛠️', text: 'Available for Freelance Projects', hint: 'Services', action: () => scrollToSection('#freelance') },
    { icon: '🐙', text: 'GitHub & Public Code', hint: 'Section', action: () => scrollToSection('#github') },
    { icon: '📝', text: 'Upcoming Technical Notes', hint: 'Section', action: () => scrollToSection('#blog') },
    { icon: '📧', text: 'Contact Abhishek', hint: 'Section', action: () => scrollToSection('#contact') },
    { icon: '📄', text: 'Resume Status / Request', hint: 'Modal', action: () => openResumeModal() },
    { icon: '🌓', text: 'Toggle Dark / Light Theme', hint: 'Action', action: () => { ThemeManager.toggleTheme(); closeCmd(); } },
    { icon: '🔗', text: 'GitHub Profile', hint: 'External', action: () => { window.open('https://github.com/theabhimaurya', '_blank', 'noopener,noreferrer'); closeCmd(); } },
    { icon: '💬', text: 'LinkedIn Profile', hint: 'External', action: () => { window.open('https://www.linkedin.com/in/theabhimaurya/', '_blank', 'noopener,noreferrer'); closeCmd(); } },
    { icon: '📱', text: 'WhatsApp Chat', hint: 'External', action: () => { window.open('https://wa.me/918218236887', '_blank', 'noopener,noreferrer'); closeCmd(); } },
  ];

  function scrollToSection(selector) {
    const el = document.querySelector(selector);
    if (el) el.scrollIntoView({ behavior: prefersReducedMotion ? 'auto' : 'smooth' });
    closeCmd(false);
  }

  function openCmd() {
    if (!cmdOverlay) return;
    lastFocusedEl = document.activeElement;
    closeResumeModal();
    cmdOverlay.classList.add('open');
    cmdOverlay.setAttribute('aria-hidden', 'false');
    if (cmdInput) {
      cmdInput.value = '';
      cmdInput.focus();
    }
    renderCmdResults('');
  }

  function closeCmd(restoreFocus = true) {
    if (!cmdOverlay || !cmdOverlay.classList.contains('open')) return;
    cmdOverlay.classList.remove('open');
    cmdOverlay.setAttribute('aria-hidden', 'true');
    if (restoreFocus && lastFocusedEl && typeof lastFocusedEl.focus === 'function') {
      lastFocusedEl.focus();
    }
  }

  function updateSelectedCmd() {
    if (!cmdResults) return;
    cmdResults.querySelectorAll('.cmd-item').forEach((item, idx) => {
      const isSel = idx === selectedCmdIdx;
      item.classList.toggle('selected', isSel);
      item.setAttribute('aria-selected', String(isSel));
      if (isSel) item.scrollIntoView({ block: 'nearest' });
    });
  }

  function renderCmdResults(query) {
    if (!cmdResults) return;
    filteredCmds = cmdItems.filter((item) =>
      item.text.toLowerCase().includes(query.toLowerCase()) ||
      item.hint.toLowerCase().includes(query.toLowerCase())
    );
    selectedCmdIdx = 0;

    if (!filteredCmds.length) {
      cmdResults.innerHTML = '<div class="cmd-item"><div class="cmd-item-text">No matching commands found.</div></div>';
      return;
    }

    cmdResults.innerHTML = filteredCmds.map((item, i) => `
      <div class="cmd-item ${i === 0 ? 'selected' : ''}" role="option" aria-selected="${i === 0}" data-idx="${i}">
        <div class="cmd-item-icon" aria-hidden="true">${item.icon}</div>
        <div class="cmd-item-text">${item.text}</div>
        <div class="cmd-item-hint">${item.hint}</div>
      </div>
    `).join('');

    cmdResults.querySelectorAll('.cmd-item').forEach((el, idx) => {
      el.addEventListener('click', () => {
        if (filteredCmds[idx]) filteredCmds[idx].action();
      });
    });
  }

  if (cmdTrigger) cmdTrigger.addEventListener('click', openCmd);
  if (cmdCloseBtn) cmdCloseBtn.addEventListener('click', () => closeCmd());
  if (cmdOverlay) {
    cmdOverlay.addEventListener('click', (e) => {
      if (e.target === cmdOverlay) closeCmd();
    });
  }
  if (cmdInput) {
    cmdInput.addEventListener('input', (e) => renderCmdResults(e.target.value));
    cmdInput.addEventListener('keydown', (e) => {
      if (!filteredCmds.length) return;
      if (e.key === 'ArrowDown') {
        e.preventDefault();
        selectedCmdIdx = (selectedCmdIdx + 1) % filteredCmds.length;
        updateSelectedCmd();
      } else if (e.key === 'ArrowUp') {
        e.preventDefault();
        selectedCmdIdx = (selectedCmdIdx - 1 + filteredCmds.length) % filteredCmds.length;
        updateSelectedCmd();
      } else if (e.key === 'Enter') {
        e.preventDefault();
        if (filteredCmds[selectedCmdIdx]) filteredCmds[selectedCmdIdx].action();
      }
    });
  }

  document.addEventListener('keydown', (e) => {
    if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === 'k') {
      e.preventDefault();
      if (cmdOverlay && cmdOverlay.classList.contains('open')) {
        closeCmd();
      } else {
        openCmd();
      }
    } else if (e.key === 'Escape') {
      closeCmd();
      closeResumeModal();
      setMobileMenu(false);
    }
  });

  // ── COPY TO CLIPBOARD BUTTONS ──
  document.querySelectorAll('.copy-btn').forEach((btn) => {
    btn.addEventListener('click', async () => {
      const value = btn.dataset.copy || '';
      if (!value) return;
      try {
        await navigator.clipboard.writeText(value);
        showToast(`Copied: ${value}`);
      } catch (err) {
        const temp = document.createElement('textarea');
        temp.value = value;
        temp.style.position = 'fixed';
        temp.style.opacity = '0';
        document.body.appendChild(temp);
        temp.select();
        document.execCommand('copy');
        temp.remove();
        showToast(`Copied: ${value}`);
      }
    });
  });

  // ── ILLUSTRATIVE TERMINAL BUILD PREVIEW ──
  const terminalBody = document.getElementById('terminal-body');
  if (terminalBody) {
    const lines = [
      { type: 'prompt', text: '$ ./gradlew assembleRelease' },
      { type: 'output', text: '> Task :app:compileReleaseKotlin' },
      { type: 'output', text: '> Task :app:minifyReleaseWithR8' },
      { type: 'output', text: '> Task :app:packageRelease' },
      { type: 'success', text: 'BUILD READY (Illustrative Sample)' },
    ];

    const renderAllTerminalLines = () => {
      if (terminalBody.children.length) return;
      lines.forEach((line, i) => {
        const delay = prefersReducedMotion ? 0 : i * 90;
        setTimeout(() => {
          const div = document.createElement('div');
          div.className = `terminal-${line.type}`;
          div.textContent = line.text;
          terminalBody.appendChild(div);
        }, delay);
      });
    };

    renderAllTerminalLines();
  }

})();
