/**
 * Premium Portfolio - GSAP Animation Version
 * Tech futuristic style with smooth animations
 */

document.addEventListener('DOMContentLoaded', () => {
  // Register GSAP plugins
  gsap.registerPlugin(ScrollTrigger);

  // Initialize all modules
  initTheme();
  initNav();
  initTyping();
  initDescriptionAnimation();
  initHeroAnimations();
  initScrollReveal();
  initSkillBars();
  initLottieServices();
  initLottieContact();
  initSmoothScroll();
  initMicroInteractions();
});

/* ============================================
   Dark Mode Toggle & Video Background
   ============================================ */
function initTheme() {
  const themeToggle = document.getElementById('themeToggle');
  const html = document.documentElement;
  const videoLight = document.getElementById('bgVideoLight');
  const videoDark = document.getElementById('bgVideoDark');
  
  const setVideoForTheme = (theme) => {
    if (videoLight && videoDark) {
      if (theme === 'light') {
        videoLight.play().catch(() => {});
        videoDark.pause();
      } else {
        videoDark.play().catch(() => {});
        videoLight.pause();
      }
    }
  };
  
  // Load saved preference
  const savedTheme = localStorage.getItem('portfolio-theme') || 'light';
  html.setAttribute('data-theme', savedTheme);
  setVideoForTheme(savedTheme);
  
  themeToggle.addEventListener('click', () => {
    const current = html.getAttribute('data-theme');
    const next = current === 'dark' ? 'light' : 'dark';
    html.setAttribute('data-theme', next);
    localStorage.setItem('portfolio-theme', next);
    setVideoForTheme(next);
    
    // Micro-interaction
    gsap.fromTo(themeToggle, 
      { scale: 1 },
      { scale: 1.2, duration: 0.15, yoyo: true, repeat: 1 }
    );
  });
}

/* ============================================
   Navigation
   ============================================ */
function initNav() {
  const header = document.querySelector('.header');
  const navToggle = document.getElementById('navToggle');
  const navLinks = document.querySelector('.nav-links');
  const navItems = document.querySelectorAll('.nav-link');

  // Scroll header background
  const checkHeader = () => {
    header.classList.toggle('scrolled', window.scrollY > 50);
  };
  window.addEventListener('scroll', checkHeader);
  checkHeader(); // Initial check

  // Mobile menu toggle
  navToggle.addEventListener('click', () => {
    navToggle.classList.toggle('active');
    navLinks.classList.toggle('active');
    document.body.style.overflow = navLinks.classList.contains('active') ? 'hidden' : '';
  });

  // Close menu on link click (mobile)
  navItems.forEach(link => {
    link.addEventListener('click', () => {
      navToggle.classList.remove('active');
      navLinks.classList.remove('active');
      document.body.style.overflow = '';
    });
  });
}

/* ============================================
   Typing Effects
   ============================================ */
function initTyping() {
  initTitleTyping();
  initSubtitleTyping();
}

function initTitleTyping() {
  const greetingEl = document.getElementById('typingGreeting');
  const nameEl = document.getElementById('typingName');
  const cursorEl = document.querySelector('.title-cursor');
  if (!greetingEl || !nameEl) return;

  const greeting = "Hi, I'm ";
  const name = "Paul Bacodio";
  const speed = 90;

  function typeGreeting(index) {
    if (index <= greeting.length) {
      greetingEl.textContent = greeting.substring(0, index);
      setTimeout(() => typeGreeting(index + 1), speed);
    } else {
      typeName(0);
    }
  }

  function typeName(index) {
    if (index <= name.length) {
      nameEl.textContent = name.substring(0, index);
      setTimeout(() => typeName(index + 1), speed);
    }
  }

  setTimeout(() => typeGreeting(0), 600);
}

