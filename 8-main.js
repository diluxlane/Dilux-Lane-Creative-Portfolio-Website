import '@fontsource/space-grotesk/400.css';
import '@fontsource/space-grotesk/500.css';
import '@fontsource/space-grotesk/700.css';
import '@fontsource/inter/400.css';
import '@fontsource/inter/500.css';
import '@fontsource/inter/600.css';
import '@fontsource/inter/800.css';
import '@fontsource/poppins/400.css';
import '@fontsource/poppins/500.css';
import '@fontsource/poppins/600.css';
import '@fontsource/poppins/700.css';
import '@fontsource/poppins/800.css';
import '@fontsource/josefin-sans/500.css';
import '@fontsource/josefin-sans/600.css';
import '@fontsource/josefin-sans/700.css';
import '@fontsource-variable/roboto-flex/full.css';
import './style.css';

import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import Lenis from 'lenis';
import { PROJECTS } from './projects.js';
import { initSmoke } from './smoke.js';
import { initTextPressure } from './pressure.js';

gsap.registerPlugin(ScrollTrigger);
const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
const clamp = (v, a, b) => Math.min(b, Math.max(a, v));
const smooth = (t) => t * t * (3 - 2 * t);

/* smooth scroll */
let lenis = null;
if (!reduce) {
  lenis = new Lenis({ duration: 1.2, easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)), smoothWheel: true });
  lenis.on('scroll', ScrollTrigger.update);
  gsap.ticker.add((t) => lenis.raf(t * 1000));
  gsap.ticker.lagSmoothing(0);
}
const scrollToTarget = (target) => {
  if (lenis) lenis.scrollTo(target, { duration: 1.4 });
  else document.querySelector(target)?.scrollIntoView();
};
document.querySelectorAll('[data-nav]').forEach((a) =>
  a.addEventListener('click', (e) => {
    const href = a.getAttribute('href');
    if (href && href.startsWith('#')) {
      e.preventDefault();
      closeMenu();
      setTimeout(() => scrollToTarget(href), menuOpen ? 350 : 0);
    }
  })
);

/* menu */
const toggle = document.getElementById('menuToggle');
const panel = document.getElementById('menuPanel');
const layers = [...document.querySelectorAll('#menuLayers i')];
const label = document.getElementById('menuLabel');
let menuOpen = false;
const items = [...panel.querySelectorAll('.menu-list li')];
function openMenu() {
  menuOpen = true;
  toggle.setAttribute('aria-expanded', 'true');
  panel.setAttribute('aria-hidden', 'false');
  label.textContent = 'Close';
  lenis?.stop();
  gsap.set(panel, { visibility: 'visible' });
  const tl = gsap.timeline();
  tl.to(layers, { x: 0, duration: 0.55, ease: 'power4.out', stagger: 0.07 }, 0)
    .to(panel, { x: 0, duration: 0.65, ease: 'power4.out' }, 0.14)
    .fromTo(items, { yPercent: 110, opacity: 0 }, { yPercent: 0, opacity: 1, duration: 0.8, ease: 'power4.out', stagger: 0.07 }, 0.3)
    .fromTo('.menu-social a', { opacity: 0, y: 12 }, { opacity: 1, y: 0, duration: 0.5, stagger: 0.06 }, 0.6);
}
function closeMenu() {
  if (!menuOpen) return;
  menuOpen = false;
  toggle.setAttribute('aria-expanded', 'false');
  panel.setAttribute('aria-hidden', 'true');
  label.textContent = 'Dive In';
  lenis?.start();
  gsap.timeline()
    .to(panel, { x: '100%', duration: 0.45, ease: 'power3.in' }, 0)
    .to(layers, { x: '100%', duration: 0.4, ease: 'power3.in' }, 0.05)
    .set(panel, { visibility: 'hidden' });
}
toggle.addEventListener('click', () => (menuOpen ? closeMenu() : openMenu()));
addEventListener('keydown', (e) => e.key === 'Escape' && closeMenu());

