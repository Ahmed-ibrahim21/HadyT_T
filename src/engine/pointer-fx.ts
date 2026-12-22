/**
 * AAA Game Pointer FX Engine
 * - Tactical RPG diamond/bracket reticle that locks onto interactive targets
 * - Canvas-based golden ember spark trail driven by pointer velocity
 * - Click shockwave rings
 * Respects touch devices & prefers-reduced-motion.
 */

interface Spark {
  x: number;
  y: number;
  vx: number;
  vy: number;
  life: number;
  maxLife: number;
  size: number;
}

interface Ripple {
  x: number;
  y: number;
  radius: number;
  maxRadius: number;
  alpha: number;
}

class GamePointerFX {
  private canvas: HTMLCanvasElement | null = null;
  private ctx: CanvasRenderingContext2D | null = null;
  private reticle: HTMLElement | null = null;
  private reticleLabel: HTMLElement | null = null;

  private mx = -200;
  private my = -200;
  private rx = -200;
  private ry = -200;
  private lastMx = -200;
  private lastMy = -200;
  private lockedEl: HTMLElement | null = null;
  private started = false;

  private sparks: Spark[] = [];
  private ripples: Ripple[] = [];

  public mount(): void {
    if (this.started) return;
    if (
      window.matchMedia('(prefers-reduced-motion: reduce)').matches ||
      window.matchMedia('(pointer: coarse)').matches
    ) {
      return;
    }

    this.canvas = document.getElementById('pointer-fx-canvas') as HTMLCanvasElement | null;
    this.reticle = document.getElementById('game-reticle');
    this.reticleLabel = document.getElementById('game-reticle-label');
    if (!this.canvas || !this.reticle) return;

    this.ctx = this.canvas.getContext('2d');
    this.resize();

    window.addEventListener('resize', this.resize, { passive: true });
    window.addEventListener('pointermove', this.onMove, { passive: true });
    window.addEventListener('pointerdown', this.onDown, { passive: true });
    document.addEventListener('pointerover', this.onOver, { passive: true });
    document.addEventListener('pointerout', this.onOut, { passive: true });

    this.started = true;
  }

  private resize = (): void => {
    if (!this.canvas) return;
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    this.canvas.width = window.innerWidth * dpr;
    this.canvas.height = window.innerHeight * dpr;
    if (this.ctx) {
      this.ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    }
  };

  private onMove = (e: PointerEvent): void => {
    this.mx = e.clientX;
    this.my = e.clientY;

    const dx = this.mx - this.lastMx;
    const dy = this.my - this.lastMy;
    const speed = Math.hypot(dx, dy);

    if (speed > 3 && this.sparks.length < 90) {
      const count = Math.min(3, Math.ceil(speed / 14));
      for (let i = 0; i < count; i++) {
        this.sparks.push({
          x: this.mx + (Math.random() - 0.5) * 6,
          y: this.my + (Math.random() - 0.5) * 6,
          vx: -dx * 0.08 + (Math.random() - 0.5) * 1.4,
          vy: -dy * 0.08 - Math.random() * 1.2 - 0.3,
          life: 1,
          maxLife: 18 + Math.random() * 20,
          size: 1.4 + Math.random() * 2.2,
        });
      }
    }

    this.lastMx = this.mx;
    this.lastMy = this.my;

    // Update top/bottom compass heading slightly from pointer X
    const compass = document.getElementById('hud-compass-track');
    if (compass) {
      const pct = (this.mx / window.innerWidth - 0.5) * 90;
      compass.style.transform = `translate3d(${-pct}px, 0, 0)`;
    }
  };

