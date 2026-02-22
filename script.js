if ('scrollRestoration' in history) { history.scrollRestoration = 'manual'; }
window.addEventListener('load', function() { window.scrollTo(0, 0); });

// === NAVBAR ===
const navbar = document.getElementById('navbar');
window.addEventListener('scroll', () => {
  navbar.classList.toggle('scrolled', window.scrollY > 20);
});

function toggleMenu() {
  document.getElementById('navHamburger').classList.toggle('open');
  document.getElementById('navLinks').classList.toggle('open');
}

function closeMenu() {
  document.getElementById('navHamburger').classList.remove('open');
  document.getElementById('navLinks').classList.remove('open');
}

// === SCROLL REVEAL ===
window.addEventListener('DOMContentLoaded', () => {
  const revealObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('visible');
        revealObserver.unobserve(entry.target);
      }
    });
  }, { threshold: 0.1, rootMargin: '0px 0px -50px 0px' });

  document.querySelectorAll('.scroll-reveal').forEach(el => {
    revealObserver.observe(el);
  });
});

// === CHAR SECTION SCROLL ANIMATION ===
(function() {
  const section = document.getElementById('characters');
  if (!section) return;

  // 最初は非表示
  section.classList.add('char-hidden');

  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        section.classList.remove('char-hidden');
        section.classList.add('char-visible');
      } else {
        section.classList.remove('char-visible');
        section.classList.add('char-hidden');
      }
    });
  }, { threshold: 0.1 });

  observer.observe(section);
})();