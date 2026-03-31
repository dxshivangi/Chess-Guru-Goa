/* ============================================================
   Chess Guru Goa – Main Script
   ============================================================ */

// ---- Sticky Header ----
const header = document.getElementById('header');
window.addEventListener('scroll', () => {
  header.classList.toggle('scrolled', window.scrollY > 60);
  backToTop.classList.toggle('visible', window.scrollY > 400);
});

// ---- Mobile Nav ----
const hamburger = document.getElementById('hamburger');
const nav = document.getElementById('nav');

hamburger.addEventListener('click', () => {
  hamburger.classList.toggle('open');
  nav.classList.toggle('open');
  document.body.style.overflow = nav.classList.contains('open') ? 'hidden' : '';
});

// Close nav on link click
nav.querySelectorAll('.nav-link, .nav-cta').forEach(link => {
  link.addEventListener('click', () => {
    hamburger.classList.remove('open');
    nav.classList.remove('open');
    document.body.style.overflow = '';
  });
});

// Close nav on outside click
document.addEventListener('click', (e) => {
  if (nav.classList.contains('open') && !nav.contains(e.target) && !hamburger.contains(e.target)) {
    hamburger.classList.remove('open');
    nav.classList.remove('open');
    document.body.style.overflow = '';
  }
});

// ---- Active Nav Link on Scroll ----
const sections = document.querySelectorAll('section[id]');
const navLinks = document.querySelectorAll('.nav-link');

const sectionObserver = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      navLinks.forEach(link => {
        link.classList.remove('active');
        if (link.getAttribute('href') === '#' + entry.target.id) {
          link.classList.add('active');
        }
      });
    }
  });
}, { threshold: 0.35 });

sections.forEach(sec => sectionObserver.observe(sec));

// ---- Scroll Animations ----
const fadeEls = document.querySelectorAll('.class-card, .why-card, .testimonial-card, .gallery-item, .contact-detail, .feature-item, .achievement-card, .founder-stat-card');

fadeEls.forEach((el) => {
  el.classList.add('fade-up');
  // Stagger children in same parent
  const siblings = el.parentElement.querySelectorAll('.fade-up');
  const idx = Array.from(siblings).indexOf(el);
  if (idx > 0 && idx < 6) {
    el.classList.add(`fade-up-delay-${idx}`);
  }
});

const fadeObserver = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.classList.add('visible');
      fadeObserver.unobserve(entry.target);
    }
  });
}, { threshold: 0.1, rootMargin: '0px 0px -40px 0px' });

fadeEls.forEach(el => fadeObserver.observe(el));

// ---- Mini Chess Boards (hero + about) ----
function buildBoard(boardEl) {
  if (!boardEl) return;
  for (let row = 0; row < 8; row++) {
    for (let col = 0; col < 8; col++) {
      const sq = document.createElement('div');
      const isLight = (row + col) % 2 === 0;
      sq.className = isLight ? 'light-sq' : 'dark-sq';
      const piece = getInitialPiece(row, col);
      if (piece) {
        sq.textContent = piece;
        sq.style.cssText = 'display:flex;align-items:center;justify-content:center;font-size:clamp(0.65rem,2vw,1.3rem);user-select:none;';
        sq.style.color = row < 2 ? '#2A1800' : '#F5F0E8';
        sq.style.textShadow = row < 2 ? '0 1px 2px rgba(255,255,255,0.3)' : '0 1px 2px rgba(0,0,0,0.5)';
      }
      boardEl.appendChild(sq);
    }
  }
}

buildBoard(document.getElementById('chessBoard'));

function getInitialPiece(row, col) {
  const backRank = ['♜','♞','♝','♛','♚','♝','♞','♜'];
  if (row === 0) return backRank[col];
  if (row === 1) return '♟';
  if (row === 6) return '♙';
  if (row === 7) {
    const whiteBack = ['♖','♘','♗','♕','♔','♗','♘','♖'];
    return whiteBack[col];
  }
  return null;
}

// ---- Back to Top ----
const backToTop = document.getElementById('backToTop');
backToTop.addEventListener('click', () => {
  window.scrollTo({ top: 0, behavior: 'smooth' });
});

// ---- Contact Form ----
const contactForm = document.getElementById('contactForm');
if (contactForm) {
  contactForm.addEventListener('submit', (e) => {
    e.preventDefault();
    const btn = contactForm.querySelector('button[type="submit"]');
    const original = btn.textContent;
    btn.textContent = 'Sending...';
    btn.disabled = true;

    // Simulate submission
    setTimeout(() => {
      btn.textContent = '✓ Message Sent! We\'ll call you soon.';
      btn.style.background = 'linear-gradient(135deg, #2D7D46, #1E5C33)';
      btn.style.borderColor = '#2D7D46';
      contactForm.reset();

      setTimeout(() => {
        btn.textContent = original;
        btn.style.background = '';
        btn.style.borderColor = '';
        btn.disabled = false;
      }, 4000);
    }, 1200);
  });
}

// ---- Counter Animation for Hero Stats ----
function animateCounter(el, target, duration = 1800) {
  const isNumber = !isNaN(parseInt(target));
  if (!isNumber) return;

  const isDecimal = /^\d+\.\d+/.test(target);
  const suffix = target.replace(/[0-9.]/g, '');
  const num = parseFloat(target);
  const start = performance.now();

  function update(time) {
    const elapsed = time - start;
    const progress = Math.min(elapsed / duration, 1);
    const ease = 1 - Math.pow(1 - progress, 3);
    const current = isDecimal ? (ease * num).toFixed(1) : Math.round(ease * num);
    el.textContent = current + suffix;
    if (progress < 1) requestAnimationFrame(update);
  }

  requestAnimationFrame(update);
}

const statNums = document.querySelectorAll('.stat-num');
let statsAnimated = false;

const statsObserver = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting && !statsAnimated) {
      statsAnimated = true;
      statNums.forEach(el => {
        const target = el.textContent;
        animateCounter(el, target);
      });
    }
  });
}, { threshold: 0.5 });

const heroStats = document.querySelector('.hero-stats');
if (heroStats) statsObserver.observe(heroStats);

// Gallery hover handled via CSS on .gallery-img-real img
