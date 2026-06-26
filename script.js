/* ===== WHATSAPP ===== */
function enviarWhatsApp(categoria) {
  const numero = '59896405284';
  const mensaje = `¡Hola! Me gustaría recibir más información sobre la categoría ${categoria}. Estoy considerando realizar una compra.`;
  window.open(`https://wa.me/${numero}?text=${encodeURIComponent(mensaje)}`, '_blank');
}

/* ===== NAVBAR SCROLL EFFECT ===== */
const navbar = document.getElementById('navbar');
const btnSubir = document.getElementById('btnSubir');
const navLinkEls = document.querySelectorAll('.nav-link');
const sections = document.querySelectorAll('section[id], footer[id]');

window.addEventListener('scroll', () => {
  const current = window.scrollY;

  if (current > 60) {
    navbar.classList.add('scrolled');
  } else {
    navbar.classList.remove('scrolled');
  }

  if (current > 400) {
    btnSubir.style.display = 'flex';
  } else {
    btnSubir.style.display = 'none';
  }

  let currentSection = '';
  sections.forEach(section => {
    const top = section.offsetTop - 150;
    const bottom = top + section.offsetHeight;
    if (current >= top && current < bottom) {
      currentSection = section.getAttribute('id');
    }
  });

  navLinkEls.forEach(link => {
    link.classList.toggle('active', link.getAttribute('href') === `#${currentSection}`);
  });
});

/* ===== MOBILE MENU ===== */
const navToggle = document.getElementById('navToggle');
const navLinks = document.getElementById('navLinks');
const navOverlay = document.getElementById('navOverlay');

function toggleMenu() {
  navToggle.classList.toggle('active');
  navLinks.classList.toggle('open');
  navOverlay.classList.toggle('open');
  document.body.style.overflow = navLinks.classList.contains('open') ? 'hidden' : '';
}

function closeMenu() {
  navToggle.classList.remove('active');
  navLinks.classList.remove('open');
  navOverlay.classList.remove('open');
  document.body.style.overflow = '';
}

if (navToggle) navToggle.addEventListener('click', toggleMenu);
if (navOverlay) navOverlay.addEventListener('click', closeMenu);

document.querySelectorAll('.nav-link').forEach(link => {
  link.addEventListener('click', closeMenu);
});

/* ===== SCROLL REVEAL ===== */
const revealElements = document.querySelectorAll(
  '.category-row, .breed-grid, .section-header, .info-grid, .footer-grid'
);

const revealObserver = new IntersectionObserver(
  (entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('visible');
        revealObserver.unobserve(entry.target);
      }
    });
  },
  { threshold: 0.1, rootMargin: '0px 0px -50px 0px' }
);

revealElements.forEach(el => {
  el.classList.add('reveal');
  revealObserver.observe(el);
});

/* ===== BREED CARDS CLICK ===== */
document.querySelectorAll('.breed-card').forEach(card => {
  card.addEventListener('click', () => {
    const breedName = card.querySelector('.breed-info h4')?.textContent || 'esta raza';
    enviarWhatsApp(breedName);
  });
});

/* ===== SCROLL TO TOP ===== */
if (btnSubir) {
  btnSubir.addEventListener('click', () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  });
}
