/* ============================================================
   GENZ HEALTH DEVELOPER — script.js
   Lenis smooth scroll · GSAP ScrollTrigger · Hero intro · Modal · Quiz · Diet · Chart
   ============================================================ */

document.addEventListener('DOMContentLoaded', () => {

  /* ---------------- LENIS + GSAP ---------------- */
  let lenis = null;
  if (window.Lenis) {
    lenis = new Lenis({ smoothWheel: true, lerp: 0.09 });
    const raf = (t) => { lenis.raf(t); requestAnimationFrame(raf); };
    requestAnimationFrame(raf);
  }

  const gsap = window.gsap;
  const ScrollTrigger = window.ScrollTrigger;

  if (gsap && ScrollTrigger) {
    gsap.registerPlugin(ScrollTrigger);

    /* ---------- HERO INTRO TIMELINE ---------- */
    gsap.fromTo('.h-line-inner', { y: '115%' }, { y: 0, duration: 1.2, stagger: 0.14, delay: 0.35, ease: 'power4.out' });
    gsap.fromTo('.badge', { opacity: 0, y: 24 }, { opacity: 1, y: 0, duration: 0.8, delay: 0.25, ease: 'power3.out' });
    gsap.fromTo('.hero-sub', { opacity: 0, y: 30 }, { opacity: 1, y: 0, duration: 0.9, delay: 0.75, ease: 'power3.out' });
    gsap.fromTo('.hero-cta', { opacity: 0, y: 30 }, { opacity: 1, y: 0, duration: 0.9, delay: 0.95, ease: 'power3.out' });
    gsap.fromTo('.hero-stats', { opacity: 0, y: 30 }, { opacity: 1, y: 0, duration: 0.9, delay: 1.15, ease: 'power3.out' });
    gsap.fromTo('.orb', { scale: 0, rotation: -50 }, { scale: 1, rotation: 0, duration: 1.5, delay: 1.0, ease: 'back.out(1.7)' });
    gsap.fromTo('.orb-ring.r1', { scale: 0 }, { scale: 1, duration: 1.8, delay: 1.15, ease: 'power3.out' });
    gsap.fromTo('.orb-ring.r2', { scale: 0 }, { scale: 1, duration: 2.2, delay: 1.3, ease: 'power3.out' });
    gsap.fromTo('.float-chip', { opacity: 0, y: 24 }, { opacity: 1, y: 0, duration: 0.8, delay: 1.5, stagger: 0.15, ease: 'power3.out' });

    /* ---------- SCROLL REVEALS ---------- */
    gsap.utils.toArray('.reveal').forEach((el) => {
      gsap.fromTo(el, { opacity: 0, y: 40 }, { opacity: 1, y: 0, duration: 0.9, ease: 'power3.out', scrollTrigger: { trigger: el, start: 'top 88%' } });
    });

    /* ---------- HERO PARALLAX ---------- */
    gsap.to('.aurora-blob.b1', { y: 140, scrollTrigger: { trigger: '.hero', start: 'top top', end: 'bottom top', scrub: true } });
    gsap.to('.aurora-blob.b2', { y: -120, scrollTrigger: { trigger: '.hero', start: 'top top', end: 'bottom top', scrub: true } });
    gsap.to('.aurora-blob.b3', { y: 160, scrollTrigger: { trigger: '.hero', start: 'top top', end: 'bottom top', scrub: true } });

    /* ---------- NAV STATE ---------- */
    const nav = document.getElementById('nav');
    ScrollTrigger.create({ trigger: nav, start: 'top -40px', end: 'bottom -60px', onEnter: () => nav.classList.add('scrolled'), onLeave: () => nav.classList.remove('scrolled') });

    /* ---------- GROWTH CHART DRAW ---------- */
    const growthWrap = document.getElementById('growthChart');
    const growthPath = document.getElementById('growthPath');
    const growthFill = document.getElementById('growthFill');
    const growthDot = document.getElementById('growthDot');
    if (growthPath) {
      const weeks = [24.5, 23.8, 23.1, 22.4, 21.6, 20.9, 20.2, 19.5];
      const W = 720, H = 260, padX = 60, padTop = 30, padBottom = 34;
      const min = 18, max = 26;
      const pts = weeks.map((v, i) => {
        const x = padX + (i * (W - padX - 20) / (weeks.length - 1));
        const y = padTop + (1 - (v - min) / (max - min)) * (H - padTop - padBottom);
        return { x, y };
      });
      let d = `M ${pts[0].x},${pts[0].y}`;
      for (let i = 0; i < pts.length - 1; i++) {
        const p0 = pts[i - 1] || pts[i], p1 = pts[i], p2 = pts[i + 1], p3 = pts[i + 2] || p2;
        const c1x = p1.x + (p2.x - p0.x) / 6, c1y = p1.y + (p2.y - p0.y) / 6;
        const c2x = p2.x - (p3.x - p1.x) / 6, c2y = p2.y - (p3.y - p1.y) / 6;
        d += ` C ${c1x},${c1y} ${c2x},${c2y} ${p2.x},${p2.y}`;
      }
      growthPath.setAttribute('d', d);
      const area = `${d} L ${pts[pts.length - 1].x},${H - padBottom} L ${pts[0].x},${H - padBottom} Z`;
      growthFill.setAttribute('d', area);
      const len = growthPath.getTotalLength();
      gsap.fromTo(growthPath, { strokeDashoffset: len }, { strokeDashoffset: 0, duration: 2.2, ease: 'power2.out', scrollTrigger: { trigger: '#growthChart', start: 'top 85%', end: 'top 60%' } });
      gsap.fromTo(growthFill, { opacity: 0 }, { opacity: 1, duration: 1.4, delay: 1.2, scrollTrigger: { trigger: '#growthChart', start: 'top 85%' } });
      gsap.fromTo(growthDot, { opacity: 0, scale: 0 }, { opacity: 1, scale: 1, duration: 0.5, delay: 2.6, scrollTrigger: { trigger: '#growthChart', start: 'top 85%' } });

      ScrollTrigger.create({
        trigger: '#growthChart', start: 'top 80%', end: 'bottom 60%',
        onUpdate: (self) => {
          const p = self.progress;
          const d2 = growthPath.getTotalLength();
          growthPath.style.strokeDashoffset = d2 * (1 - p);
        }
      });
    }

    /* ---------- SMOOTH ANCHOR SCROLL (LENNIS) ---------- */
    document.querySelectorAll('a[href^="#"]').forEach((a) => {
      a.addEventListener('click', (e) => {
        const id = a.getAttribute('href');
        if (id.length > 1) {
          e.preventDefault();
          const el = document.querySelector(id);
          if (el) { if (lenis) lenis.scrollTo(el, { offset: -70 }); else el.scrollIntoView({ behavior: 'smooth' }); }
        }
      });
    });

    /* refresh after lazy content */
    ScrollTrigger.refresh();
  }