/* hero */
initTextPressure(document.getElementById('heroName'), 'DILUX');
initSmoke(document.getElementById('smoke'), document.getElementById('hero'));
/* Preload the variable font instances so the headline paints in Roboto Flex immediately. */
if (document.fonts?.load) {
  for (const w of ['100', '400', '700', '1000']) document.fonts.load(`${w} 120px "Roboto Flex Variable"`, 'DILUX');
}
const heroIntro = () => {
if (!reduce) {
  gsap.from(['.hero-tag', '.hero-intro', '.hero-cta > *', '.site-header'], { opacity: 0, y: 18, duration: 1.1, ease: 'power3.out', stagger: 0.12, delay: 0.3 });
  gsap.from('.hero-name span', { opacity: 0, yPercent: 40, duration: 1.4, ease: 'expo.out', stagger: 0.09, delay: 0.2 });
  gsap.from('.hero-line', { opacity: 0, letterSpacing: '0.6em', duration: 1.6, ease: 'expo.out', delay: 0.9 });
  gsap.from('.hero-scroll', { opacity: 0, duration: 1, delay: 1.6 });
  gsap.to('.hero-center', { yPercent: -12, opacity: 0.2, ease: 'none', scrollTrigger: { trigger: '#hero', start: 'top top', end: 'bottom top', scrub: true } });
}
};
if (document.fonts?.ready) document.fonts.ready.then(heroIntro); else heroIntro();

/* philosophy: scroll expand */
const frame = document.getElementById('introFrame');
const media = document.getElementById('introMedia');
const scrim = document.getElementById('introScrim');
const overlay = document.getElementById('introOverlay');
const ititle = document.getElementById('introTitle');
const hint = document.getElementById('introHint');
function expand(raw) {
  const w = innerWidth;
  const sw = w < 640 ? 86 : w < 1024 ? 70 : 48;
  const sh = w < 640 ? 58 : w < 1024 ? 60 : 60;
  const sr = w < 640 ? 18 : w < 1024 ? 22 : 26;
  const p = clamp(raw / 0.85, 0, 1);
  const f = smooth(p);
  const ix = Math.max(0, (100 - (sw + (100 - sw) * f)) / 2);
  const iy = Math.max(0, (100 - (sh + (100 - sh) * f)) / 2);
  frame.style.clipPath = `inset(${iy.toFixed(3)}% ${ix.toFixed(3)}% ${iy.toFixed(3)}% ${ix.toFixed(3)}% round ${(sr * (1 - f)).toFixed(1)}px)`;
  media.style.transform = `scale(${(1.35 + (1 - 1.35) * f).toFixed(4)})`;
  media.style.filter = `blur(${(8 * (1 - f)).toFixed(2)}px)`;
  scrim.style.opacity = (0.72 - 0.2 * f).toFixed(3);
  ititle.style.opacity = clamp(1 - f * 2.4, 0, 1).toFixed(3);
  ititle.style.transform = `translateY(-50%) scale(${(1 + f * 0.25).toFixed(3)})`;
  hint.style.opacity = clamp(1 - f * 3, 0, 1).toFixed(3);
  const o = clamp((f - 0.55) / 0.35, 0, 1);
  overlay.style.opacity = o.toFixed(3);
  overlay.style.transform = `translateY(${((1 - o) * 24).toFixed(1)}px)`;
}
if (reduce) {
  frame.style.clipPath = 'none';
  media.style.cssText = 'transform:none;filter:none';
  scrim.style.opacity = '.5';
  overlay.style.opacity = '1';
  ititle.style.display = 'none';
  hint.style.display = 'none';
} else {
  expand(0);
  ScrollTrigger.create({ trigger: '#introduction', start: 'top top', end: 'bottom bottom', onUpdate: (s) => expand(s.progress * 2 > 1 ? 1 : s.progress * 2), onRefresh: (s) => expand(clamp(s.progress * 2, 0, 1)) });
}