  private onDown = (e: PointerEvent): void => {
    this.ripples.push({
      x: e.clientX,
      y: e.clientY,
      radius: 6,
      maxRadius: 64,
      alpha: 0.9,
    });

    // Burst sparks on click
    for (let i = 0; i < 14; i++) {
      const angle = (Math.PI * 2 * i) / 14 + Math.random() * 0.3;
      const spd = 1.8 + Math.random() * 3.4;
      this.sparks.push({
        x: e.clientX,
        y: e.clientY,
        vx: Math.cos(angle) * spd,
        vy: Math.sin(angle) * spd,
        life: 1,
        maxLife: 22 + Math.random() * 16,
        size: 1.8 + Math.random() * 2.2,
      });
    }

    if (this.reticle) {
      this.reticle.classList.add('is-firing');
      window.setTimeout(() => this.reticle?.classList.remove('is-firing'), 160);
    }
  };

  private onOver = (e: PointerEvent): void => {
    const target = (e.target as HTMLElement | null)?.closest<HTMLElement>(
      'a, button, [data-reticle], .quest-card, .menu-item'
    );
    if (!target || !this.reticle) return;
    this.lockedEl = target;
    this.reticle.classList.add('is-locked');
    const customLabel =
      target.dataset.reticle ||
      (target.matches('.quest-card, .mission-slide') ? 'LAUNCH' : target.matches('a') ? 'ENTER' : 'SELECT');
    if (this.reticleLabel) {
      this.reticleLabel.textContent = customLabel;
    }
  };

  private onOut = (e: PointerEvent): void => {
    const target = (e.target as HTMLElement | null)?.closest<HTMLElement>(
      'a, button, [data-reticle], .quest-card, .menu-item'
    );
    if (target && target === this.lockedEl) {
      this.lockedEl = null;
      this.reticle?.classList.remove('is-locked');
      if (this.reticleLabel) this.reticleLabel.textContent = '';
    }
  };

  public tick = (): void => {
    if (!this.started || !this.ctx || !this.canvas || !this.reticle) return;

    // Smooth reticle follow with slight magnetic snap
    this.rx += (this.mx - this.rx) * 0.24;
    this.ry += (this.my - this.ry) * 0.24;
    this.reticle.style.transform = `translate3d(${this.rx}px, ${this.ry}px, 0)`;

    const ctx = this.ctx;
    ctx.clearRect(0, 0, window.innerWidth, window.innerHeight);

    // Draw & update click shockwave ripples
    for (let i = this.ripples.length - 1; i >= 0; i--) {
      const r = this.ripples[i];
      r.radius += (r.maxRadius - r.radius) * 0.14;
      r.alpha *= 0.88;

      ctx.save();
      ctx.beginPath();
      ctx.arc(r.x, r.y, r.radius, 0, Math.PI * 2);
      ctx.strokeStyle = `rgba(242, 206, 130, ${r.alpha})`;
      ctx.lineWidth = 1.5;
      ctx.stroke();

      // Inner diamond pulse
      const d = r.radius * 0.55;
      ctx.beginPath();
      ctx.moveTo(r.x, r.y - d);
      ctx.lineTo(r.x + d, r.y);
      ctx.lineTo(r.x, r.y + d);
      ctx.lineTo(r.x - d, r.y);
      ctx.closePath();
      ctx.strokeStyle = `rgba(212, 168, 83, ${r.alpha * 0.7})`;
      ctx.lineWidth = 1;
      ctx.stroke();
      ctx.restore();

      if (r.alpha < 0.03) {
        this.ripples.splice(i, 1);
      }
    }

    // Draw & update golden sparks
    for (let i = this.sparks.length - 1; i >= 0; i--) {
      const s = this.sparks[i];
      s.x += s.vx;
      s.y += s.vy;
      s.vx *= 0.96;
      s.vy *= 0.96;
      s.life -= 1 / s.maxLife;

      if (s.life <= 0) {
        this.sparks.splice(i, 1);
        continue;
      }

      ctx.save();
      ctx.globalAlpha = Math.max(0, s.life * 0.9);
      ctx.fillStyle = s.life > 0.5 ? '#f2ce82' : '#d4a853';
      ctx.translate(s.x, s.y);
      ctx.rotate(Math.PI / 4);
      const sz = s.size * s.life;
      ctx.fillRect(-sz / 2, -sz / 2, sz, sz);
      ctx.restore();
    }
  };
}

export const gamePointerFX = new GamePointerFX();
