/* ===================================================================
   Karthik Poddini — Futuristic AI Portfolio · script.js
   =================================================================== */

document.addEventListener('DOMContentLoaded', () => {

  /* ─── LOADING SCREEN ─── */
  const loadingScreen = document.getElementById('loading-screen');
  window.addEventListener('load', () => {
    setTimeout(() => loadingScreen.classList.add('hidden'), 1200);
  });
  // Fallback: hide after 3s even if load hasn't fired
  setTimeout(() => loadingScreen.classList.add('hidden'), 3000);

  /* ─── CURSOR GLOW ─── */
  const cursorGlow = document.getElementById('cursor-glow');
  const cursorTrail = document.getElementById('cursor-trail');
  let mouseX = 0, mouseY = 0;

  document.addEventListener('mousemove', (e) => {
    mouseX = e.clientX;
    mouseY = e.clientY;
    cursorGlow.style.left = mouseX + 'px';
    cursorGlow.style.top = mouseY + 'px';

    // Magnetic button effect: set CSS vars on nearby buttons
    document.querySelectorAll('.btn').forEach(btn => {
      const rect = btn.getBoundingClientRect();
      const bx = e.clientX - rect.left;
      const by = e.clientY - rect.top;
      btn.style.setProperty('--mouse-x', (bx / rect.width * 100) + '%');
      btn.style.setProperty('--mouse-y', (by / rect.height * 100) + '%');
    });
  });

  // Smooth trail
  function animateTrail() {
    const trailX = parseFloat(cursorTrail.style.left) || mouseX;
    const trailY = parseFloat(cursorTrail.style.top) || mouseY;
    cursorTrail.style.left = (trailX + (mouseX - trailX) * 0.15) + 'px';
    cursorTrail.style.top = (trailY + (mouseY - trailY) * 0.15) + 'px';
    requestAnimationFrame(animateTrail);
  }
  animateTrail();

  // Hover effect on interactive elements
  const interactives = document.querySelectorAll('a, .btn, .skill-card, .project-card, .cert-badge, .form-input, button');
  interactives.forEach(el => {
    el.addEventListener('mouseenter', () => cursorGlow.classList.add('hover-active'));
    el.addEventListener('mouseleave', () => cursorGlow.classList.remove('hover-active'));
  });

  /* ─── PARTICLE BACKGROUND ─── */
  const particleCanvas = document.getElementById('particles-canvas');
  const pCtx = particleCanvas.getContext('2d');
  let particles = [];
  const PARTICLE_COUNT = 80;

  function resizeParticleCanvas() {
    particleCanvas.width = window.innerWidth;
    particleCanvas.height = window.innerHeight;
  }
  resizeParticleCanvas();
  window.addEventListener('resize', resizeParticleCanvas);

  class Particle {
    constructor() { this.reset(); }
    reset() {
      this.x = Math.random() * particleCanvas.width;
      this.y = Math.random() * particleCanvas.height;
      this.size = Math.random() * 2 + 0.5;
      this.speedX = (Math.random() - 0.5) * 0.5;
      this.speedY = (Math.random() - 0.5) * 0.5;
      this.opacity = Math.random() * 0.5 + 0.1;
    }
    update() {
      this.x += this.speedX;
      this.y += this.speedY;
      if (this.x < 0 || this.x > particleCanvas.width) this.speedX *= -1;
      if (this.y < 0 || this.y > particleCanvas.height) this.speedY *= -1;
    }
    draw() {
      pCtx.beginPath();
      pCtx.arc(this.x, this.y, this.size, 0, Math.PI * 2);
      pCtx.fillStyle = `rgba(0, 212, 255, ${this.opacity})`;
      pCtx.fill();
    }
  }

  for (let i = 0; i < PARTICLE_COUNT; i++) particles.push(new Particle());

  function drawConnections() {
    for (let i = 0; i < particles.length; i++) {
      for (let j = i + 1; j < particles.length; j++) {
        const dx = particles[i].x - particles[j].x;
        const dy = particles[i].y - particles[j].y;
        const dist = Math.sqrt(dx * dx + dy * dy);
        if (dist < 150) {
          pCtx.beginPath();
          pCtx.moveTo(particles[i].x, particles[i].y);
          pCtx.lineTo(particles[j].x, particles[j].y);
          pCtx.strokeStyle = `rgba(0, 212, 255, ${0.08 * (1 - dist / 150)})`;
          pCtx.lineWidth = 0.5;
          pCtx.stroke();
        }
      }
    }
  }

  // Mouse interaction with particles
  function drawMouseConnections() {
    particles.forEach(p => {
      const dx = p.x - mouseX;
      const dy = p.y - mouseY;
      const dist = Math.sqrt(dx * dx + dy * dy);
      if (dist < 200) {
        pCtx.beginPath();
        pCtx.moveTo(p.x, p.y);
        pCtx.lineTo(mouseX, mouseY);
        pCtx.strokeStyle = `rgba(168, 85, 247, ${0.15 * (1 - dist / 200)})`;
        pCtx.lineWidth = 0.6;
        pCtx.stroke();
      }
    });
  }

  function animateParticles() {
    pCtx.clearRect(0, 0, particleCanvas.width, particleCanvas.height);
    particles.forEach(p => { p.update(); p.draw(); });
    drawConnections();
    drawMouseConnections();
    requestAnimationFrame(animateParticles);
  }
  animateParticles();

  /* ─── MATRIX CODE RAIN ─── */
  const matrixCanvas = document.getElementById('matrix-canvas');
  const mCtx = matrixCanvas.getContext('2d');

  function resizeMatrixCanvas() {
    matrixCanvas.width = window.innerWidth;
    matrixCanvas.height = window.innerHeight;
  }
  resizeMatrixCanvas();
  window.addEventListener('resize', resizeMatrixCanvas);

  const matrixChars = 'ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789@#$%^&*()_+-=[]{}|;:<>?/~';
  const fontSize = 14;
  let columns = Math.floor(matrixCanvas.width / fontSize);
  let drops = Array(columns).fill(1);

  window.addEventListener('resize', () => {
    columns = Math.floor(matrixCanvas.width / fontSize);
    drops = Array(columns).fill(1);
  });

  function drawMatrix() {
    mCtx.fillStyle = 'rgba(3, 0, 20, 0.05)';
    mCtx.fillRect(0, 0, matrixCanvas.width, matrixCanvas.height);
    mCtx.fillStyle = 'rgba(0, 212, 255, 0.6)';
    mCtx.font = fontSize + 'px Share Tech Mono';

    for (let i = 0; i < drops.length; i++) {
      const char = matrixChars[Math.floor(Math.random() * matrixChars.length)];
      mCtx.fillText(char, i * fontSize, drops[i] * fontSize);
      if (drops[i] * fontSize > matrixCanvas.height && Math.random() > 0.975) {
        drops[i] = 0;
      }
      drops[i]++;
    }
  }
  setInterval(drawMatrix, 50);

  /* ─── TYPING EFFECT ─── */
  const typingElement = document.getElementById('typing-text');
  const phrases = [
    'AI Engineer',
    'Generative AI Enthusiast',
    'Automation Developer',
    'Future Software Architect',
    'Machine Learning Explorer'
  ];
  let phraseIndex = 0, charIndex = 0, isDeleting = false;

  function typeEffect() {
    const current = phrases[phraseIndex];
    if (isDeleting) {
      typingElement.textContent = current.substring(0, charIndex - 1);
      charIndex--;
    } else {
      typingElement.textContent = current.substring(0, charIndex + 1);
      charIndex++;
    }

    let speed = isDeleting ? 40 : 80;

    if (!isDeleting && charIndex === current.length) {
      speed = 2000;
      isDeleting = true;
    } else if (isDeleting && charIndex === 0) {
      isDeleting = false;
      phraseIndex = (phraseIndex + 1) % phrases.length;
      speed = 400;
    }

    setTimeout(typeEffect, speed);
  }
  setTimeout(typeEffect, 1500);

  /* ─── NAVBAR SCROLL ─── */
  const navbar = document.getElementById('navbar');
  const navLinks = document.querySelectorAll('.nav-links a');
  const sections = document.querySelectorAll('.section, .hero');

  window.addEventListener('scroll', () => {
    // Shrink navbar
    navbar.classList.toggle('scrolled', window.scrollY > 60);

    // Active link
    let current = '';
    sections.forEach(section => {
      const top = section.offsetTop - 200;
      if (window.scrollY >= top) current = section.getAttribute('id');
    });
    navLinks.forEach(link => {
      link.classList.toggle('active', link.getAttribute('href') === '#' + current);
    });
  });

  /* ─── MOBILE NAV ─── */
  const burger = document.getElementById('nav-burger');
  const navLinksContainer = document.getElementById('nav-links');

  burger.addEventListener('click', () => {
    burger.classList.toggle('active');
    navLinksContainer.classList.toggle('active');
  });

  navLinksContainer.querySelectorAll('a').forEach(link => {
    link.addEventListener('click', () => {
      burger.classList.remove('active');
      navLinksContainer.classList.remove('active');
    });
  });

  /* ─── SCROLL REVEAL ─── */
  const revealElements = document.querySelectorAll('.reveal');
  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('revealed');
      }
    });
  }, { threshold: 0.12, rootMargin: '0px 0px -40px 0px' });

  revealElements.forEach(el => observer.observe(el));

  /* ─── STATS COUNTER ─── */
  const statNumbers = document.querySelectorAll('.stat-number');
  let statsAnimated = false;

  const statsObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting && !statsAnimated) {
        statsAnimated = true;
        statNumbers.forEach(num => {
          const target = parseInt(num.getAttribute('data-target'));
          let count = 0;
          const increment = Math.max(1, Math.floor(target / 40));
          const timer = setInterval(() => {
            count += increment;
            if (count >= target) {
              count = target;
              clearInterval(timer);
            }
            num.textContent = count + '+';
          }, 50);
        });
      }
    });
  }, { threshold: 0.3 });

  const statsGrid = document.querySelector('.stats-grid');
  if (statsGrid) statsObserver.observe(statsGrid);

  /* ─── PROJECT MODAL ─── */
  const projectData = {
    hemato: {
      title: 'HematoVision — Blood Cell Classification',
      desc: 'A deep learning model designed to classify blood cell images with high accuracy. The system uses transfer learning with a CNN architecture for reliable medical image analysis.',
      features: [
        'Deep learning CNN model',
        'Transfer learning for improved performance',
        'Achieved 92% classification accuracy',
        'Medical imaging application',
        'Automated blood cell identification'
      ]
    },
    n8n: {
      title: 'n8n AI Chatbot Automation',
      desc: 'An intelligent chatbot built using n8n workflow automation platform with LLM integration for natural language understanding and response generation.',
      features: [
        'Workflow automation with n8n',
        'LLM integration for natural conversations',
        'Node-based automation pipeline',
        'Scalable chatbot architecture',
        'Multi-step conversation handling'
      ]
    },
    streetlight: {
      title: 'Automatic Street Light System',
      desc: 'An IoT-based automated street lighting system using sensors to detect ambient light levels and control street lights for energy efficiency.',
      features: [
        'Sensor-based automated control',
        'Energy saving design',
        'Smart city application',
        'Real-time light detection',
        'Cost effective solution'
      ]
    },
    portfolio: {
      title: 'Portfolio Website',
      desc: 'A responsive, futuristic web portfolio with cinematic animations, particle effects, and a robotic AI interface design built entirely from scratch.',
      features: [
        'Responsive design across all devices',
        'Custom particle animation system',
        'Glassmorphism UI effects',
        'Matrix code rain background',
        'Scroll-triggered animations'
      ]
    }
  };

  const modal = document.getElementById('project-modal');
  const modalTitle = document.getElementById('modal-title');
  const modalDesc = document.getElementById('modal-desc');
  const modalFeatures = document.getElementById('modal-features');
  const modalClose = document.getElementById('modal-close');

  document.querySelectorAll('.project-card').forEach(card => {
    card.addEventListener('click', () => {
      const key = card.getAttribute('data-project');
      const data = projectData[key];
      if (!data) return;
      modalTitle.textContent = data.title;
      modalDesc.textContent = data.desc;
      modalFeatures.innerHTML = data.features.map(f => `<li>${f}</li>`).join('');
      modal.classList.add('active');
    });
  });

  modalClose.addEventListener('click', () => modal.classList.remove('active'));
  modal.addEventListener('click', (e) => {
    if (e.target === modal) modal.classList.remove('active');
  });

  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') modal.classList.remove('active');
  });

  /* ─── 3D TILT ON PROJECT CARDS ─── */
  document.querySelectorAll('.project-card, .skill-card').forEach(card => {
    card.addEventListener('mousemove', (e) => {
      const rect = card.getBoundingClientRect();
      const x = e.clientX - rect.left;
      const y = e.clientY - rect.top;
      const centerX = rect.width / 2;
      const centerY = rect.height / 2;
      const rotateX = ((y - centerY) / centerY) * -6;
      const rotateY = ((x - centerX) / centerX) * 6;
      card.style.transform = `perspective(800px) rotateX(${rotateX}deg) rotateY(${rotateY}deg) translateY(-4px)`;
    });

    card.addEventListener('mouseleave', () => {
      card.style.transform = '';
    });
  });

  /* ─── CONTACT FORM ─── */
  const contactForm = document.getElementById('contact-form');
  contactForm.addEventListener('submit', (e) => {
    e.preventDefault();
    const btn = contactForm.querySelector('.btn-submit');
    btn.textContent = '✓ Message Sent!';
    btn.style.background = 'linear-gradient(135deg, #00ff88, #00d4ff)';
    setTimeout(() => {
      btn.textContent = 'Send Message';
      btn.style.background = '';
      contactForm.reset();
    }, 3000);
  });

  /* ─── SMOOTH SCROLL (for older browsers) ─── */
  document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function(e) {
      e.preventDefault();
      const target = document.querySelector(this.getAttribute('href'));
      if (target) {
        target.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }
    });
  });

});
