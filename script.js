document.querySelectorAll('a[href^="#"]').forEach(a => {
  a.addEventListener('click', e => {
    const id = a.getAttribute('href').slice(1);
    const el = document.getElementById(id);
    if (el) { el.setAttribute('tabindex','-1'); el.focus({preventScroll:true}); }
  });
});

const toggle = document.querySelector('.nav-toggle');
const menu = document.getElementById('menu');
if (toggle && menu){
  toggle.addEventListener('click', () => {
    const open = menu.classList.toggle('open');
    toggle.setAttribute('aria-expanded', String(open));
  });
}

const aosEls = document.querySelectorAll('.aos-fade, .aos-rise');
const onScroll = () => {
  const vh = window.innerHeight;
  aosEls.forEach(el => {
    const rect = el.getBoundingClientRect();
    if (rect.top < vh * 0.85) el.classList.add('aos-in');
  });
};
window.addEventListener('scroll', onScroll, {passive:true});
window.addEventListener('load', onScroll);

const hero = document.querySelector('.hero');
const heroBg = document.querySelector('.hero-bg');
if (hero && heroBg){
  window.addEventListener('scroll', () => {
    const rect = hero.getBoundingClientRect();
    const offset = Math.max(0, -rect.top * 0.2);
    heroBg.style.backgroundPosition = `center ${offset}px`;
  }, {passive:true});
}

const links = Array.from(document.querySelectorAll('.gallery .g-item'));
const lightbox = document.getElementById('lightbox');
const lbImg = document.getElementById('lb-image');
const btnClose = document.querySelector('.lb-close');
const btnPrev = document.querySelector('.lb-prev');
const btnNext = document.querySelector('.lb-next');
let current = 0;

function openLb(i){
  current = i;
  lbImg.src = links[current].getAttribute('href');
  lightbox.setAttribute('aria-hidden','false');
  btnClose.focus();
}
function closeLb(){
  lightbox.setAttribute('aria-hidden','true');
  lbImg.removeAttribute('src');
}
function step(dir){
  current = (current + dir + links.length) % links.length;
  lbImg.src = links[current].getAttribute('href');
}
links.forEach((a, i) => {
  a.addEventListener('click', e => { e.preventDefault(); openLb(i); });
});
btnClose.addEventListener('click', closeLb);
btnPrev.addEventListener('click', () => step(-1));
btnNext.addEventListener('click', () => step(1));
document.addEventListener('keydown', e => {
  if (lightbox.getAttribute('aria-hidden') === 'true') return;
  if (e.key === 'Escape') closeLb();
  if (e.key === 'ArrowLeft') step(-1);
  if (e.key === 'ArrowRight') step(1);
});

lightbox.addEventListener('keydown', (e) => {
  if (e.key !== 'Tab') return;
  const focusable = [btnClose, btnPrev, btnNext, lbImg].filter(Boolean);
  const index = focusable.indexOf(document.activeElement);
  if (e.shiftKey && index === 0) { e.preventDefault(); focusable[focusable.length-1].focus(); }
  else if (!e.shiftKey && index === focusable.length -1) { e.preventDefault(); focusable[0].focus(); }
});
