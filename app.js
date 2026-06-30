/* ============================================
   script.js — Athena Williams Portfolio
   ============================================ */


/* ─── 1. NAV — Scroll effect & Mobile burger ─── */

const navbar     = document.getElementById('navbar');
const burger     = document.getElementById('burger');
const mobileMenu = document.getElementById('mobileMenu');

// Scroll: darken navbar background
window.addEventListener('scroll', () => {
  if (window.scrollY > 50) {
    navbar.classList.add('scrolled');
  } else {
    navbar.classList.remove('scrolled');
  }
});

// Burger toggle — smooth slide + X morph
burger.addEventListener('click', () => {
  const isOpen = mobileMenu.classList.contains('mobile-menu-open');
  if (isOpen) {
    mobileMenu.classList.remove('mobile-menu-open');
    mobileMenu.classList.add('mobile-menu-closed');
    burger.classList.remove('burger-open');
  } else {
    mobileMenu.classList.remove('mobile-menu-closed');
    mobileMenu.classList.add('mobile-menu-open');
    burger.classList.add('burger-open');
  }
});

// Close mobile menu when any link is clicked
mobileMenu.querySelectorAll('a').forEach(link => {
  link.addEventListener('click', () => {
    mobileMenu.classList.remove('mobile-menu-open');
    mobileMenu.classList.add('mobile-menu-closed');
    burger.classList.remove('burger-open');
  });
});


/* ─── 2. HERO — Entrance animation ────────────── */

window.addEventListener('load', () => {
  document.querySelectorAll('.hero-el').forEach(el => {
    el.classList.add('visible');
  });
});


/* ─── 3. SCROLL REVEAL ─────────────────────────── */

const revealObserver = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.classList.add('visible');
      revealObserver.unobserve(entry.target);
    }
  });
}, {
  threshold: 0.12
});

document.querySelectorAll('.reveal').forEach(el => {
  revealObserver.observe(el);
});


/* ─── 4. PORTFOLIO FILTER ──────────────────────── */

const catTabs      = document.querySelectorAll('.cat-tab');
const portCards    = document.querySelectorAll('.port-card');

catTabs.forEach(tab => {
  tab.addEventListener('click', () => {

    catTabs.forEach(t => {
      t.classList.remove('active-tab');
    });
    tab.classList.add('active-tab');

    const selectedCat = tab.dataset.cat;

    portCards.forEach((card, index) => {
      const cardCat = card.dataset.cat;
      const shouldShow = selectedCat === 'all' || cardCat === selectedCat;

      if (shouldShow) {
        card.style.display = '';
        card.style.animation = 'none';
        card.offsetHeight; // force reflow
        card.style.animation = `fadeUpCard 0.35s ease ${index * 0.06}s both`;
      } else {
        card.style.display = 'none';
      }
    });
  });
});


/* ─── 5. CONTACT FORM ──────────────────────────── */

const submitBtn = document.getElementById('submitBtn');
const toast     = document.getElementById('toast');

submitBtn.addEventListener('click', () => {
  const name    = document.getElementById('f-name').value.trim();
  const email   = document.getElementById('f-email').value.trim();
  const service = document.getElementById('f-service').value;
  const message = document.getElementById('f-msg').value.trim();

  if (!name || !email || !message) {
    showToast('⚠ Please fill in all required fields.', '#444444');
    return;
  }

  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  if (!emailRegex.test(email)) {
    showToast('⚠ Please enter a valid email address.', '#444444');
    return;
  }

  showToast('✓ Message sent! I\'ll reply within 24 hours.', '#C8102E');

  document.getElementById('f-name').value    = '';
  document.getElementById('f-email').value   = '';
  document.getElementById('f-service').value = '';
  document.getElementById('f-msg').value     = '';
});

function showToast(message, bgColor) {
  toast.textContent       = message;
  toast.style.background  = bgColor;
  toast.classList.add('show');

  setTimeout(() => {
    toast.classList.remove('show');
  }, 3500);
}


/* ─── 6. SMOOTH ACTIVE NAV LINK on scroll ──────── */

const sections = document.querySelectorAll('section[id]');

const navObserver = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      document.querySelectorAll('.nav-link').forEach(link => {
        link.style.color = '';
      });
      const activeLink = document.querySelector(`.nav-link[href="#${entry.target.id}"]`);
      if (activeLink) {
        activeLink.style.color = '#F5F5F5';
      }
    }
  });
}, {
  threshold: 0.4
});

sections.forEach(section => navObserver.observe(section));
/* ─── 7. PORTFOLIO LIGHTBOX — click image to view full size ─── */

const lightbox      = document.getElementById('portfolioLightbox');
const lightboxImg    = document.getElementById('lightboxImg');
const lightboxClose  = document.getElementById('lightboxClose');

document.querySelectorAll('.port-card').forEach(card => {
  card.addEventListener('click', (e) => {
    // Don't open lightbox if the "View Project" button itself was clicked
    if (e.target.closest('a')) return;

    const img = card.querySelector('.port-thumb img');
    if (!img) return;

    lightboxImg.src = img.src;
    lightboxImg.alt = img.alt;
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
  if (e.key === 'Escape' && lightbox.classList.contains('open')) closeLightbox();
});