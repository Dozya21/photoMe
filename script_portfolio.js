'use strict';

/* ===== Настройки: замените на свои данные ===== */
const CONFIG = {
  name: 'Майдан Мансур',
  city: 'Кокшетау, Астана',
  email: 'majdanyebstore.com',
  telegram: '@yebstore',          // без @; если оставить пустым, форма откроет почту
  instagram: 'yafot.ograf',         // без @
  behance: 'username'            // профиль на Behance, если нет — оставьте пустым
};

/* ===== Работы =====
   cat: photo | web | graphic.  r — пропорции превью.
   Чтобы показать настоящее изображение, добавьте поле img: 'photos/portret.jpg'
   (положите файл рядом с index_portfolio.html). Пока img нет, показывается цветная заглушка. */
const WORKS = [
  { cat: 'photo', title: 'Портрет у окна', year: 2026, meta: 'Объектив 50 мм, f/1.8, 1/200 с, ISO 200', r: '4/5', desc: 'Естественный свет из окна, без вспышки. Тёплая обработка, мягкий контраст.' },
  { cat: 'web', title: 'Лендинг для кафе', year: 2026, meta: 'Figma, HTML и CSS', r: '16/11', desc: 'Одностраничный сайт с меню, картой и бронированием через WhatsApp.' },
  { cat: 'graphic', title: 'Логотип пекарни', year: 2025, meta: 'Illustrator', r: '1/1', desc: 'Знак и шрифтовая надпись, три варианта для вывески, упаковки и соцсетей.' },
  { cat: 'photo', title: 'Свадьба у озера', year: 2025, meta: 'Объектив 35 мм, f/2.8, 1/320 с, ISO 100', r: '3/2', desc: 'Репортажная съёмка церемонии и прогулки. Сдано 400 обработанных кадров.' },
  { cat: 'web', title: 'Интернет-магазин одежды', year: 2026, meta: 'Figma, дизайн-система', r: '4/5', desc: 'Каталог, карточка товара и оформление заказа. Дизайн для телефонов и компьютеров.' },
  { cat: 'photo', title: 'Вечерний город', year: 2025, meta: 'Объектив 24 мм, f/4, 1/60 с, ISO 800', r: '4/5', desc: 'Серия уличных кадров с неоновым светом и отражениями.' },
  { cat: 'graphic', title: 'Афиша фестиваля', year: 2025, meta: 'Photoshop, Illustrator', r: '4/5', desc: 'Афиша А2 и набор баннеров для соцсетей под одну идею.' },
  { cat: 'photo', title: 'Предметная съёмка', year: 2026, meta: 'Объектив 100 мм макро, f/8, студийный свет', r: '1/1', desc: 'Каталожные кадры на светлом фоне и несколько атмосферных сюжетов.' },
  { cat: 'web', title: 'Сайт-визитка стоматологии', year: 2025, meta: 'Figma, вёрстка', r: '3/2', desc: 'Спокойный сайт с услугами, врачами и записью на приём.' },
  { cat: 'graphic', title: 'Фирменный стиль студии йоги', year: 2026, meta: 'Illustrator, InDesign', r: '3/2', desc: 'Логотип, палитра, шрифты и шаблоны для расписания и визиток.' },
  { cat: 'photo', title: 'Репортаж с концерта', year: 2025, meta: 'Объектив 70–200 мм, f/2.8, 1/250 с, ISO 3200', r: '3/2', desc: 'Живые кадры артистов и зала, сдача в тот же вечер.' },
  { cat: 'web', title: 'Дизайн мобильного приложения', year: 2026, meta: 'Figma, прототип', r: '4/5', desc: 'Прототип приложения для записи на услуги: экраны, состояния и переходы.' }
].map((w, i) => ({ ...w, id: i, h: (i * 47 + 210) % 360 }));

const CATS = { all: 'Все', photo: 'Фото', web: 'Веб', graphic: 'Графика' };
const CAT_NAME = { photo: 'Фотография', web: 'Веб-дизайн', graphic: 'Графика' };