function initSubtitleTyping() {
  const typingEl = document.getElementById('typingText');
  if (!typingEl) return;

  const phrases = [
    'Frontend Developer',
    'UI/UX Enthusiast',
    'Web Designer',
    'IT Professional',
  ];

  let phraseIndex = 0;
  let charIndex = 0;
  let isDeleting = false;
  const typeSpeed = 80;
  const deleteSpeed = 50;
  const pauseTime = 2000;

  function type() {
    const currentPhrase = phrases[phraseIndex];
    
    if (isDeleting) {
      typingEl.textContent = currentPhrase.substring(0, charIndex - 1);
      charIndex--;
    } else {
      typingEl.textContent = currentPhrase.substring(0, charIndex + 1);
      charIndex++;
    }

    let delay = isDeleting ? deleteSpeed : typeSpeed;

    if (!isDeleting && charIndex === currentPhrase.length) {
      delay = pauseTime;
      isDeleting = true;
    } else if (isDeleting && charIndex === 0) {
      isDeleting = false;
      phraseIndex = (phraseIndex + 1) % phrases.length;
      delay = 500;
    }

    setTimeout(type, delay);
  }

  setTimeout(type, 2400);
}

function initDescriptionAnimation() {
  const el = document.getElementById('heroDescription');
  if (!el) return;

  const text = el.textContent.trim();
  const words = text.split(/(\s+)/);
  el.innerHTML = '';
  words.forEach((word) => {
    const span = document.createElement('span');
    span.className = 'desc-word';
    span.textContent = word;
    span.style.display = 'inline';
    el.appendChild(span);
  });

  gsap.fromTo('.desc-word', 
    { opacity: 0, y: 15 },
    { opacity: 1, y: 0, duration: 0.5, stagger: 0.04, ease: 'power2.out', delay: 2.8 }
  );
}

/* ============================================
   Hero GSAP Animations
   ============================================ */
function initHeroAnimations() {
  const scrollIndicator = document.querySelector('.scroll-indicator');
  const toVisible = { opacity: 1, y: 0 };
  
  const tl = gsap.timeline({ defaults: { ease: 'power3.out' } });
  
  tl.fromTo('.hero-badge', { opacity: 0, y: 20 }, { ...toVisible, duration: 0.6 })
  .fromTo('.hero-title', { opacity: 0, y: 30 }, { ...toVisible, duration: 0.7 }, '-=0.4')
  .fromTo('.hero-subtitle', { opacity: 0, y: 20 }, { ...toVisible, duration: 0.5 }, '-=0.5')
  .fromTo('.hero-description', { opacity: 0 }, { opacity: 1, duration: 0.5 }, '-=0.4') // container reveal; words animated by initDescriptionAnimation
  .fromTo('.hero-cta', { opacity: 0, y: 20 }, { ...toVisible, duration: 0.5 }, '-=0.4')
  .fromTo('.hero-visual', { opacity: 0, scale: 0.9 }, { opacity: 1, scale: 1, duration: 0.8, ease: 'back.out(1.2)' }, '-=1')
  .fromTo(scrollIndicator, { opacity: 0, y: 10 }, { ...toVisible, duration: 0.5 }, '-=0.3');

  // Subtle floating animation on hero image
  gsap.to('.hero-image-wrapper', {
    y: -10,
    duration: 2.5,
    repeat: -1,
    yoyo: true,
    ease: 'sine.inOut'
  });
}

/* ============================================
   Section Reveal (GSAP ScrollTrigger)
   ============================================ */
