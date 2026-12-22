/**
 * Synthesized Dark-Fantasy RPG UI Audio Engine (Web Audio API)
 * Off by default — activated only when the visitor toggles SFX on.
 */

class SanctumAudio {
  private ctx: AudioContext | null = null;
  private enabled = true;
  private unlocked = false;
  private lastHoverAt = 0;

  constructor() {
    if (typeof window !== 'undefined') {
      const unlock = () => {
        if (this.unlocked) return;
        this.unlocked = true;
        if (this.enabled) {
          this.ensureContext();
        }
        window.removeEventListener('pointerdown', unlock);
        window.removeEventListener('keydown', unlock);
      };
      window.addEventListener('pointerdown', unlock, { passive: true });
      window.addEventListener('keydown', unlock, { passive: true });
    }
  }

  private ensureContext(): AudioContext | null {
    if (typeof window === 'undefined' || !this.unlocked) return null;
    if (!this.ctx) {
      const AudioCtx =
        window.AudioContext ||
        (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext;
      if (!AudioCtx) return null;
      this.ctx = new AudioCtx();
    }
    if (this.ctx.state === 'suspended') {
      void this.ctx.resume();
    }
    return this.ctx;
  }

  public isEnabled(): boolean {
    return this.enabled;
  }

  public toggle(): boolean {
    this.unlocked = true;
    this.enabled = !this.enabled;
    if (this.enabled) {
      this.ensureContext();
      this.playClick();
    }
    this.syncButtons();
    return this.enabled;
  }

  public syncButtons(): void {
    document.querySelectorAll<HTMLButtonElement>('[data-sound-toggle]').forEach((btn) => {
      btn.setAttribute('aria-pressed', String(this.enabled));
      const label = btn.querySelector<HTMLElement>('[data-sound-label]');
      if (label) {
        label.textContent = this.enabled ? 'SFX ON' : 'SFX OFF';
      }
      btn.classList.toggle('is-active', this.enabled);
    });
  }

  public playHover(): void {
    if (!this.enabled) return;
    const nowMs = performance.now();
    if (nowMs - this.lastHoverAt < 65) return;
    this.lastHoverAt = nowMs;

    const ctx = this.ensureContext();
    if (!ctx) return;

    const now = ctx.currentTime;
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();

    osc.type = 'triangle';
    osc.frequency.setValueAtTime(587.33, now); // D5
    osc.frequency.exponentialRampToValueAtTime(659.25, now + 0.08); // E5

    gain.gain.setValueAtTime(0.0001, now);
    gain.gain.linearRampToValueAtTime(0.028, now + 0.012);
    gain.gain.exponentialRampToValueAtTime(0.0001, now + 0.14);

    osc.connect(gain);
    gain.connect(ctx.destination);
    osc.start(now);
    osc.stop(now + 0.15);
  }

  public playClick(): void {
    if (!this.enabled) return;
    const ctx = this.ensureContext();
    if (!ctx) return;

    const now = ctx.currentTime;
    const freqs = [440, 659.25]; // A4 + E5 open fifth
    freqs.forEach((f, idx) => {
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      osc.type = idx === 0 ? 'sine' : 'triangle';
      osc.frequency.setValueAtTime(f, now + idx * 0.03);

      gain.gain.setValueAtTime(0.0001, now + idx * 0.03);
      gain.gain.linearRampToValueAtTime(idx === 0 ? 0.05 : 0.03, now + idx * 0.03 + 0.015);
      gain.gain.exponentialRampToValueAtTime(0.0001, now + idx * 0.03 + 0.24);

      osc.connect(gain);
      gain.connect(ctx.destination);
      osc.start(now + idx * 0.03);
      osc.stop(now + idx * 0.03 + 0.26);
    });
  }

  public playWarp(): void {
    if (!this.enabled) return;
    const ctx = this.ensureContext();
    if (!ctx) return;

    const now = ctx.currentTime;
    const freqs = [146.83, 220, 293.66]; // D3, A3, D4 resonant swell
    freqs.forEach((f, i) => {
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      osc.type = 'sine';
      osc.frequency.setValueAtTime(f, now);
      osc.frequency.exponentialRampToValueAtTime(f * 1.03, now + 0.45);

      gain.gain.setValueAtTime(0.0001, now);
      gain.gain.linearRampToValueAtTime(0.035 / (i + 1), now + 0.06);
      gain.gain.exponentialRampToValueAtTime(0.0001, now + 0.52);

      osc.connect(gain);
      gain.connect(ctx.destination);
      osc.start(now);
      osc.stop(now + 0.55);
    });
  }
}

export const sanctumAudio = new SanctumAudio();
