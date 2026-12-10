const loader = document.querySelector('.loader');

window.addEventListener('load', () => {
  window.setTimeout(() => loader?.classList.add('done'), 900);
});

const revealObserver = new IntersectionObserver((entries, observer) => {
  entries.forEach((entry) => {
    if (entry.isIntersecting) {
      entry.target.classList.add('visible');
      observer.unobserve(entry.target);
    }
  });
}, { threshold: 0.12, rootMargin: '0px 0px -35px' });

document.querySelectorAll('.reveal').forEach((element) => revealObserver.observe(element));

const menuToggle = document.querySelector('.menu-toggle');
const nav = document.querySelector('.nav');

menuToggle?.addEventListener('click', () => {
  const isOpen = menuToggle.getAttribute('aria-expanded') === 'true';
  menuToggle.setAttribute('aria-expanded', String(!isOpen));
  menuToggle.setAttribute('aria-label', isOpen ? 'Open navigation' : 'Close navigation');
  nav?.classList.toggle('open', !isOpen);
  document.body.classList.toggle('menu-open', !isOpen);
});

nav?.querySelectorAll('a').forEach((link) => {
  link.addEventListener('click', () => {
    menuToggle?.setAttribute('aria-expanded', 'false');
    menuToggle?.setAttribute('aria-label', 'Open navigation');
    nav.classList.remove('open');
    document.body.classList.remove('menu-open');
  });
});

const progress = document.querySelector('.progress span');
const updateProgress = () => {
  const scrollable = document.documentElement.scrollHeight - window.innerHeight;
  const ratio = scrollable > 0 ? window.scrollY / scrollable : 0;
  if (progress) progress.style.transform = `scaleY(${ratio})`;
};
window.addEventListener('scroll', updateProgress, { passive: true });
updateProgress();

if (window.matchMedia('(pointer: fine)').matches) {
  const cursor = document.querySelector('.cursor');
  window.addEventListener('mousemove', (event) => {
    if (!cursor) return;
    cursor.style.left = `${event.clientX}px`;
    cursor.style.top = `${event.clientY}px`;
  });
  document.querySelectorAll('.project').forEach((item) => {
    item.addEventListener('mouseenter', () => cursor?.classList.add('active'));
    item.addEventListener('mouseleave', () => cursor?.classList.remove('active'));
  });
}

const heroMedia = document.querySelector('.hero-media');
window.addEventListener('scroll', () => {
  if (!heroMedia || window.innerWidth < 700) return;
  const offset = Math.min(window.scrollY * 0.15, 110);
  heroMedia.style.backgroundPosition = `center calc(58% + ${offset}px)`;
}, { passive: true });

const portrait = document.querySelector('.portrait-image');
window.addEventListener('scroll', () => {
  if (!portrait || window.innerWidth < 700) return;
  const rect = portrait.parentElement.getBoundingClientRect();
  if (rect.bottom >= 0 && rect.top <= window.innerHeight) {
    const movement = (rect.top + rect.height * 0.5 - window.innerHeight * 0.5) * -0.035;
    portrait.style.backgroundPosition = `center calc(34% + ${movement}px)`;
  }
}, { passive: true });
