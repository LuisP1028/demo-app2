import './styles.css';
import { MENU, formatPrice } from './drinks.js';

const grid = document.getElementById('menu-grid');
const empty = document.getElementById('menu-empty');
const chips = Array.from(document.querySelectorAll('.chip[data-filter]'));

// --- Render menu cards ---------------------------------------------
function cardFor(item) {
  const li = document.createElement('li');
  li.className = 'card';
  li.dataset.category = item.category;
  li.innerHTML = `
    <div class="card-visual">${item.art}</div>
    <p class="card-cat">${item.category}</p>
    <h3 class="card-name">
      <span>${item.name}</span>
      <span class="card-price">${formatPrice(item.price)}</span>
    </h3>
    <p class="card-desc">${item.description}</p>
  `;
  return li;
}

MENU.forEach((item) => grid.appendChild(cardFor(item)));

// --- Category filtering --------------------------------------------
function applyFilter(category) {
  let visible = 0;
  for (const card of grid.children) {
    const show = category === 'all' || card.dataset.category === category;
    card.hidden = !show;
    if (show) visible += 1;
  }
  empty.hidden = visible > 0;
}

chips.forEach((chip) => {
  chip.addEventListener('click', () => {
    chips.forEach((c) => {
      const active = c === chip;
      c.classList.toggle('is-active', active);
      c.setAttribute('aria-pressed', String(active));
    });
    applyFilter(chip.dataset.filter);
  });
});

// --- Header shadow on scroll ---------------------------------------
const header = document.querySelector('[data-header]');
const onScroll = () => {
  header.classList.toggle('is-scrolled', window.scrollY > 8);
};
window.addEventListener('scroll', onScroll, { passive: true });
onScroll();

// --- Active-section nav feedback -----------------------------------
const navLinks = Array.from(document.querySelectorAll('.site-nav a'));
const sections = navLinks
  .map((a) => document.querySelector(a.getAttribute('href')))
  .filter(Boolean);

const setActive = (id) => {
  navLinks.forEach((a) =>
    a.classList.toggle('is-active', a.getAttribute('href') === `#${id}`)
  );
};

const observer = new IntersectionObserver(
  (entries) => {
    for (const entry of entries) {
      if (entry.isIntersecting) setActive(entry.target.id);
    }
  },
  { rootMargin: '-40% 0px -55% 0px' }
);
sections.forEach((s) => observer.observe(s));