const $ = (id) => document.getElementById(id);
const esc = (s) => String(s).replace(/[&<>"]/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));

/* ===== Подстановка настроек ===== */
document.querySelectorAll('[data-cfg]').forEach((el) => { el.textContent = CONFIG[el.dataset.cfg]; });
const LINKS = {
  email: [`mailto:${CONFIG.email}`, CONFIG.email],
  telegram: [`https://t.me/${CONFIG.telegram}`, '@yebstore' + CONFIG.telegram],
  instagram: [`https://instagram.com/${CONFIG.instagram}`, 'yafot.ograf' + CONFIG.instagram],
  behance: [`https://behance.net/${CONFIG.behance}`, 'behance.net/' + CONFIG.behance]
};
document.querySelectorAll('[data-link]').forEach((a) => {
  const key = a.dataset.link;
  if (!CONFIG[key]) { a.closest('li').hidden = true; return; }
  [a.href, a.textContent] = LINKS[key];
});

/* ===== Галерея ===== */
let filter = 'all';
let shown = WORKS; // текущий список (для кнопок «Назад» и «Дальше»)

function visual(w) {
  return w.img
    ? `<img class="ph-img" src="${esc(w.img)}" alt="${esc(w.title)}" loading="lazy" style="aspect-ratio:${w.r}">`
    : `<div class="ph ph-${w.cat}" style="--h:${w.h};aspect-ratio:${w.r}">${CAT_NAME[w.cat]}</div>`;
}

function renderTabs() {
  $('tabs').innerHTML = Object.entries(CATS)
    .map(([k, v]) => `<button type="button" class="tab" data-cat="${k}" aria-pressed="${k === filter}">${v}</button>`)
    .join('');
}

function renderGrid() {
  shown = WORKS.filter((w) => filter === 'all' || w.cat === filter);
  $('grid').innerHTML = shown.map((w, i) => `
    <button type="button" class="card" data-i="${i}" aria-label="Открыть: ${esc(w.title)}">
      ${visual(w)}
      <span class="cap"><b>${esc(w.title)}</b><span>${w.year}</span></span>
    </button>`).join('');
}

$('tabs').addEventListener('click', (e) => {
  const t = e.target.closest('.tab');
  if (!t) return;
  filter = t.dataset.cat;
  renderTabs();
  renderGrid();
});
renderTabs();
renderGrid();

/* ===== Просмотр работы ===== */
const viewer = $('viewer');
let cur = 0;

function show(i) {
  cur = (i + shown.length) % shown.length;
  const w = shown[cur];
  $('vVis').innerHTML = visual(w);
  $('vMeta').textContent = `${CAT_NAME[w.cat]}, ${w.year}. ${w.meta}`;
  $('vTitle').textContent = w.title;
  $('vDesc').textContent = w.desc;
}

$('grid').addEventListener('click', (e) => {
  const c = e.target.closest('.card');
  if (!c) return;
  show(+c.dataset.i);
  viewer.showModal();
});
$('vPrev').addEventListener('click', () => show(cur - 1));
$('vNext').addEventListener('click', () => show(cur + 1));
viewer.querySelector('.close').addEventListener('click', () => viewer.close());
viewer.addEventListener('click', (e) => { if (e.target === viewer) viewer.close(); }); // клик по затемнению
viewer.addEventListener('keydown', (e) => {
  if (e.key === 'ArrowLeft') show(cur - 1);
  if (e.key === 'ArrowRight') show(cur + 1);
});

/* ===== Форма: сообщение уходит в Telegram (или на почту, если Telegram не указан) ===== */
$('form').addEventListener('submit', (e) => {
  e.preventDefault();
  const name = $('fName').value.trim();
  const text = $('fText').value.trim();
  const err = $('fErr');
  if (!name || !text) {
    err.textContent = 'Здравствуйте я хотел бы приобрести вашу услугу, могу узнать подробнее? ';
    err.hidden = false;
    return;
  }
  err.hidden = true;
  const msg = `Здравствуйте! Меня зовут ${name}.\nЧто нужно: ${$('fKind').value}.\n${text}`;
  const url = CONFIG.telegram
    ? `https://t.me/${CONFIG.telegram}?text=${encodeURIComponent(msg)}`
    : `mailto:${CONFIG.email}?subject=${encodeURIComponent('Заявка с сайта: ' + $('fKind').value)}&body=${encodeURIComponent(msg)}`;
  const win = window.open(url, '_blank');
  if (win) win.opener = null; else window.location.href = url;
});
