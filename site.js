const menu = document.querySelector('#menu');
const toggle = document.querySelector('.menu-toggle');

function setMenu(open) {
  toggle.setAttribute('aria-expanded', String(open));
  menu.classList.toggle('open', open);
}

toggle.addEventListener('click', () => {
  setMenu(!menu.classList.contains('open'));
  if (menu.classList.contains('open')) menu.querySelector('a').focus({ preventScroll: true });
});
document.querySelector('header').addEventListener('focusout', event => {
  if (event.relatedTarget && !event.currentTarget.contains(event.relatedTarget)) setMenu(false);
});
document.addEventListener('click', event => {
  if (!toggle.contains(event.target) && event.target !== menu) setMenu(false);
});
document.addEventListener('keydown', event => {
  if (event.key === 'Escape' && menu.classList.contains('open')) {
    setMenu(false);
    toggle.focus();
  }
});

const species = [
  ['Halfmoon betta', 'Betta splendens'],
  ['Cherry shrimp', 'Neocaridina davidi'],
  ['Cardinal tetra', 'Paracheirodon axelrodi'],
  ['Dwarf anubias', 'Anubias barteri var. nana']
];
const photos = document.querySelectorAll('.water img');
const [previous, next] = document.querySelectorAll('.gallery button');
let current = 0;

function changeSpecies(step) {
  current = (current + step + photos.length) % photos.length;
  photos.forEach((photo, index) => {
    photo.classList.toggle('current', index === current);
    photo.setAttribute('aria-hidden', String(index !== current));
  });
  const [name, scientific] = species[current];
  const caption = document.querySelector('.caption');
  caption.search = new URLSearchParams({ q: name });
  caption.querySelector('strong').textContent = name;
  caption.querySelector('i').textContent = scientific;
}

previous.addEventListener('click', () => changeSpecies(-1));
next.addEventListener('click', () => changeSpecies(1));
changeSpecies(0);
