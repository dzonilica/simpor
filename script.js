gsap.registerPlugin(ScrollTrigger);

/* ══════════════════════════════════
   LOADER SEQUENCE
══════════════════════════════════ */
const loaderTL = gsap.timeline({
  onComplete: () => {
    document.getElementById('loader').style.pointerEvents = 'none';
    startHero();
    // Show phone float
    gsap.to('#phoneFloat', { opacity: 1, y: 0, duration: 0.7, ease: 'back.out(1.4)', delay: 0.5 });
  }
});

loaderTL
  .from('#loaderIcon', { opacity: 0, scale: 0.4, duration: 0.7, ease: 'back.out(1.7)' })
  .to('#loaderLine', { width: 100, duration: 0.7, ease: 'power2.inOut' }, '-=0.1')
  .to('#loaderSub', { opacity: 1, y: 0, duration: 0.5 })
  .to({}, { duration: 0.6 })
  .to('#loaderLogo', { opacity: 0, y: -24, duration: 0.5, ease: 'power2.in' })
  .to('#loaderPanelTop', { scaleY: 0, duration: 1.0, ease: 'power4.inOut', transformOrigin: 'top' }, '-=0.1');

/* ══════════════════════════════════
   HERO ENTRANCE
══════════════════════════════════ */
function startHero() {
  const htl = gsap.timeline();

  htl
    .to(['#hcTL','#hcTR','#hcBL','#hcBR'], { opacity: 1, duration: 0.6, stagger: 0.08, ease: 'power2.out' }, 0.1)
    .to('#hrTop', { width: '60vw', opacity: 0.45, duration: 1, ease: 'power2.inOut' }, 0.2)
    .to('#hrBot', { width: '60vw', opacity: 0.45, duration: 1, ease: 'power2.inOut' }, 0.3)
    .to('.hero-eyebrow-inner', { y: 0, duration: 0.9, ease: 'power4.out' }, 0.4)
    .to('.hero-h1 .line-inner', { y: 0, duration: 1.1, ease: 'power4.out', stagger: 0.14 }, 0.55)
    .to('.hero-sub', { opacity: 1, y: 0, duration: 0.8, ease: 'power2.out' }, 1.1)
    .to('.hero-ctas', { opacity: 1, y: 0, duration: 0.7, ease: 'power2.out' }, 1.35)
    .to('#heroBadge', { opacity: 1, y: 0, duration: 0.7, ease: 'back.out(1.2)' }, 1.5)
    .to('#scrollHint', { opacity: 1, duration: 0.6 }, 1.7)
    .to('.slide-dots', { opacity: 1, duration: 0.6 }, 1.8);
}

/* ══════════════════════════════════
   HERO SLIDESHOW
══════════════════════════════════ */
(function initSlideshow() {
  const slides = document.querySelectorAll('.hero-slide');
  if (!slides.length) return;

  const dots = document.querySelectorAll('.slide-dot');
  let current = 0;
  let timer;

  function goTo(idx) {
    slides[current].classList.remove('active');
    slides[current].classList.add('inactive');
    if (dots[current]) dots[current].classList.remove('active');

    current = idx;
    slides[current].classList.remove('inactive');
    slides[current].classList.add('active');
    if (dots[current]) dots[current].classList.add('active');
  }

  function next() {
    goTo((current + 1) % slides.length);
  }

  if (dots.length) {
    dots.forEach((dot, i) => {
      dot.addEventListener('click', () => {
        clearInterval(timer);
        goTo(i);
        timer = setInterval(next, 5000);
      });
    });
  }

  timer = setInterval(next, 5000);
})();

/* HERO PARALLAX */
const heroBgs = document.querySelectorAll('.hero-slide');
if (heroBgs.length) {
  gsap.to('.hero-slide', {
    yPercent: 18, ease: 'none',
    scrollTrigger: { trigger: '#hero', start: 'top top', end: 'bottom top', scrub: true }
  });
}

/* ══════════════════════════════════
   SCROLL REVEALS
══════════════════════════════════ */
gsap.utils.toArray('.fade-up').forEach((el, i) => {
  gsap.to(el, {
    opacity: 1, y: 0, duration: 0.9, ease: 'power2.out',
    delay: (i % 3) * 0.07,
    scrollTrigger: { trigger: el, start: 'top 88%', toggleActions: 'play none none none' }
  });
});

/* GALLERY GRID — clip-path wipe */
gsap.utils.toArray('.g-item').forEach((item, i) => {
  gsap.fromTo(item,
    { clipPath: 'inset(0 100% 0 0)' },
    { clipPath: 'inset(0 0% 0 0)', duration: 0.85, ease: 'power3.inOut',
       scrollTrigger: { trigger: item, start: 'top 90%' }, delay: i * 0.08 }
  );
});

/* PHOTO STRIP */
gsap.utils.toArray('.pg-thumb').forEach((th, i) => {
  gsap.fromTo(th,
    { opacity: 0, x: 60 },
    { opacity: 1, x: 0, duration: 0.75, ease: 'power2.out',
       scrollTrigger: { trigger: '#photo-gallery', start: 'top 80%' },
       delay: i * 0.07 }
  );
});

/* SERVICE CARDS */
gsap.utils.toArray('.srv').forEach((card, i) => {
  gsap.fromTo(card,
    { opacity: 0, y: 44 },
    { opacity: 1, y: 0, duration: 0.85, ease: 'power2.out',
       scrollTrigger: { trigger: card, start: 'top 88%' }, delay: i * 0.13 }
  );
});