function initScrollReveal() {
  const toVisible = { opacity: 1, y: 0 };

  // Section headers (header has reveal-item on self)
  gsap.utils.toArray('.section-header.reveal-item').forEach((el) => {
    gsap.fromTo(el, { opacity: 0, y: 40 }, {
      ...toVisible,
      scrollTrigger: { trigger: el, start: 'top 85%', toggleActions: 'play none none reverse' },
      duration: 0.7,
      ease: 'power3.out'
    });
  });

  // About section content (about-content and about-image-wrapper have reveal-item on self)
  gsap.utils.toArray('.about .about-content.reveal-item, .about .about-image-wrapper.reveal-item').forEach((el, i) => {
    gsap.fromTo(el, { opacity: 0, y: 50 }, {
      ...toVisible,
      scrollTrigger: { trigger: '.about', start: 'top 75%', toggleActions: 'play none none reverse' },
      duration: 0.8,
      ease: 'power3.out',
      delay: i * 0.1
    });
  });

  // Services section cards
  gsap.utils.toArray('.service-card').forEach((card, i) => {
    gsap.fromTo(card, { opacity: 0, y: 40 }, {
      ...toVisible,
      scrollTrigger: { trigger: '.services-grid', start: 'top 80%', toggleActions: 'play none none reverse' },
      duration: 0.6,
      ease: 'power3.out',
      delay: i * 0.1
    });
  });

  // Skill cards - stagger reveal
  gsap.utils.toArray('.skill-card').forEach((card, i) => {
    gsap.fromTo(card, { opacity: 0, y: 40 }, {
      ...toVisible,
      scrollTrigger: { trigger: '.skills-grid', start: 'top 80%', toggleActions: 'play none none reverse' },
      duration: 0.6,
      ease: 'power3.out',
      delay: i * 0.08
    });
  });

  // Project cards - staggered reveal with scale
  gsap.utils.toArray('.project-card').forEach((card, i) => {
    gsap.fromTo(card, { opacity: 0, y: 60, scale: 0.95 }, {
      opacity: 1,
      y: 0,
      scale: 1,
      scrollTrigger: { trigger: '.projects-grid', start: 'top 80%', toggleActions: 'play none none reverse' },
      duration: 0.7,
      ease: 'power3.out',
      delay: i * 0.1
    });
  });

  // Contact section (section-header + contact-content have reveal-item on self)
  gsap.utils.toArray('.contact .section-header.reveal-item, .contact .contact-content.reveal-item').forEach((el, i) => {
    gsap.fromTo(el, { opacity: 0, y: 40 }, {
      ...toVisible,
      scrollTrigger: { trigger: '.contact', start: 'top 80%', toggleActions: 'play none none reverse' },
      duration: 0.8,
      ease: 'power3.out',
      delay: i * 0.15
    });
  });
}

/* ============================================
   Animated Skill Bars
   ============================================ */
function initSkillBars() {
  const skillBars = document.querySelectorAll('.skill-progress');
  const skillPercents = document.querySelectorAll('.skill-percent');

  const animateSkillBar = (bar, percentEl) => {
    const target = parseInt(percentEl.getAttribute('data-target'), 10);
    const obj = { value: 0 };
    
    gsap.to(bar, {
      width: `${target}%`,
      duration: 1.5,
      ease: 'power3.out',
      scrollTrigger: {
        trigger: bar,
        start: 'top 90%',
        toggleActions: 'play none none reverse'
      }
    });

    gsap.to(obj, {
      value: target,
      duration: 1.5,
      ease: 'power3.out',
      scrollTrigger: {
        trigger: bar,
        start: 'top 90%',
        toggleActions: 'play none none reverse'
      },
      onUpdate: () => {
        percentEl.textContent = Math.round(obj.value) + '%';
      }
    });
  };

  skillBars.forEach((bar, i) => {
    animateSkillBar(bar, skillPercents[i]);
  });
}

/* ============================================
   Lottie Service Icons
   ============================================ */
