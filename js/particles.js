// ─── Interactive Particle Canvas Background ──────────────────────────────────
const ParticleSystem = (() => {
  let canvas, ctx, particles = [], mouse = { x: null, y: null, radius: 150 };
  const CONFIG = {
    count: 80,
    color: '79, 125, 245',
    lineColor: '79, 125, 245',
    maxDist: 120,
    speed: 0.4,
    size: { min: 1, max: 3 }
  };

  class Particle {
    constructor() { this.reset(); }
    reset() {
      this.x = Math.random() * canvas.width;
      this.y = Math.random() * canvas.height;
      this.vx = (Math.random() - 0.5) * CONFIG.speed;
      this.vy = (Math.random() - 0.5) * CONFIG.speed;
      this.r = Math.random() * (CONFIG.size.max - CONFIG.size.min) + CONFIG.size.min;
      this.opacity = Math.random() * 0.5 + 0.3;
    }
    update() {
      // Mouse repulsion
      if (mouse.x !== null) {
        const dx = this.x - mouse.x, dy = this.y - mouse.y;
        const dist = Math.sqrt(dx * dx + dy * dy);
        if (dist < mouse.radius) {
          const force = (mouse.radius - dist) / mouse.radius * 0.03;
          this.vx += dx / dist * force;
          this.vy += dy / dist * force;
        }
      }
      this.x += this.vx;
      this.y += this.vy;
      // Damping
      this.vx *= 0.999;
      this.vy *= 0.999;
      // Wrap
      if (this.x < -10) this.x = canvas.width + 10;
      if (this.x > canvas.width + 10) this.x = -10;
      if (this.y < -10) this.y = canvas.height + 10;
      if (this.y > canvas.height + 10) this.y = -10;
    }
    draw() {
      ctx.beginPath();
      ctx.arc(this.x, this.y, this.r, 0, Math.PI * 2);
      ctx.fillStyle = `rgba(${CONFIG.color}, ${this.opacity})`;
      ctx.fill();
    }
  }

  function drawLines() {
    for (let i = 0; i < particles.length; i++) {
      for (let j = i + 1; j < particles.length; j++) {
        const dx = particles[i].x - particles[j].x;
        const dy = particles[i].y - particles[j].y;
        const dist = Math.sqrt(dx * dx + dy * dy);
        if (dist < CONFIG.maxDist) {
          ctx.beginPath();
          ctx.moveTo(particles[i].x, particles[i].y);
          ctx.lineTo(particles[j].x, particles[j].y);
          ctx.strokeStyle = `rgba(${CONFIG.lineColor}, ${0.15 * (1 - dist / CONFIG.maxDist)})`;
          ctx.lineWidth = 0.6;
          ctx.stroke();
        }
      }
    }
  }

  function animate() {
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    particles.forEach(p => { p.update(); p.draw(); });
    drawLines();
    requestAnimationFrame(animate);
  }

  function resize() {
    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;
  }

  function init() {
    canvas = document.getElementById('particle-canvas');
    if (!canvas) return;
    ctx = canvas.getContext('2d');
    resize();
    for (let i = 0; i < CONFIG.count; i++) particles.push(new Particle());
    canvas.addEventListener('mousemove', e => { mouse.x = e.clientX; mouse.y = e.clientY; });
    canvas.addEventListener('mouseleave', () => { mouse.x = null; mouse.y = null; });
    window.addEventListener('resize', () => {
      resize();
      particles.forEach(p => p.reset());
    });
    animate();
  }

  return { init };
})();

document.addEventListener('DOMContentLoaded', ParticleSystem.init);
