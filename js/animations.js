// ─── Scroll Animations, Typewriter, Tilt, Counters ──────────────────────────

// Scroll Reveal via IntersectionObserver
function initScrollReveal() {
  const obs = new IntersectionObserver((entries) => {
    entries.forEach(e => {
      if (e.isIntersecting) {
        e.target.classList.add('revealed');
        // Stagger children
        const children = e.target.querySelectorAll('.stagger-child');
        children.forEach((c, i) => { c.style.transitionDelay = `${i * 80}ms`; c.classList.add('revealed'); });
        obs.unobserve(e.target);
      }
    });
  }, { threshold: 0.12 });
  document.querySelectorAll('.reveal').forEach(el => obs.observe(el));
}

// Counter Animation
function initCounters() {
  const obs = new IntersectionObserver((entries) => {
    entries.forEach(e => {
      if (e.isIntersecting) {
        const el = e.target;
        const target = parseFloat(el.dataset.target);
        const suffix = el.dataset.suffix || '';
        const prefix = el.dataset.prefix || '';
        const isFloat = String(target).includes('.');
        const duration = 2000;
        const start = performance.now();
        function tick(now) {
          const progress = Math.min((now - start) / duration, 1);
          const eased = 1 - Math.pow(1 - progress, 3); // easeOutCubic
          const current = eased * target;
          el.textContent = prefix + (isFloat ? current.toFixed(2) : Math.floor(current)) + suffix;
          if (progress < 1) requestAnimationFrame(tick);
        }
        requestAnimationFrame(tick);
        obs.unobserve(el);
      }
    });
  }, { threshold: 0.5 });
  document.querySelectorAll('.counter').forEach(el => obs.observe(el));
}

// 3D Tilt Effect for Project Cards
function initTilt() {
  document.querySelectorAll('.tilt-card').forEach(card => {
    card.addEventListener('mousemove', e => {
      const rect = card.getBoundingClientRect();
      const x = e.clientX - rect.left, y = e.clientY - rect.top;
      const centerX = rect.width / 2, centerY = rect.height / 2;
      const rotateX = (y - centerY) / centerY * -8;
      const rotateY = (x - centerX) / centerX * 8;
      card.style.transform = `perspective(1000px) rotateX(${rotateX}deg) rotateY(${rotateY}deg) scale3d(1.02,1.02,1.02)`;
    });
    card.addEventListener('mouseleave', () => {
      card.style.transform = 'perspective(1000px) rotateX(0) rotateY(0) scale3d(1,1,1)';
    });
  });
}

// Typewriter Effect
function initTypewriter() {
  const el = document.getElementById('typewriter');
  if (!el) return;
  const phrases = JSON.parse(el.dataset.phrases || '[]');
  let phraseIdx = 0, charIdx = 0, deleting = false;
  function tick() {
    const current = phrases[phraseIdx];
    el.textContent = current.substring(0, charIdx);
    if (!deleting) {
      charIdx++;
      if (charIdx > current.length) { deleting = true; setTimeout(tick, 1800); return; }
      setTimeout(tick, 80);
    } else {
      charIdx--;
      if (charIdx < 0) { deleting = false; phraseIdx = (phraseIdx + 1) % phrases.length; charIdx = 0; setTimeout(tick, 400); return; }
      setTimeout(tick, 40);
    }
  }
  tick();
}

// Timeline line-draw animation
function initTimeline() {
  const line = document.querySelector('.timeline-line-fill');
  if (!line) return;
  const obs = new IntersectionObserver((entries) => {
    entries.forEach(e => {
      if (e.isIntersecting) { line.style.height = '100%'; obs.unobserve(e.target); }
    });
  }, { threshold: 0.1 });
  const tl = document.querySelector('.timeline');
  if (tl) obs.observe(tl);
}

// Init all animations
document.addEventListener('DOMContentLoaded', () => {
  initScrollReveal();
  initCounters();
  initTilt();
  initTypewriter();
  initTimeline();
});
