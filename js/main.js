/* ===========================
   HEADER SCROLL
=========================== */
const header = document.getElementById('header');
window.addEventListener('scroll', () => {
  header.classList.toggle('scrolled', window.scrollY > 50);
  document.getElementById('scrollTop').classList.toggle('visible', window.scrollY > 400);
});

/* ===========================
   HAMBURGER MENU
=========================== */
const hamburger = document.getElementById('hamburger');
const mobileNav = document.getElementById('mobileNav');
hamburger.addEventListener('click', () => {
  hamburger.classList.toggle('open');
  mobileNav.classList.toggle('open');
});
mobileNav.querySelectorAll('a').forEach(link => {
  link.addEventListener('click', () => {
    hamburger.classList.remove('open');
    mobileNav.classList.remove('open');
  });
});

/* ===========================
   HERO SLIDER
=========================== */
const slides = document.querySelectorAll('.slide');
const dots = document.querySelectorAll('.dot');
let current = 0;
let autoPlay;

function goToSlide(n) {
  slides[current].classList.remove('active');
  dots[current].classList.remove('active');
  current = (n + slides.length) % slides.length;
  slides[current].classList.add('active');
  dots[current].classList.add('active');
}

function startAuto() {
  autoPlay = setInterval(() => goToSlide(current + 1), 5000);
}

document.getElementById('nextSlide').addEventListener('click', () => {
  clearInterval(autoPlay); goToSlide(current + 1); startAuto();
});
document.getElementById('prevSlide').addEventListener('click', () => {
  clearInterval(autoPlay); goToSlide(current - 1); startAuto();
});
dots.forEach((dot, i) => {
  dot.addEventListener('click', () => {
    clearInterval(autoPlay); goToSlide(i); startAuto();
  });
});

startAuto();

/* ===========================
   STATS COUNTER ANIMATION
=========================== */
function animateCounter(el) {
  const target = parseInt(el.dataset.target, 10);
  const duration = 1800;
  const step = target / (duration / 16);
  let count = 0;
  const timer = setInterval(() => {
    count = Math.min(count + step, target);
    el.textContent = Math.floor(count);
    if (count >= target) clearInterval(timer);
  }, 16);
}

const statNums = document.querySelectorAll('.stat-num');
const statsObserver = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      animateCounter(entry.target);
      statsObserver.unobserve(entry.target);
    }
  });
}, { threshold: 0.5 });
statNums.forEach(el => statsObserver.observe(el));

/* ===========================
   SCROLL FADE-IN ANIMATION
=========================== */
const fadeEls = document.querySelectorAll(
  '.product-card, .industry-item, .why-item, .about-grid, .contact-grid'
);
const fadeObserver = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.style.opacity = '1';
      entry.target.style.transform = 'translateY(0)';
      fadeObserver.unobserve(entry.target);
    }
  });
}, { threshold: 0.1 });

fadeEls.forEach(el => {
  el.style.opacity = '0';
  el.style.transform = 'translateY(30px)';
  el.style.transition = 'opacity .6s ease, transform .6s ease';
  fadeObserver.observe(el);
});

/* ===========================
   CONTACT FORM
=========================== */
document.getElementById('contactForm').addEventListener('submit', function(e) {
  e.preventDefault();
  const btn = this.querySelector('button[type="submit"]');
  btn.textContent = '전송 중...';
  btn.disabled = true;
  setTimeout(() => {
    btn.textContent = '문의가 접수되었습니다!';
    btn.style.background = '#27ae60';
    this.reset();
    setTimeout(() => {
      btn.textContent = '문의 보내기 ✈';
      btn.style.background = '';
      btn.disabled = false;
    }, 3000);
  }, 1200);
});

/* ===========================
   SMOOTH NAV OFFSET (fixed header)
=========================== */
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
  anchor.addEventListener('click', function(e) {
    const target = document.querySelector(this.getAttribute('href'));
    if (!target) return;
    e.preventDefault();
    const offset = 80;
    window.scrollTo({ top: target.offsetTop - offset, behavior: 'smooth' });
  });
});
