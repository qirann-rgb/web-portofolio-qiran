// ===== Menu mobile =====
const navToggle = document.getElementById('navToggle');
const navMenu = document.getElementById('navMenu');

navToggle.addEventListener('click', () => {
  const open = navMenu.classList.toggle('open');
  navToggle.classList.toggle('open', open);
  navToggle.setAttribute('aria-expanded', open);
});
navMenu.querySelectorAll('a').forEach(a => a.addEventListener('click', () => {
  navMenu.classList.remove('open');
  navToggle.classList.remove('open');
  navToggle.setAttribute('aria-expanded', false);
}));

// ===== Menu aktif sesuai section =====
const sections = document.querySelectorAll('main section[id]');
const navLinks = document.querySelectorAll('.nav-menu a');
function updateActive() {
  let current = 'home';
  sections.forEach(sec => {
    if (window.scrollY >= sec.offsetTop - 160) current = sec.id;
  });
  navLinks.forEach(a => a.classList.toggle('active', a.getAttribute('href') === '#' + current));
}
window.addEventListener('scroll', updateActive);
updateActive();

// ===== Animasi muncul saat scroll =====
const observer = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.classList.add('show');
      observer.unobserve(entry.target);
    }
  });
}, { threshold: 0.12 });
document.querySelectorAll('.reveal').forEach(el => observer.observe(el));

// ===== Filter prestasi =====
const filterBtns = document.querySelectorAll('#filters .fchip');
const awards = document.querySelectorAll('#awards .award');
filterBtns.forEach(btn => btn.addEventListener('click', () => {
  filterBtns.forEach(b => b.classList.remove('active'));
  btn.classList.add('active');
  const f = btn.dataset.filter;
  awards.forEach(card => {
    card.classList.toggle('hide', f !== 'all' && card.dataset.cat !== f);
  });
}));

// ===== Tab partisi =====
const tabBtns = document.querySelectorAll('#tabs .fchip');
const panels = document.querySelectorAll('.tab-panel');
tabBtns.forEach(btn => btn.addEventListener('click', () => {
  tabBtns.forEach(b => b.classList.remove('active'));
  btn.classList.add('active');
  panels.forEach(p => {
    const show = p.id === btn.dataset.tab;
    p.hidden = !show;
    if (show) p.querySelectorAll('.reveal').forEach(el => el.classList.add('show'));
  });
}));

// ===== Pemutar lagu =====
const song = document.getElementById('song');
const playBtn = document.getElementById('playBtn');
const cd = document.querySelector('.cd');
// CD berputar pakai Web Animations API (tidak terpengaruh pengaturan "kurangi animasi" di HP)
const cdAnim = cd.animate
  ? cd.animate([{ transform: 'rotate(0deg)' }, { transform: 'rotate(360deg)' }], { duration: 5000, iterations: Infinity })
  : null;
if (cdAnim) cdAnim.pause();
const progress = document.getElementById('progress');
const progressBar = document.getElementById('progressBar');
const timeText = document.getElementById('timeText');
const fmt = s => (isFinite(s) ? Math.floor(s / 60) + ':' + String(Math.floor(s % 60)).padStart(2, '0') : '0:00');

function setPlaying(on) {
  playBtn.classList.toggle('playing', on);
  cd.classList.toggle('spinning', on);
  if (cdAnim) { if (on) cdAnim.play(); else cdAnim.pause(); }
  playBtn.setAttribute('aria-label', on ? 'Jeda lagu' : 'Putar lagu');
}
playBtn.addEventListener('click', () => {
  if (song.paused) song.play().catch(() => {});
  else song.pause();
});
song.addEventListener('play', () => setPlaying(true));
song.addEventListener('pause', () => setPlaying(false));
song.addEventListener('ended', () => { setPlaying(false); progressBar.style.width = '0'; timeText.textContent = '0:00'; });
song.addEventListener('timeupdate', () => {
  if (song.duration) progressBar.style.width = (song.currentTime / song.duration * 100) + '%';
  timeText.textContent = fmt(song.currentTime);
});
progress.addEventListener('click', e => {
  if (!song.duration) return;
  const r = progress.getBoundingClientRect();
  song.currentTime = ((e.clientX - r.left) / r.width) * song.duration;
});

// ===== Tahun otomatis di footer =====
document.getElementById('year').textContent = new Date().getFullYear();