/* projects */
const cards = document.getElementById('cards');
const ext = '<svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4"><path d="M14 4h6v6M20 4 10 14M18 14v5a1 1 0 0 1-1 1H5a1 1 0 0 1-1-1V7a1 1 0 0 1 1-1h5"/></svg>';
const tri = '<svg width="12" height="12" viewBox="0 0 24 24" fill="currentColor"><path d="M12 3 23 21H1z"/></svg>';
const gh = '<svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor"><path d="M12 .5C5.65.5.5 5.65.5 12c0 5.08 3.29 9.39 7.86 10.91.58.1.79-.25.79-.56v-2c-3.2.7-3.88-1.54-3.88-1.54-.52-1.33-1.28-1.69-1.28-1.69-1.04-.71.08-.7.08-.7 1.15.08 1.76 1.18 1.76 1.18 1.03 1.76 2.69 1.25 3.35.96.1-.75.4-1.25.73-1.54-2.55-.29-5.24-1.28-5.24-5.69 0-1.26.45-2.28 1.18-3.09-.12-.29-.51-1.46.11-3.05 0 0 .97-.31 3.17 1.18a11 11 0 0 1 5.77 0c2.2-1.49 3.17-1.18 3.17-1.18.63 1.59.23 2.76.11 3.05.74.81 1.18 1.83 1.18 3.09 0 4.42-2.7 5.4-5.27 5.68.41.36.78 1.06.78 2.14v3.17c0 .31.21.67.8.56A11.5 11.5 0 0 0 23.5 12C23.5 5.65 18.35.5 12 .5Z"/></svg>';
PROJECTS.forEach((p, i) => {
  const el = document.createElement('article');
  el.className = 'card' + (i % 2 ? ' flip' : '');
  const links = [];
  if (p.repo) links.push(`<a class="icon-btn" href="${p.repo}" target="_blank" rel="noopener" aria-label="${p.title} source showcase on GitHub">${gh}</a>`);
  links.push(p.live ? `<a class="pill" href="${p.live}" target="_blank" rel="noopener">${tri}Live site ${ext}</a>` : `<span class="pill muted">In development</span>`);
  const media = p.image
    ? `<div class="shot"><img src="${p.image}" alt="${p.alt}" loading="lazy" width="1600" height="827" /></div>`
    : `<div class="shot placeholder" role="img" aria-label="${p.alt}"><div><b>Commons</b><small>Sri Lanka community platform</small></div></div>`;
  el.innerHTML = `
    <div class="card-body">
      <div class="card-top">${links.join('')}<span class="card-count">${String(i + 1).padStart(2, '0')} / ${String(PROJECTS.length).padStart(2, '0')}</span></div>
      <h3>${p.title}</h3>
      <div class="card-kind">${p.category} · ${p.classification}</div>
      <p class="desc">${p.description}</p>
      <div class="tags">${p.tags.map((t) => `<span>${t}</span>`).join('')}</div>
    </div>
    <div class="card-media"><div class="win-bar"><i></i><i></i><i></i></div>${media}</div>`;
  cards.appendChild(el);
});

/* heading letter reveal + card reveals */
const pt = document.getElementById('projectsTitle');
const text = pt.textContent;
pt.innerHTML = [...text].map((c) => (c === ' ' ? '<span style="width:.28em"> </span>' : `<span><i>${c}</i></span>`)).join('');
pt.setAttribute('aria-label', text);
if (!reduce) {
  gsap.from('#projectsTitle i', { yPercent: 110, duration: 1, ease: 'expo.out', stagger: 0.03, scrollTrigger: { trigger: pt, start: 'top 85%' } });
  gsap.from('.projects-sub', { opacity: 0, y: 20, duration: 1, delay: 0.3, scrollTrigger: { trigger: pt, start: 'top 85%' } });
  gsap.utils.toArray('.card').forEach((c) => {
    gsap.from(c, { opacity: 0, y: 70, duration: 1.2, ease: 'expo.out', scrollTrigger: { trigger: c, start: 'top 88%' } });
    gsap.from(c.querySelector('.shot'), { clipPath: 'inset(0 0 100% 0 round 10px)', duration: 1.4, ease: 'expo.out', scrollTrigger: { trigger: c, start: 'top 80%' } });
  });
  gsap.utils.toArray('.exp-item, .exp-head > *, .contact-head > *, .card-details, .card-form').forEach((el) =>
    gsap.from(el, { opacity: 0, y: 36, duration: 1, ease: 'power3.out', scrollTrigger: { trigger: el, start: 'top 90%' } })
  );
}

/* contact form: demonstration, opens the user's email app */
const form = document.getElementById('contactForm');
const note = document.getElementById('formNote');
form.addEventListener('submit', (e) => {
  e.preventDefault();
  const d = new FormData(form);
  const name = String(d.get('name') || '').trim();
  const email = String(d.get('email') || '').trim();
  const msg = String(d.get('message') || '').trim();
  if (!name || !/^\S+@\S+\.\S+$/.test(email) || !msg) {
    note.textContent = 'Please fill in your name, a valid email and a message.';
    note.style.color = '#ff7a6b';
    return;
  }
  note.style.color = '';
  note.textContent = 'Opening your email app...';
  const body = `${msg}\n\nFrom: ${name} (${email})`;
  location.href = `mailto:dilux@zyberlane.com?subject=${encodeURIComponent('Hello from ' + name)}&body=${encodeURIComponent(body)}`;
});
