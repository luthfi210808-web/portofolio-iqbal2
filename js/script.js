'use strict';
/* ====== DATA PROYEK: edit di sini. Semua isi di bawah hanyalah CONTOH. ====== */
const projects = [
  { title: 'Instalasi LAN Skala Kecil', cat: 'Networking', sample: true,
    desc: 'Contoh: perencanaan dan pemasangan kabel UTP untuk satu ruangan.',
    detail: 'Ganti dengan deskripsi proyek asli: tujuan, langkah kerja, dan hasilnya.',
    tech: ['UTP', 'Crimping', 'Switch'], image: '' },
  { title: 'Website Portofolio Pribadi', cat: 'Web Development', sample: true,
    desc: 'Contoh: website statis yang dibuat dengan HTML, CSS, dan JavaScript.',
    detail: 'Ganti dengan proyek web asli beserta tautan GitHub atau demo-nya.',
    tech: ['HTML', 'CSS', 'JavaScript'], image: '' },
  { title: 'Perawatan Komputer Lab', cat: 'IT Support', sample: true,
    desc: 'Contoh: pembersihan perangkat dan pengecekan komputer di laboratorium.',
    detail: 'Ganti dengan kegiatan IT support yang benar-benar kamu lakukan.',
    tech: ['Hardware', 'Troubleshooting'], image: '' }
];
const gradients = ['linear-gradient(135deg,#2f6bff,#0a1f66)', 'linear-gradient(135deg,#27c4ff,#1a4fe0)', 'linear-gradient(135deg,#1a2a6c,#2f6bff)'];

const $ = (s, el = document) => el.querySelector(s);
const $$ = (s, el = document) => [...el.querySelectorAll(s)];
const store = { get: k => { try { return localStorage.getItem(k); } catch { return null; } }, set: (k, v) => { try { localStorage.setItem(k, v); } catch {} } };

/* Loader */
window.addEventListener('load', () => setTimeout(() => $('#loader').classList.add('done'), 350));

/* Tema */
const root = document.documentElement;
root.dataset.theme = store.get('theme') || (matchMedia('(prefers-color-scheme: light)').matches ? 'light' : 'dark');
$('#theme').addEventListener('click', () => {
  root.dataset.theme = root.dataset.theme === 'dark' ? 'light' : 'dark';
  store.set('theme', root.dataset.theme);
});

/* Menu mobile */
const burger = $('#burger'), menu = $('#menu');
const setMenu = open => { menu.classList.toggle('open', open); burger.setAttribute('aria-expanded', open); };
burger.addEventListener('click', () => setMenu(!menu.classList.contains('open')));
$$('a', menu).forEach(a => a.addEventListener('click', () => setMenu(false)));
document.addEventListener('keydown', e => e.key === 'Escape' && setMenu(false));

/* Indikator navigasi + scrollspy */
const links = $$('a', menu), bar = $('#bar');
function moveBar(a) {
  if (!a || getComputedStyle(bar).display === 'none') return;
  bar.style.width = a.offsetWidth + 'px';
  bar.style.transform = `translateX(${a.offsetLeft}px)`;
}
function setActive(id) {
  links.forEach(a => a.classList.toggle('on', a.getAttribute('href') === '#' + id));
  moveBar(links.find(a => a.classList.contains('on')));
}
const spy = new IntersectionObserver(es => es.forEach(e => e.isIntersecting && setActive(e.target.id)), { rootMargin: '-45% 0px -50% 0px' });
$$('main section[id]').forEach(s => spy.observe(s));
window.addEventListener('resize', () => moveBar(links.find(a => a.classList.contains('on'))));

/* Scroll reveal */
const rev = new IntersectionObserver(es => es.forEach(e => { if (e.isIntersecting) { e.target.classList.add('in'); rev.unobserve(e.target); } }), { threshold: .12 });
const observeReveal = () => $$('.reveal:not(.in)').forEach(el => rev.observe(el));

/* Proyek */
const grid = $('#grid'), filters = $('#filters'), dlg = $('#dlg');
const esc = s => String(s).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
function renderProjects(cat = 'Semua') {
  grid.innerHTML = projects.map((p, i) => ({ p, i })).filter(({ p }) => cat === 'Semua' || p.cat === cat).map(({ p, i }) => `
    <article class="pcard reveal">
      <div class="pcard__wrap"><div class="pcard__img" style="background-image:${p.image ? `url('${esc(p.image)}')` : gradients[i % gradients.length]}">${p.image ? '' : esc(p.cat.slice(0, 2))}</div></div>
      <div class="pcard__body">
        <span class="tag" style="align-self:flex-start">${esc(p.cat)}${p.sample ? ' · contoh' : ''}</span>
        <h3>${esc(p.title)}</h3><p>${esc(p.desc)}</p>
        <div class="techs">${p.tech.map(t => `<span>${esc(t)}</span>`).join('')}</div>
        <button class="btn btn--ghost" data-i="${i}">Lihat detail</button>
      </div>
    </article>`).join('') || '<p class="note">Belum ada proyek di kategori ini.</p>';
  observeReveal();
}
const cats = ['Semua', ...new Set(projects.map(p => p.cat))];
filters.innerHTML = cats.map((c, i) => `<button type="button" class="${i ? '' : 'on'}">${esc(c)}</button>`).join('');
filters.addEventListener('click', e => {
  const b = e.target.closest('button'); if (!b) return;
  $$('button', filters).forEach(x => x.classList.toggle('on', x === b));
  renderProjects(b.textContent);
});
grid.addEventListener('click', e => {
  const b = e.target.closest('[data-i]'); if (!b) return;
  const p = projects[b.dataset.i];
  $('#dTitle').textContent = p.title; $('#dCat').textContent = p.cat;
  $('#dBody').textContent = p.detail; $('#dTech').innerHTML = p.tech.map(t => `<span>${esc(t)}</span>`).join('');
  dlg.showModal();
});
$('#dlgClose').addEventListener('click', () => dlg.close());
dlg.addEventListener('click', e => e.target === dlg && dlg.close());
renderProjects();

/* Form kontak (validasi di browser, kirim lewat mailto) */
const form = $('#form'), status = $('#status');
const rules = {
  name: v => v.trim().length >= 2 || 'Isi nama minimal 2 karakter.',
  email: v => /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v) || 'Masukkan alamat email yang valid.',
  msg: v => v.trim().length >= 10 || 'Tulis pesan minimal 10 karakter.'
};
const check = el => { const r = rules[el.name](el.value); el.nextElementSibling.textContent = r === true ? '' : r; el.setAttribute('aria-invalid', r !== true); return r === true; };
$$('input,textarea', form).forEach(el => el.addEventListener('input', () => el.nextElementSibling.textContent && check(el)));
form.addEventListener('submit', e => {
  e.preventDefault();
  const ok = $$('input,textarea', form).map(check).every(Boolean);
  if (!ok) { status.textContent = 'Periksa kolom yang ditandai, lalu kirim lagi.'; return; }
  const d = new FormData(form);
  const body = `${d.get('msg')}\n\nDari: ${d.get('name')} (${d.get('email')})`;
  location.href = `mailto:diance0077@gmail.com?subject=${encodeURIComponent('Pesan dari portofolio: ' + d.get('name'))}&body=${encodeURIComponent(body)}`;
  status.textContent = 'Aplikasi email dibuka. Tekan kirim di sana untuk menyelesaikan pesan.';
});

/* Footer */
$('#year').textContent = new Date().getFullYear();
observeReveal();