/* STAR CARDS */
gsap.utils.toArray('.star-card').forEach((card, i) => {
  gsap.fromTo(card,
    { opacity: 0, y: 40 },
    { opacity: 1, y: 0, duration: 0.9, ease: 'power2.out',
       scrollTrigger: { trigger: card, start: 'top 90%' }, delay: i * 0.1 }
  );
});

/* RESORT FEATURES */
gsap.utils.toArray('.rf-card').forEach((card, i) => {
  gsap.fromTo(card,
    { opacity: 0, y: 36 },
    { opacity: 1, y: 0, duration: 0.8, ease: 'power2.out',
       scrollTrigger: { trigger: card, start: 'top 88%' }, delay: i * 0.1 }
  );
});

/* ══════════════════════════════════
   NAV SCROLL
══════════════════════════════════ */
window.addEventListener('scroll', () => {
  document.getElementById('nav').classList.toggle('scrolled', window.scrollY > 60);
});

/* ══════════════════════════════════
   MOBILE MENU
══════════════════════════════════ */
function toggleMobile() { document.getElementById('mobileOverlay').classList.toggle('open'); }
function closeMobile() { document.getElementById('mobileOverlay').classList.remove('open'); }

/* ══════════════════════════════════
   PHOTO STRIP — DRAG SCROLL
══════════════════════════════════ */
const wrap = document.getElementById('pgStripWrap');
if (wrap) {
  let isDown = false, startX = 0, scrollLeft = 0;
  wrap.style.overflowX = 'auto';
  wrap.style.scrollBehavior = 'smooth';
  wrap.style.msOverflowStyle = 'none';
  wrap.style.scrollbarWidth = 'none';

  wrap.addEventListener('mousedown', e => {
    isDown = true; startX = e.pageX - wrap.offsetLeft;
    scrollLeft = wrap.scrollLeft; wrap.style.userSelect = 'none';
  });
  wrap.addEventListener('mouseleave', () => { isDown = false; });
  wrap.addEventListener('mouseup', () => { isDown = false; wrap.style.userSelect = ''; });
  wrap.addEventListener('mousemove', e => {
    if (!isDown) return; e.preventDefault();
    const x = e.pageX - wrap.offsetLeft;
    wrap.scrollLeft = scrollLeft - (x - startX) * 1.4;
    updateCounter();
  });
  wrap.addEventListener('touchstart', e => { startX = e.touches[0].pageX; scrollLeft = wrap.scrollLeft; });
  wrap.addEventListener('touchmove', e => {
    wrap.scrollLeft = scrollLeft - (e.touches[0].pageX - startX) * 1.2;
    updateCounter();
  });
}

function pgScroll(dir) {
  const w = document.getElementById('pgStripWrap');
  if (w) { w.scrollLeft += dir * 460; setTimeout(updateCounter, 400); }
}

function updateCounter() {
  const w = document.getElementById('pgStripWrap');
  const el = document.getElementById('pgCurrent');
  if (!w || !el) return;
  const th = w.querySelector('.pg-thumb');
  if (!th) return;
  const thumbWidth = th.offsetWidth + 16;
  const idx = Math.round(w.scrollLeft / thumbWidth);
  el.textContent = String(idx + 1).padStart(2, '0');
}

/* ══════════════════════════════════
   LIGHTBOX
══════════════════════════════════ */
let lbImages = [];
let lbCurrent = 0;

document.querySelectorAll('.pg-thumb').forEach(th => {
  lbImages.push({ src: th.dataset.src, caption: th.dataset.caption || '' });
  th.addEventListener('click', () => openLightbox(parseInt(th.dataset.idx)));
});

function openLightbox(idx) {
  lbCurrent = idx;
  const lb = document.getElementById('lightbox');
  const img = document.getElementById('lbImg');
  img.src = lbImages[idx].src;
  document.getElementById('lbInfo').textContent = lbImages[idx].caption + ' (' + (idx + 1) + '/' + lbImages.length + ')';
  lb.classList.add('open');
  document.body.style.overflow = 'hidden';
}

function closeLightbox(e) {
  if (e.target === document.getElementById('lightbox')) { closeLightboxBtn(); }
}
function closeLightboxBtn() {
  document.getElementById('lightbox').classList.remove('open');
  document.body.style.overflow = '';
}

function lbNav(dir) {
  lbCurrent = (lbCurrent + dir + lbImages.length) % lbImages.length;
  const img = document.getElementById('lbImg');
  img.style.opacity = '0'; img.style.transform = 'scale(0.94) translateX(' + (dir * 30) + 'px)';
  setTimeout(() => {
    img.src = lbImages[lbCurrent].src;
    document.getElementById('lbInfo').textContent = lbImages[lbCurrent].caption + ' (' + (lbCurrent + 1) + '/' + lbImages.length + ')';
    img.style.opacity = '1'; img.style.transform = 'scale(1) translateX(0)';
  }, 200);
}

document.addEventListener('keydown', e => {
  const lb = document.getElementById('lightbox');
  if (!lb || !lb.classList.contains('open')) return;
  if (e.key === 'ArrowLeft') lbNav(-1);
  if (e.key === 'ArrowRight') lbNav(1);
  if (e.key === 'Escape') closeLightboxBtn();
});

/* ══════════════════════════════════
   FORM
══════════════════════════════════ */
function handleForm(e) {
  e.preventDefault();
  const btn = e.target.querySelector('.form-submit');
  const span = document.getElementById('btnText');
  if (span) span.textContent = "✓ Poruka Poslata — Kontaktiraćemo Vas";
  if (btn) btn.style.background = 'var(--gold)';
}
