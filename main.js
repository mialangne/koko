(() => {
'use strict';
const $ = (s, r = document) => r.querySelector(s);
const $$ = (s, r = document) => [...r.querySelectorAll(s)];
const TG = ($('.tg-btn') || {}).href || 'https://t.me/';
const burger = $('.burger');
const nav = $('#menu');
const header = $('.header');
const setMenu = (open) => {
if (!burger || !nav) return;
if (open) nav.style.top = header.getBoundingClientRect().bottom + 'px';
burger.setAttribute('aria-expanded', String(open));
nav.classList.toggle('is-open', open);
document.body.classList.toggle('menu-open', open);
};
burger && burger.addEventListener('click', () => setMenu(burger.getAttribute('aria-expanded') !== 'true'));
nav && nav.addEventListener('click', (e) => { if (e.target.closest('a')) setMenu(false); });
window.addEventListener('resize', () => { if (window.innerWidth >= 960) setMenu(false); });
const chips = $$('.chip');
const cards = $$('.card');
const count = $('#count');
const plural = (n) => {
const a = n % 10, b = n % 100;
if (a === 1 && b !== 11) return 'модель';
if (a >= 2 && a <= 4 && (b < 12 || b > 14)) return 'модели';
return 'моделей';
};
const applyFilter = (f) => {
let n = 0;
cards.forEach((c) => {
const show = f === 'all' || c.dataset.cat === f || c.dataset.season === f || (c.dataset.season === 'all' && (f === 'aw' || f === 'ss'));
c.hidden = !show;
if (show) n++;
});
chips.forEach((ch) => {
const on = ch.dataset.filter === f;
ch.classList.toggle('is-active', on);
ch.setAttribute('aria-pressed', String(on));
});
if (count) {
count.textContent = n;
count.nextSibling && (count.nextSibling.textContent = ' ' + plural(n));
}
};
chips.forEach((ch) => ch.addEventListener('click', () => applyFilter(ch.dataset.filter)));
$$('[data-filter-link]').forEach((a) => a.addEventListener('click', () => applyFilter(a.dataset.filterLink)));
const sheet = $('#sheet');
const CAT = { shoes: 'Обувь', bags: 'Сумки', acc: 'Аксессуары' };
const openProduct = (card) => {
if (!card || !sheet) return;
const name = $('.card__name', card).textContent.trim();
const meta = $('.card__meta', card).textContent.trim();
const price = $('.card__price', card).textContent.trim();
const alt = $('.card__media img', card).alt;
const imgs = (card.dataset.imgs || '').split(',').filter(Boolean);
const g = $('#sheet-gallery');
g.innerHTML = '';
g.classList.toggle('is-multi', imgs.length > 1);
imgs.forEach((src, i) => {
const im = new Image();
im.src = src; im.alt = i ? '' : alt; im.decoding = 'async';
g.appendChild(im);
});
g.scrollLeft = 0;
$('#sheet-cat').textContent = CAT[card.dataset.cat] || '';
$('#sheet-name').textContent = name;
$('#sheet-meta').textContent = meta;
$('#sheet-price').textContent = price;
const msg = `Здравствуйте! Интересует: ${name} (${meta})`;
$('#sheet-order').href = TG + (TG.includes('?') ? '&' : '?') + 'text=' + encodeURIComponent(msg);
if (typeof sheet.showModal === 'function') sheet.showModal(); else sheet.setAttribute('open', '');
document.body.style.overflow = 'hidden';
if (history.replaceState) history.replaceState(null, '', '#' + card.id);
};
const closeSheet = () => {
if (!sheet) return;
sheet.open && (sheet.close ? sheet.close() : sheet.removeAttribute('open'));
};
sheet && sheet.addEventListener('close', () => {
document.body.style.overflow = '';
if (location.hash.startsWith('#p-') && history.replaceState) history.replaceState(null, '', location.pathname + location.search);
});
sheet && sheet.addEventListener('click', (e) => {
if (e.target === sheet || e.target.closest('.sheet__close')) closeSheet();
});
$('#grid') && $('#grid').addEventListener('click', (e) => {
const card = e.target.closest('.card');
if (card) openProduct(card);
});
$$('[data-open]').forEach((a) => a.addEventListener('click', (e) => {
e.preventDefault();
openProduct(document.getElementById(a.dataset.open));
}));
if (location.hash.startsWith('#p-')) {
const c = document.getElementById(location.hash.slice(1));
c && setTimeout(() => openProduct(c), 300);
}
const sticky = $('.sticky-tg');
const hero = $('.hero');
const footer = $('.cta');
if (sticky && hero && 'IntersectionObserver' in window) {
let pastHero = false, nearEnd = false;
const upd = () => sticky.classList.toggle('is-visible', pastHero && !nearEnd);
new IntersectionObserver(([e]) => { pastHero = !e.isIntersecting; upd(); }).observe(hero);
footer && new IntersectionObserver(([e]) => { nearEnd = e.isIntersecting; upd(); }).observe(footer);
}
const y = $('#year');
y && (y.textContent = new Date().getFullYear());
})();
