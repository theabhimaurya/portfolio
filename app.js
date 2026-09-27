/* ═══════════════════════════════════════════════════════════════
   ABHISHEK MAURYA — PREMIUM PORTFOLIO JS ENGINE
   Particles • Typing • Counters • Reveals • Command Palette
   ═══════════════════════════════════════════════════════════════ */

(function () {
  'use strict';

  // ── LOADING SCREEN ──
  window.addEventListener('load', () => {
    setTimeout(() => {
      const loader = document.getElementById('loader');
      if (loader) loader.classList.add('hidden');
    }, 2000);
  });

  // ── CUSTOM CURSOR ──
  const curDot = document.getElementById('cursor-dot');
  const curRing = document.getElementById('cursor-ring');
  const spotlight = document.getElementById('mouse-spotlight');
  let mouseX = 0, mouseY = 0, ringX = 0, ringY = 0;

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
  });

  function animateCursor() {
    ringX += (mouseX - ringX) * 0.1;
    ringY += (mouseY - ringY) * 0.1;
    if (curRing) {
      curRing.style.left = ringX + 'px';
      curRing.style.top = ringY + 'px';
    }
    requestAnimationFrame(animateCursor);
  }
  animateCursor();

  // ── SCROLL PROGRESS BAR ──
  const scrollProgress = document.getElementById('scroll-progress');
  window.addEventListener('scroll', () => {
    const scrollTop = window.scrollY;
    const docHeight = document.documentElement.scrollHeight - window.innerHeight;
    const progress = (scrollTop / docHeight) * 100;
    if (scrollProgress) scrollProgress.style.width = progress + '%';
  }, { passive: true });

  // ── PARTICLES CANVAS ──
  const canvas = document.getElementById('particles-canvas');
  if (canvas) {
    const ctx = canvas.getContext('2d');
    let W = canvas.width = window.innerWidth;
    let H = canvas.height = window.innerHeight;

    window.addEventListener('resize', () => {
      W = canvas.width = window.innerWidth;
      H = canvas.height = window.innerHeight;
    });

    // Create Android-themed particles
    const particles = [];
    const PARTICLE_COUNT = 70;
    for (let i = 0; i < PARTICLE_COUNT; i++) {
      particles.push({
        x: Math.random() * W,
        y: Math.random() * H,
        vx: (Math.random() - 0.5) * 0.4,
        vy: (Math.random() - 0.5) * 0.4,
        r: Math.random() * 2 + 0.5,
        opacity: Math.random() * 0.5 + 0.2,
      });
    }

    function drawParticles() {
      ctx.clearRect(0, 0, W, H);

      particles.forEach(p => {
        p.x += p.vx;
        p.y += p.vy;
        if (p.x < 0) p.x = W;
        if (p.x > W) p.x = 0;
        if (p.y < 0) p.y = H;
        if (p.y > H) p.y = 0;

        // Mouse interaction
        const dx = mouseX - p.x;
        const dy = mouseY - p.y;
        const dist = Math.sqrt(dx * dx + dy * dy);
        if (dist < 150) {
          p.x -= dx * 0.01;
          p.y -= dy * 0.01;
        }

        const isLight = document.documentElement.getAttribute('data-theme') === 'light';
        ctx.beginPath();
        ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
        ctx.fillStyle = isLight ? `rgba(52, 168, 83, ${p.opacity * 0.55})` : `rgba(61, 220, 132, ${p.opacity})`;
        ctx.fill();
      });

      // Connect nearby particles
      for (let i = 0; i < particles.length; i++) {
        for (let j = i + 1; j < particles.length; j++) {
          const d = Math.hypot(particles[i].x - particles[j].x, particles[i].y - particles[j].y);
          if (d < 120) {
            const isLight = document.documentElement.getAttribute('data-theme') === 'light';
            ctx.beginPath();
            ctx.moveTo(particles[i].x, particles[i].y);
            ctx.lineTo(particles[j].x, particles[j].y);
            ctx.strokeStyle = isLight ? `rgba(52, 168, 83, ${0.08 * (1 - d / 120)})` : `rgba(61, 220, 132, ${0.12 * (1 - d / 120)})`;
            ctx.lineWidth = 0.5;
            ctx.stroke();
          }
        }
      }

      requestAnimationFrame(drawParticles);
    }
    drawParticles();
  }

  // ── NAVBAR ──
  const nav = document.querySelector('nav');
  const navLinks = document.querySelectorAll('.nav-links a');
  const sections = document.querySelectorAll('section[id]');

  window.addEventListener('scroll', () => {
    // Nav background on scroll
    if (nav) nav.classList.toggle('scrolled', window.scrollY > 50);

    // Active section
    let current = '';
    sections.forEach(section => {
      if (window.scrollY >= section.offsetTop - 200) current = section.id;
    });
    navLinks.forEach(link => {
      link.classList.toggle('active', link.getAttribute('href') === '#' + current);
    });

    // Mobile bottom nav
    document.querySelectorAll('.mobile-bottom-nav a').forEach(link => {
      link.classList.toggle('active', link.getAttribute('href') === '#' + current);
    });

    // Back to top button
    const btt = document.getElementById('back-to-top');
    if (btt) btt.classList.toggle('visible', window.scrollY > 600);
  }, { passive: true });

  // Hamburger menu
  const hamburger = document.querySelector('.hamburger');
  const mobileNav = document.querySelector('.mobile-nav');
  if (hamburger && mobileNav) {
    hamburger.addEventListener('click', () => {
      hamburger.classList.toggle('active');
      mobileNav.classList.toggle('open');
    });
    mobileNav.querySelectorAll('a').forEach(link => {
      link.addEventListener('click', () => {
        hamburger.classList.remove('active');
        mobileNav.classList.remove('open');
      });
    });
  }

  // Back to top
  const backToTop = document.getElementById('back-to-top');
  if (backToTop) {
    backToTop.addEventListener('click', () => {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    });
  }

  // ── TYPING ANIMATION ──
  const typedElement = document.getElementById('typed-text');
  if (typedElement) {
    const phrases = [
      'Android Architect',
      'Senior Android Engineer',
      'Jetpack Compose Expert',
      'Kotlin Specialist',
      'Clean Architecture Enthusiast',
      'Open Source Contributor',
    ];
    let phraseIdx = 0;
    let charIdx = 0;
    let isDeleting = false;
    let typeSpeed = 80;

    function typeEffect() {
      const current = phrases[phraseIdx];

      if (isDeleting) {
        typedElement.textContent = current.substring(0, charIdx - 1);
        charIdx--;
        typeSpeed = 40;
      } else {
        typedElement.textContent = current.substring(0, charIdx + 1);
        charIdx++;
        typeSpeed = 80;
      }

      if (!isDeleting && charIdx === current.length) {
        isDeleting = true;
        typeSpeed = 2000; // pause at end
      } else if (isDeleting && charIdx === 0) {
        isDeleting = false;
        phraseIdx = (phraseIdx + 1) % phrases.length;
        typeSpeed = 300;
      }

      setTimeout(typeEffect, typeSpeed);
    }
    setTimeout(typeEffect, 1500);
  }

  // ── SCROLL REVEAL (Intersection Observer) ──
  const revealObserver = new IntersectionObserver((entries) => {
    entries.forEach((entry, idx) => {
      if (entry.isIntersecting) {
        setTimeout(() => {
          entry.target.classList.add('visible', 'vis');
        }, idx * 50);
        revealObserver.unobserve(entry.target);
      }
    });
  }, { threshold: 0.08, rootMargin: '0px 0px -40px 0px' });

  document.querySelectorAll('.reveal, .reveal-left, .reveal-right, .reveal-scale, .exp-card, .service-card, .project-card').forEach(el => {
    revealObserver.observe(el);
  });

  // ── EXPERIENCE TIMELINE SPINE ──
  const spineEl = document.getElementById('exp-spine-line');
  if (spineEl) {
    const spineObs = new IntersectionObserver(entries => {
      if (entries[0].isIntersecting) {
        spineEl.classList.add('grow');
        spineObs.disconnect();
      }
    }, { threshold: 0.1 });
    spineObs.observe(spineEl);
  }

  // ── GLASS CARD MOUSE GLOW ──
  document.querySelectorAll('.glass-card, .exp-card, .project-card, .service-card, .bento-card').forEach(card => {
    card.addEventListener('mousemove', (e) => {
      const rect = card.getBoundingClientRect();
      card.style.setProperty('--mx', ((e.clientX - rect.left) / rect.width * 100) + '%');
      card.style.setProperty('--my', ((e.clientY - rect.top) / rect.height * 100) + '%');
    });
  });

  // ── SKILL CATEGORY FILTER ──
  const skillTabs = document.getElementById('skill-tabs');
  if (skillTabs) {
    skillTabs.addEventListener('click', (e) => {
      const btn = e.target.closest('.skill-cat-btn');
      if (!btn) return;

      document.querySelectorAll('.skill-cat-btn').forEach(b => b.classList.remove('active'));
      btn.classList.add('active');

      const category = btn.dataset.cat;
      document.querySelectorAll('.skill-pill').forEach((pill, i) => {
        const show = category === 'all' || pill.dataset.cat === category;
        pill.classList.remove('show');
        pill.style.display = show ? '' : 'none';
        if (show) {
          setTimeout(() => pill.classList.add('show'), i * 20);
        }
      });
    });
  }

  // ── PROJECT FILTER ──
  const projFilter = document.getElementById('project-filters');
  if (projFilter) {
    projFilter.addEventListener('click', (e) => {
      const btn = e.target.closest('.filter-btn');
      if (!btn) return;

      document.querySelectorAll('.filter-btn').forEach(b => b.classList.remove('active'));
      btn.classList.add('active');

      const filter = btn.dataset.filter;
      document.querySelectorAll('.project-card').forEach((card, i) => {
        const tags = card.dataset.tags || '';
        const show = filter === 'all' || tags.includes(filter);
        card.style.opacity = '0';
        card.style.transform = 'translateY(20px)';
        setTimeout(() => {
          card.style.display = show ? '' : 'none';
          if (show) {
            setTimeout(() => {
              card.style.opacity = '1';
              card.style.transform = 'translateY(0)';
            }, 30);
          }
        }, i * 40);
      });
    });
  }

  // ── PROFICIENCY BARS ──
  const barsSection = document.querySelector('.skills-proficiency');
  if (barsSection) {
    const barObs = new IntersectionObserver(entries => {
      if (entries[0].isIntersecting) {
        document.querySelectorAll('.prof-bar-fill').forEach(bar => {
          bar.style.width = bar.dataset.w + '%';
          setTimeout(() => bar.classList.add('animated'), 1600);
        });
        barObs.disconnect();
      }
    }, { threshold: 0.2 });
    barObs.observe(barsSection);
  }

  // ── ANIMATED COUNTERS ──
  function animateCounter(element, target, suffix = '') {
    const duration = 2000;
    const start = 0;
    const increment = target / (duration / 16);
    let current = start;

    function update() {
      current += increment;
      if (current >= target) {
        element.textContent = target + suffix;
        return;
      }
      element.textContent = Math.floor(current) + suffix;
      requestAnimationFrame(update);
    }
    update();
  }

  const counterObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        const el = entry.target;
        const target = parseFloat(el.dataset.count);
        const suffix = el.dataset.suffix || '';
        animateCounter(el, target, suffix);
        counterObserver.unobserve(el);
      }
    });
  }, { threshold: 0.5 });

  document.querySelectorAll('[data-count]').forEach(el => {
    counterObserver.observe(el);
  });

  // ── 3D TILT ON PROJECT CARDS ──
  document.querySelectorAll('.project-card').forEach(card => {
    card.addEventListener('mousemove', (e) => {
      const rect = card.getBoundingClientRect();
      const x = (e.clientX - rect.left) / rect.width - 0.5;
      const y = (e.clientY - rect.top) / rect.height - 0.5;
      card.style.transform = `translateY(-6px) perspective(1000px) rotateY(${x * 6}deg) rotateX(${-y * 4}deg) scale(1.02)`;
    });
    card.addEventListener('mouseleave', () => {
      card.style.transform = '';
    });
  });

  // ── BENTO CARD TILT ──
  document.querySelectorAll('.bento-card').forEach(card => {
    card.addEventListener('mousemove', (e) => {
      const rect = card.getBoundingClientRect();
      const x = (e.clientX - rect.left) / rect.width - 0.5;
      const y = (e.clientY - rect.top) / rect.height - 0.5;
      card.style.transform = `translateY(-4px) perspective(800px) rotateY(${x * 4}deg) rotateX(${-y * 3}deg)`;
    });
    card.addEventListener('mouseleave', () => {
      card.style.transform = '';
    });
  });

  // ── COMMAND PALETTE (Ctrl+K) ──
  const cmdOverlay = document.getElementById('cmd-overlay');
  const cmdInput = document.getElementById('cmd-input');
  const cmdResults = document.getElementById('cmd-results');

  const cmdItems = [
    { icon: '🏠', text: 'Go to Hero', action: () => scrollToSection('#hero') },
    { icon: '👤', text: 'About Me', action: () => scrollToSection('#about') },
    { icon: '💼', text: 'Experience', action: () => scrollToSection('#experience') },
    { icon: '⚡', text: 'Tech Stack', action: () => scrollToSection('#skills') },
    { icon: '🧩', text: 'Expertise', action: () => scrollToSection('#expertise') },
    { icon: '🚀', text: 'Projects', action: () => scrollToSection('#projects') },
    { icon: '🔧', text: 'Services', action: () => scrollToSection('#services') },
    { icon: '🏆', text: 'Achievements', action: () => scrollToSection('#achievements') },
    { icon: '📧', text: 'Contact', action: () => scrollToSection('#contact') },
    { icon: '📄', text: 'Download Resume', action: () => window.open('#', '_blank') },
    { icon: '🔗', text: 'GitHub Profile', action: () => window.open('https://github.com/theabhimaurya', '_blank') },
    { icon: '💬', text: 'LinkedIn', action: () => window.open('https://www.linkedin.com/in/theabhimaurya/', '_blank') },
    { icon: '📱', text: 'WhatsApp', action: () => window.open('https://wa.me/918218236887', '_blank') },
  ];

  function scrollToSection(selector) {
    const el = document.querySelector(selector);
    if (el) el.scrollIntoView({ behavior: 'smooth' });
    closeCmd();
  }

  function openCmd() {
    if (cmdOverlay) {
      cmdOverlay.classList.add('open');
      if (cmdInput) {
        cmdInput.value = '';
        cmdInput.focus();
      }
      renderCmdResults('');
    }
  }

  function closeCmd() {
    if (cmdOverlay) cmdOverlay.classList.remove('open');
  }

  function renderCmdResults(query) {
    if (!cmdResults) return;
    const filtered = cmdItems.filter(item =>
      item.text.toLowerCase().includes(query.toLowerCase())
    );
    cmdResults.innerHTML = filtered.map((item, i) => `
      <div class="cmd-item ${i === 0 ? 'selected' : ''}" data-idx="${i}">
        <div class="cmd-item-icon">${item.icon}</div>
        <div class="cmd-item-text">${item.text}</div>
      </div>
    `).join('');

    cmdResults.querySelectorAll('.cmd-item').forEach((el, idx) => {
      el.addEventListener('click', () => {
        filtered[idx].action();
      });
    });
  }

  document.addEventListener('keydown', (e) => {
    if ((e.ctrlKey || e.metaKey) && e.key === 'k') {
      e.preventDefault();
      openCmd();
    }
    if (e.key === 'Escape') {
      closeCmd();
    }
  });

  if (cmdOverlay) {
    cmdOverlay.addEventListener('click', (e) => {
      if (e.target === cmdOverlay) closeCmd();
    });
  }

  if (cmdInput) {
    cmdInput.addEventListener('input', (e) => {
      renderCmdResults(e.target.value);
    });
    cmdInput.addEventListener('keydown', (e) => {
      if (e.key === 'Enter') {
        const selected = cmdResults.querySelector('.cmd-item.selected');
        if (selected) selected.click();
      }
    });
  }

  // Cmd trigger button
  const cmdTrigger = document.querySelector('.cmd-trigger');
  if (cmdTrigger) cmdTrigger.addEventListener('click', openCmd);

  // ── GITHUB CONTRIBUTION GRID ──
  const contribGrid = document.getElementById('contrib-grid');
  if (contribGrid) {
    const levels = ['', 'l1', 'l2', 'l3', 'l4'];
    let html = '';
    for (let i = 0; i < 364; i++) {
      const level = levels[Math.floor(Math.random() * 5)];
      html += `<div class="contrib-cell ${level}"></div>`;
    }
    contribGrid.innerHTML = html;
  }

  // ── TESTIMONIAL AUTO-SCROLL ──
  const testimonialTrack = document.querySelector('.testimonials-track');
  if (testimonialTrack) {
    let scrollInterval;
    function startTestimonialScroll() {
      scrollInterval = setInterval(() => {
        const maxScroll = testimonialTrack.scrollWidth - testimonialTrack.clientWidth;
        if (testimonialTrack.scrollLeft >= maxScroll) {
          testimonialTrack.scrollLeft = 0;
        } else {
          testimonialTrack.scrollLeft += 1;
        }
      }, 30);
    }
    startTestimonialScroll();
    testimonialTrack.addEventListener('mouseenter', () => clearInterval(scrollInterval));
    testimonialTrack.addEventListener('mouseleave', startTestimonialScroll);
  }

  // ── KONAMI CODE EASTER EGG ──
  const konamiCode = [38, 38, 40, 40, 37, 39, 37, 39, 66, 65]; // ↑↑↓↓←→←→BA
  let konamiIndex = 0;
  document.addEventListener('keydown', (e) => {
    if (e.keyCode === konamiCode[konamiIndex]) {
      konamiIndex++;
      if (konamiIndex === konamiCode.length) {
        konamiIndex = 0;
        showEasterEgg();
      }
    } else {
      konamiIndex = 0;
    }
  });

  function showEasterEgg() {
    const egg = document.createElement('div');
    egg.style.cssText = `
      position: fixed; inset: 0; z-index: 100000;
      display: flex; align-items: center; justify-content: center;
      background: rgba(0,0,0,0.9); backdrop-filter: blur(10px);
      cursor: pointer; animation: fadeIn 0.3s ease;
    `;
    egg.innerHTML = `
      <div style="text-align:center;">
        <div style="font-size:120px; animation: bounce 1s infinite;">🤖</div>
        <div style="font-family: 'JetBrains Mono', monospace; color: #3DDC84; font-size: 24px; margin-top: 20px;">
          Android Mascot Says Hi!
        </div>
        <div style="font-family: 'JetBrains Mono', monospace; color: #888; font-size: 14px; margin-top: 10px;">
          Konami Code Activated 🎮
        </div>
      </div>
    `;
    egg.addEventListener('click', () => egg.remove());
    document.body.appendChild(egg);
  }

  // ── PHONE SCREEN CYCLE ──
  const phoneApps = [
    { name: 'TickRush', desc: 'Event Management & Ticketing', emoji: '🎟️', color: '#3DDC84' },
    { name: 'Figgo Driver', desc: 'Ride Management App', emoji: '🚗', color: '#2bc970' },
    { name: 'Tijori Finance', desc: 'Equity Research & Analytics', emoji: '📈', color: '#10B981' },
    { name: 'GeTattoo', desc: 'Tattoo Booking Community', emoji: '🎨', color: '#14B8A6' },
    { name: 'Leave Ease', desc: 'Smart Leave Management', emoji: '📋', color: '#3DDC84' },
  ];
  let currentApp = 0;
  const phoneAppName = document.getElementById('phone-app-name');
  const phoneAppDesc = document.getElementById('phone-app-desc');
  const phoneAppEmoji = document.getElementById('phone-app-emoji');

  if (phoneAppName) {
    setInterval(() => {
      currentApp = (currentApp + 1) % phoneApps.length;
      const app = phoneApps[currentApp];
      phoneAppName.style.opacity = '0';
      phoneAppDesc.style.opacity = '0';
      if (phoneAppEmoji) phoneAppEmoji.style.opacity = '0';
      setTimeout(() => {
        phoneAppName.textContent = app.name;
        phoneAppDesc.textContent = app.desc;
        if (phoneAppEmoji) phoneAppEmoji.textContent = app.emoji;
        phoneAppName.style.opacity = '1';
        phoneAppDesc.style.opacity = '1';
        if (phoneAppEmoji) phoneAppEmoji.style.opacity = '1';
      }, 300);
    }, 3000);
  }

  // ── SHOW ALL PROJECT CARDS ON LOAD ──
  setTimeout(() => {
    document.querySelectorAll('.project-card').forEach((card, i) => {
      setTimeout(() => {
        card.classList.add('show');
      }, i * 80 + 200);
    });
  }, 100);

  // ── SHOW ALL SKILL PILLS ON LOAD ──
  setTimeout(() => {
    document.querySelectorAll('.skill-pill').forEach((pill, i) => {
      setTimeout(() => pill.classList.add('show'), i * 25);
    });
  }, 300);

  // ── RIPPLE CLICK EFFECT ──
  document.addEventListener('click', (e) => {
    const ripple = document.createElement('div');
    ripple.style.cssText = `
      position: fixed;
      left: ${e.clientX}px;
      top: ${e.clientY}px;
      width: 0; height: 0;
      border-radius: 50%;
      background: rgba(61, 220, 132, 0.15);
      transform: translate(-50%, -50%);
      pointer-events: none;
      z-index: 9998;
      animation: rippleEffect 0.6s ease-out forwards;
    `;
    document.body.appendChild(ripple);
    setTimeout(() => ripple.remove(), 600);
  });

  // Add ripple keyframes
  const style = document.createElement('style');
  style.textContent = `
    @keyframes rippleEffect {
      to { width: 100px; height: 100px; opacity: 0; }
    }
    @keyframes fadeIn {
      from { opacity: 0; }
      to { opacity: 1; }
    }
    @keyframes bounce {
      0%, 100% { transform: translateY(0); }
      50% { transform: translateY(-20px); }
    }
  `;
  document.head.appendChild(style);

  // ── TERMINAL TYPING ANIMATION ──
  const terminalBody = document.getElementById('terminal-body');
  if (terminalBody) {
    const lines = [
      { type: 'prompt', text: '$ ' },
      { type: 'cmd', text: 'gradle assembleRelease' },
      { type: 'output', text: '' },
      { type: 'output', text: '> Task :app:compileKotlin' },
      { type: 'output', text: '> Task :app:mergeResources' },
      { type: 'output', text: '> Task :app:packageRelease' },
      { type: 'output', text: '' },
      { type: 'success', text: 'BUILD SUCCESSFUL in 42s' },
      { type: 'output', text: '47 actionable tasks: 47 executed' },
    ];

    const termObs = new IntersectionObserver(entries => {
      if (entries[0].isIntersecting) {
        let html = '';
        lines.forEach((line, i) => {
          setTimeout(() => {
            const span = document.createElement('div');
            span.className = `terminal-${line.type}`;
            span.textContent = line.text;
            terminalBody.appendChild(span);
          }, i * 400);
        });
        termObs.disconnect();
      }
    }, { threshold: 0.3 });
    termObs.observe(terminalBody);
  }

  // ── THEME MANAGER ──
  const ThemeManager = {
    init() {
      this.toggleBtn = document.getElementById('theme-toggle');
      this.html = document.documentElement;

      const savedTheme = localStorage.getItem('theme');
      const systemDark = window.matchMedia('(prefers-color-scheme: dark)').matches;
      const initialTheme = savedTheme || (systemDark ? 'dark' : 'light');

      this.applyTheme(initialTheme, false);

      if (this.toggleBtn) {
        this.toggleBtn.addEventListener('click', (e) => {
          e.preventDefault();
          this.toggleTheme();
        });
      }

      window.matchMedia('(prefers-color-scheme: dark)').addEventListener('change', (e) => {
        if (!localStorage.getItem('theme')) {
          this.applyTheme(e.matches ? 'dark' : 'light', true);
        }
      });
    },

    toggleTheme() {
      const currentTheme = this.html.getAttribute('data-theme') || 'dark';
      const newTheme = currentTheme === 'dark' ? 'light' : 'dark';
      localStorage.setItem('theme', newTheme);
      this.applyTheme(newTheme, true);
    },

    applyTheme(theme, animate = false) {
      if (animate) {
        this.html.classList.add('theme-transition');
        if (this.toggleBtn) {
          this.toggleBtn.classList.add('rotating');
        }
      }

      this.html.setAttribute('data-theme', theme);
      this.html.style.colorScheme = theme;

      if (this.toggleBtn) {
        const nextTheme = theme === 'dark' ? 'Light' : 'Dark';
        this.toggleBtn.setAttribute('aria-label', `Switch to ${nextTheme} Mode`);
        this.toggleBtn.setAttribute('title', `Switch to ${nextTheme} Mode`);
      }

      if (animate) {
        setTimeout(() => {
          this.html.classList.remove('theme-transition');
          if (this.toggleBtn) this.toggleBtn.classList.remove('rotating');
        }, 600);
      }
    }
  };

  ThemeManager.init();

})();