function initLottieServices() {
  const icons = [
    { id: 'lottie-web-design', path: 'icons/lottieflow-404-12-4-FFFFFF-easey.json' },
    { id: 'lottie-system-dev', path: 'icons/lottieflow-cta-05-1-FFFFFF-easey.json' },
    { id: 'lottie-qa', path: 'icons/lottieflow-ecommerce-14-10-FFFFFF-easey.json' },
    { id: 'lottie-it-support', path: 'icons/lottieflow-scrolling-09-2-FFFFFF-easey.json' }
  ];

  const loadLottie = () => {
    if (typeof lottie === 'undefined') {
      setTimeout(loadLottie, 100);
      return;
    }
    icons.forEach(({ id, path: animPath }) => {
      const container = document.getElementById(id);
      if (container && !container.querySelector('svg')) {
        lottie.loadAnimation({
          container: container,
          renderer: 'svg',
          loop: true,
          autoplay: true,
          path: animPath
        });
      }
    });
  };

  ScrollTrigger.create({
    trigger: '.services',
    start: 'top 90%',
    once: true,
    onEnter: loadLottie
  });
  loadLottie();
}

/* ============================================
   Lottie Contact Icons (FB, Messenger, Email)
   ============================================ */
function initLottieContact() {
  const icons = [
    { id: 'lottie-fb', path: 'icons/fb.json' },
    { id: 'lottie-messenger', path: 'icons/telegram.json' },
    { id: 'lottie-email', path: 'icons/telegram.json' }
  ];
  const isHttp = /^https?:/.test(window.location.protocol);

  const loadLottie = () => {
    if (typeof lottie === 'undefined') {
      setTimeout(loadLottie, 100);
      return;
    }
    icons.forEach(({ id, path: animPath }) => {
      const container = document.getElementById(id);
      if (!container) return;
      if (isHttp) {
        container.innerHTML = '';
        lottie.loadAnimation({
          container: container,
          renderer: 'svg',
          loop: true,
          autoplay: true,
          path: animPath
        });
      }
      // If file://, fallback SVG in HTML stays visible
    });
  };

  ScrollTrigger.create({
    trigger: '#contact',
    start: 'top 90%',
    once: true,
    onEnter: loadLottie
  });
  loadLottie();
}

/* ============================================
   Smooth Scroll (anchor links)
   ============================================ */
function initSmoothScroll() {
  document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function(e) {
      const href = this.getAttribute('href');
      if (href === '#') return;
      
      e.preventDefault();
      const target = document.querySelector(href);
      if (target) {
        target.scrollIntoView({
          behavior: 'smooth',
          block: 'start'
        });
      }
    });
  });
}

/* ============================================
   Micro-interactions
   ============================================ */
function initMicroInteractions() {
  // Button hover - subtle lift
  document.querySelectorAll('.btn').forEach(btn => {
    btn.addEventListener('mouseenter', function() {
      gsap.to(this, { y: -2, duration: 0.2, ease: 'power2.out' });
    });
    btn.addEventListener('mouseleave', function() {
      gsap.to(this, { y: 0, duration: 0.2, ease: 'power2.out' });
    });
  });

  // Project card - enhanced hover
  document.querySelectorAll('.project-card').forEach(card => {
    card.addEventListener('mouseenter', function() {
      gsap.to(this, { y: -8, duration: 0.4, ease: 'power2.out' });
    });
    card.addEventListener('mouseleave', function() {
      gsap.to(this, { y: 0, duration: 0.4, ease: 'power2.out' });
    });
  });

  // Skill card hover
  document.querySelectorAll('.skill-card').forEach(card => {
    card.addEventListener('mouseenter', function() {
      gsap.to(this, { y: -4, duration: 0.3, ease: 'power2.out' });
    });
    card.addEventListener('mouseleave', function() {
      gsap.to(this, { y: 0, duration: 0.3, ease: 'power2.out' });
    });
  });

  // Social link hover
  document.querySelectorAll('.social-link').forEach(link => {
    link.addEventListener('mouseenter', function() {
      gsap.to(this, { y: -4, scale: 1.05, duration: 0.2 });
    });
    link.addEventListener('mouseleave', function() {
      gsap.to(this, { y: 0, scale: 1, duration: 0.2 });
    });
  });
}
